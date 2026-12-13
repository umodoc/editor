import { mergeAttributes, Node } from '@tiptap/core'
import { VueNodeViewRenderer } from '@tiptap/vue-3'

import NodeView from './node-view.vue'

export default Node.create({
  name: 'optionBox',
  group: 'inline',
  inline: true,
  atom: true,
  addAttributes() {
    return {
      target: {
        default: 'checkbox', // 'checkbox' 或 'radio'
      },
      items: {
        default: [],
        parseHTML: (element) => {
          const _data = element.hasAttribute('items')
            ? element.getAttribute('items')
            : null
          return _data ? JSON.parse(_data) : null
        },
        renderHTML: (attributes) => ({
          // 在渲染 HTML 时，确保 items 被序列化为字符串
          items: attributes.items ? JSON.stringify(attributes.items) : null,
        }),
      },
      checkAll: {
        default: false,
      },
      checked: {
        default: true,
      },
      updated: {
        default: false,
      },
    }
  },

  parseHTML() {
    return [{ tag: 'span[data-type="option-box"]' }]
  },

  renderHTML({ HTMLAttributes }) {
    const showText = HTMLAttributes['items'] || ''

    return [
      'span',
      mergeAttributes(HTMLAttributes, { 'data-type': 'option-box' }),
      showText,
    ]
  },
  addNodeView() {
    return VueNodeViewRenderer(NodeView)
  },
  addCommands() {
    return {
      insertOptionBox:
        (options) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: options,
          })
        },
      updateOptionBox:
        (options) =>
        ({ commands }) => {
          return commands.updateAttributes(this.name, options)
        },
    }
  },
})
