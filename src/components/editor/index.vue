<template>
  <editor-content
    class="umo-editor-content"
    :class="{
      'show-bookmark': page.showBookmark,
      'show-line-number': page.showLineNumber,
      'format-painter': editor?.view?.painter?.enabled,
      'is-empty': editor?.isEmpty && editor?.state.doc.childCount <= 1,
      'is-readonly': !editor?.isEditable,
    }"
    :editor="editor"
    :style="{
      lineHeight: defaultLineHeight,
    }"
    :spellcheck="
      options.document?.enableSpellcheck && $document.enableSpellcheck
    "
  />
  <template v-if="editor && !destroyed">
    <menus-block
      v-if="options.document?.enableBlockMenu"
      v-show="
        page.zoomLevel === 100 && !page.preview?.enabled && editor.isEditable
      "
    />
    <menus-bubble
      v-if="options.document?.enableBubbleMenu"
      v-show="!editor?.view?.painter?.enabled"
    >
      <template #bubble_menu="props">
        <slot name="bubble_menu" v-bind="props" />
      </template>
    </menus-bubble>
  </template>
</template>

<script setup>
import { migrateMathStrings } from '@tiptap/extension-mathematics'
import { Editor, EditorContent } from '@tiptap/vue-3'

import { getDefaultExtensions, inputAndPasteRules } from '@/extensions'
import { contentTransform } from '@/utils/content-transform'
import { addHistory } from '@/utils/history-record'
import { loadResource } from '@/utils/load-resource'

const destroyed = inject('destroyed')
const page = inject('page')
const options = inject('options')
const uploadFileMap = inject('uploadFileMap')
const historyRecords = inject('historyRecords')

const $document = useState('document', options)

const defaultLineHeight = $computed(
  () => options.value.dicts?.lineHeights?.find((item) => item.default)?.value,
)

const container = inject('container')
const extensions = getDefaultExtensions({
  container,
  options,
  uploadFileMap,
})

// 同步文档内容
let syncContentTimer = null
const syncDocumentContent = (targetEditor = editorInstance) => {
  if (!$document.value || !targetEditor) {
    return
  }
  $document.value.content = targetEditor.getHTML()
}
const scheduleSyncDocumentContent = () => {
  if (syncContentTimer !== null) {
    clearTimeout(syncContentTimer)
  }
  syncContentTimer = setTimeout(() => {
    syncContentTimer = null
    syncDocumentContent(editorInstance)
  }, 800)
}
const flushSyncDocumentContent = () => {
  if (syncContentTimer !== null) {
    clearTimeout(syncContentTimer)
    syncContentTimer = null
  }
  syncDocumentContent(editorInstance)
}

// 处理列表项的键盘事件
const getActiveListItemType = (selection) => {
  const { $from } = selection
  const { depth: maxDepth } = $from
  for (let depth = maxDepth; depth > 0; depth -= 1) {
    const currentNode = $from.node(depth)
    const nodeName = currentNode?.type?.name
    if (nodeName === 'listItem' || nodeName === 'taskItem') {
      return nodeName
    }
  }
  return null
}
const handleEditorKeyDown = (view, event) => {
  const customHandleKeyDown = options.value.document?.editorProps?.handleKeyDown
  if (
    event.key === 'Enter' &&
    !event.shiftKey &&
    !event.altKey &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.isComposing
  ) {
    const itemType = getActiveListItemType(view.state.selection)
    if (itemType && editorInstance.commands.splitListItem(itemType)) {
      event.preventDefault()
      return true
    }
  }
  return customHandleKeyDown?.(view, event) || false
}

const editorInstance = new Editor({
  editable: !options.value.document?.readOnly,
  autofocus: options.value.document?.autofocus,
  content: contentTransform(options.value.document?.content),
  enableInputRules: inputAndPasteRules(options),
  enablePasteRules: inputAndPasteRules(options),
  editorProps: {
    attributes: {
      class: 'umo-editor',
    },
    ...options.value.document?.editorProps,
    handleKeyDown: handleEditorKeyDown,
  },
  // enableContentCheck: true,
  parseOptions: options.value.document?.parseOptions,
  extensions: [...extensions, ...options.value.extensions],
  onCreate({ editor }) {
    if (options.value.disableExtensions.includes('math')) {
      migrateMathStrings(editor)
    }
  },
  onUpdate({ editor }) {
    addHistory(historyRecords, 'editor', editor?.state?.history$)
    scheduleSyncDocumentContent()
  },
  onBlur() {
    flushSyncDocumentContent()
  },
})
const editor = inject('editor')
editor.value = editorInstance
editor.value.storage.container = container
watch(
  () => options.value,
  () => {
    editor.value.storage.options = options.value
  },
  { immediate: true, deep: true },
)

onMounted(() => {
  const { disableExtensions, cdnUrl } = options.value
  const has = (name) => !disableExtensions.includes(name)
  const libUrl = `${cdnUrl}/libs`
  if (has('math')) {
    loadResource(`${libUrl}/katex/katex.min.css`, 'css', 'katex-style')
  }
  if (has('mermaid')) {
    // 预加载失败时，打开绘图弹窗仍可重新加载。
    loadResource(
      `${libUrl}/mermaid/mermaid.min.js`,
      'script',
      'mermaid-script',
    ).catch(() => {})
  }
  window.addEventListener('beforeunload', flushSyncDocumentContent)
  window.addEventListener('pagehide', flushSyncDocumentContent)
  document.addEventListener('visibilitychange', flushSyncDocumentContent)
})

// 销毁编辑器实例
onBeforeUnmount(() => {
  window.removeEventListener('beforeunload', flushSyncDocumentContent)
  window.removeEventListener('pagehide', flushSyncDocumentContent)
  document.removeEventListener('visibilitychange', flushSyncDocumentContent)
  flushSyncDocumentContent()
  if (!editorInstance.isDestroyed) editorInstance.destroy()
})
</script>

<style lang="less">
@import '@/assets/styles/editor.less';
@import '@/assets/styles/drager.less';
</style>
