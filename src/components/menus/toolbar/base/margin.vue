<template>
  <menus-button
    ico="margin"
    :text="t('base.margin.text')"
    menu-type="popup"
    popup-handle="arrow"
    hide-text
    :popup-visible="popupVisible"
    @toggle-popup="togglePopup"
    @menu-click="resetMargin()"
  >
    <template #content>
      <div class="umo-node-margin-input">
        <t-input-number
          v-model="marginTop"
          theme="column"
          align="left"
          size="small"
          :label="`↥${t('base.margin.top')}:`"
          :placeholder="t('base.margin.default')"
          :input-props="{ clearable: true }"
          :max="500"
          :min="0"
          @change="(value) => setMargin({ top: value })"
        />
        <t-input-number
          v-model="marginBottom"
          theme="column"
          align="left"
          size="small"
          :label="`↧${t('base.margin.bottom')}:`"
          :placeholder="t('base.margin.default')"
          :input-props="{ clearable: true }"
          :max="500"
          :min="0"
          @change="(value) => setMargin({ bottom: value })"
        />
        <t-button variant="outline" size="small" @click="resetMargin">
          {{ t('base.margin.reset') }}
        </t-button>
      </div>
    </template>
  </menus-button>
</template>

<script setup>
import { getSelectionNode } from '@/utils/selection'

const { popupVisible, togglePopup } = usePopup()
const editor = inject('editor')

let marginTop = $ref('')
let marginBottom = $ref('')

const setMargin = (margin) => {
  editor.value?.commands.setMargin(margin)
}

watch(popupVisible, (visible) => {
  if (!visible) return
  const node = editor.value ? getSelectionNode(editor.value) : null
  const margin = node?.attrs?.margin
  marginTop = Number.parseFloat(margin?.top) || ''
  marginBottom = Number.parseFloat(margin?.bottom) || ''
})

const resetMargin = () => {
  editor.value?.commands.unsetMargin()
  popupVisible.value = false
}
</script>

<style lang="less" scoped>
.umo-node-margin-input {
  display: flex;
  flex-direction: column;
  gap: 10px;
  --td-comp-size-xs: 26px;
  width: 150px;
  :deep(.umo-input-number) {
    width: 100%;
  }
}
</style>
