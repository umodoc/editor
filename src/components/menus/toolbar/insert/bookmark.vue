<template>
  <menus-button
    ico="bookmark"
    :text="t('insert.bookmark.text')"
    huge
    @menu-click="dialogVisible = true"
  />
  <modal
    :visible="dialogVisible"
    width="420px"
    draggable
    destroy-on-close
    :confirm-btn="t('insert.bookmark.ok')"
    @confirm="insertBookmark"
    @close="dialogVisible = false"
  >
    <template #header>
      <icon name="bookmark" />
      {{ t('insert.bookmark.set') }}
    </template>
    <div class="umo-bookmark-container">
      <t-form label-align="top" colon>
        <t-form-item
          :label="t('insert.bookmark.textName')"
          style="margin-bottom: 10px"
        >
          <t-input
            v-model.trim="bookmarkText"
            status="default"
            :maxcharacter="30"
            :placeholder="t('insert.bookmark.placeholder')"
            clearable
          />
        </t-form-item>
        <t-form-item class="bookmark-list">
          <t-table
            row-key="bookmarkRowId"
            height="250"
            :data="bookmarkData"
            :columns="bookmarkColumns"
            :active-row-type="'single'"
            lazy-load
            @active-change="onActiveChange"
          >
            <template #operation="{ row }">
              <tooltip :content="t('insert.bookmark.delete')">
                <t-button
                  size="small"
                  shape="square"
                  variant="text"
                  @click="rowDelete(row)"
                  ><icon name="node-delete"
                /></t-button>
              </tooltip>
            </template>
          </t-table>
        </t-form-item>
        <t-form-item>
          <t-checkbox v-model="page.showBookmark">{{
            t('insert.bookmark.show')
          }}</t-checkbox>
        </t-form-item>
      </t-form>
    </div>
  </modal>
</template>
<script setup>
const container = inject('container')
const editor = inject('editor')
const page = inject('page')

// 弹窗口显示隐藏 true显示 默认隐藏
let dialogVisible = $ref(false)
// 书签名称
let bookmarkText = $ref('')
// 书签数据
let bookmarkData = []
// 书签表格显示列
const bookmarkColumns = [
  {
    colKey: 'bookmarkRowName',
    title: t('insert.bookmark.textName'), // '书签名称',
    ellipsis: false,
    align: 'left',
  },
  {
    colKey: 'operation',
    title: t('insert.bookmark.actions'), // '操作',
    width: 70,
    fixed: 'right',
    align: 'center',
  },
]

// 书签插入
const insertBookmark = () => {
  // 书签名称不为空时不处理
  if (bookmarkText) {
    let existbmName = ''
    if (bookmarkData.length > 0) {
      for (const item of bookmarkData) {
        if (item.bookmarkRowName === bookmarkText) {
          existbmName = item.bookmarkRowName
          break
        }
      }
    }
    // 存在-1
    if (!existbmName) {
      if (editor.value?.commands.setBookmark({ bookmarkName: bookmarkText })) {
        dialogVisible = false
      }
    } else {
      if (editor.value?.commands.focusBookmark(existbmName)) {
        dialogVisible = false
      }
    }
  } else {
    const dialog = useAlert({
      attach: container,
      theme: 'warning',
      header: t('insert.bookmark.text'),
      body: t('insert.bookmark.emptyError'),
      onConfirm() {
        dialog.destroy()
      },
    })
  }
}
const onActiveChange = (highlightRowKeys, ctx) => {
  // 重置文档
  bookmarkText = ctx.currentRowData?.bookmarkRowName
}
const rowDelete = (row) => {
  if (editor.value?.commands.deleteBookmark(row.bookmarkRowName)) {
    dialogVisible = false
  }
}
const getCurWordAllBookmark = () => {
  try {
    bookmarkText = ''
    editor.value?.commands.getAllBookmarks((data) => {
      bookmarkData = data
    })
  } catch (e) {
    dialogVisible = false
  }
}
watch(
  () => dialogVisible,
  () => {
    if (dialogVisible) {
      getCurWordAllBookmark()
    }
  },
)
</script>

<style lang="less" scoped>
.bookmark-list {
  border: solid 1px var(--umo-border-color-dark);
  border-radius: var(--umo-radius);
  margin-bottom: 5px;
  overflow: hidden;
  :deep(table) {
    th,
    td,
    tr {
      border: none !important;
      padding: 4px 10px;
    }
    th {
      border-bottom: solid 1px var(--umo-border-color) !important;
    }
  }
}
</style>
