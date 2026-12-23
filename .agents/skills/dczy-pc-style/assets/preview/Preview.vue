<script setup lang="ts">
  import { computed, reactive, ref } from 'vue'
  import { DLayout } from '@dczy/tie-pc'

  const rows = ref([
    { id: 1, name: '华东物流中心', station: '上海', status: '运行中' },
    { id: 2, name: '华中集运站', station: '武汉', status: '待确认' },
    { id: 3, name: '西南配送中心', station: '成都', status: '运行中' },
    ...['北京', '西安', '青岛', '南京', '深圳', '昆明', '南宁', '杭州'].map((city, index) => ({
      id: index + 4,
      name: city + '多式联运铁路货运站与城市配送综合服务中心',
      station: city,
      status: '运行中'
    }))
  ])
  const columns = [
    { name: 'name', label: '站点名称' },
    { name: 'station', label: '城市' }
  ]
  const query = reactive({ name: '', status: '' })
  const applied = ref({ ...query })
  const failed = ref(false)
  const filtered = computed(() =>
    failed.value
      ? []
      : rows.value.filter(
          (row) =>
            row.name.includes(applied.value.name.trim()) &&
            (!applied.value.status || row.status === applied.value.status)
        )
  )
  const dialog = ref(false)
  const selected = ref(rows.value[0])
  const editing = ref(false)
  const draft = ref('')
  const error = ref('')
  const loading = ref(false)
  const page = ref(1)
  const pageSize = ref(10)
  const runQuery = () => {
    failed.value = false
    page.value = 1
    applied.value = { ...query }
  }
  const reset = () => {
    query.name = query.status = ''
    runQuery()
  }
  const showDetails = (row: (typeof rows.value)[number], edit = false) => {
    editing.value = edit
    draft.value = row.name
    error.value = ''
    selected.value = row
    dialog.value = true
  }
  const save = () => {
    if (!draft.value.trim()) {
      error.value = '请输入站点名称'
      return
    }
    selected.value.name = draft.value.trim()
    dialog.value = false
    runQuery()
  }
</script>

<template>
  <main class="preview">
    <header>
      <div
        ><h1 class="type-h2 c-structure">站点管理</h1
        ><p class="type-body-sm">本地示例 · 仅使用模拟数据</p></div
      >
      <div class="states">
        <el-switch v-model="loading" active-text="模拟加载" :disabled="failed" />
        <el-switch v-model="failed" active-text="模拟失败" :disabled="loading" />
      </div>
    </header>
    <el-card class="dczy-card" shadow="never">
      <el-alert
        class="dczy-alert"
        v-if="failed"
        title="模拟查询失败，请点击查询重试。"
        type="error"
        :closable="false"
      />
      <div v-else class="states">
        <span class="c-primary">交互色</span>
        <el-button class="dczy-button" size="large">大号</el-button>
        <el-button class="dczy-button">默认</el-button>
        <el-button class="dczy-button" size="small">小号</el-button>
        <el-button class="dczy-button" type="primary" disabled>已禁用</el-button>
        <el-checkbox>选择站点</el-checkbox>
        <el-radio-group v-model="query.status">
          <el-radio value="">全部</el-radio>
          <el-radio value="运行中">运行中</el-radio>
        </el-radio-group>
      </div>
    </el-card>
    <DLayout
      class="dczy-list"
      :table-attrs="{ class: 'dczy-table' }"
      :columns="columns"
      :table-data="filtered.slice((page - 1) * pageSize, page * pageSize)"
      :query-data="query"
      :total="filtered.length"
      :page-size="pageSize"
      :show-bar="false"
      :show-quick-query="false"
      :query-default-show="true"
      :loading="loading"
      :operate="{ show: true, width: 140 }"
      :selection="false"
      @query="runQuery"
      @query-reset="reset"
      @page-change="
        (n, size) => {
          page = n
          pageSize = size
        }
      "
    >
      <template #queryform>
        <el-form-item label="站点名称" prop="name">
          <el-input
            class="dczy-field query-control"
            v-model="query.name"
            clearable
            placeholder="输入名称"
            @keyup.enter="runQuery"
          />
        </el-form-item>
        <el-form-item label="状态" prop="status">
          <el-select
            class="dczy-field query-control"
            v-model="query.status"
            clearable
            placeholder="全部状态"
          >
            <el-option
              v-for="value in ['运行中', '待确认']"
              :key="value"
              :label="value"
              :value="value"
            />
          </el-select>
        </el-form-item>
      </template>
      <template #customColumn>
        <el-table-column label="状态">
          <template #default="{ row }">
            <el-tag class="dczy-tag" :type="row.status === '运行中' ? 'success' : 'warning'">{{
              row.status
            }}</el-tag>
          </template>
        </el-table-column>
      </template>
      <template #operate="{ row }">
        <el-button link type="primary" @click="showDetails(row)">详情</el-button>
        <el-button link type="primary" @click="showDetails(row, true)">编辑</el-button>
      </template>
    </DLayout>
    <el-dialog
      class="dczy-dialog"
      modal-class="dczy-mask"
      v-model="dialog"
      :title="editing ? '编辑站点' : '站点详情'"
      width="560px"
      append-to-body
    >
      <el-form v-if="editing" label-position="top" @submit.prevent="save">
        <el-form-item label="站点名称" required :error="error">
          <el-input class="dczy-field" v-model="draft" @input="error = ''" />
        </el-form-item>
      </el-form>
      <el-descriptions v-else :column="1">
        <el-descriptions-item label="站点名称">{{ selected.name }}</el-descriptions-item>
        <el-descriptions-item label="城市">{{ selected.station }}</el-descriptions-item>
      </el-descriptions>
      <el-alert
        class="dczy-alert"
        type="info"
        :closable="false"
        title="此处为本地预览，不会写入业务数据。"
      />
      <template #footer>
        <el-button @click="dialog = false">关闭</el-button>
        <el-button class="dczy-button" v-if="editing" type="primary" @click="save">保存</el-button>
      </template>
    </el-dialog>
  </main>
</template>

<style scoped>
  .preview {
    display: grid;
    grid-template-rows: auto auto minmax(480px, 1fr);
    min-height: 100vh;
    padding: var(--dczy-space-8);
    gap: var(--dczy-space-6);
  }

  header,
  .states {
    display: flex;
    gap: var(--dczy-space-5);
    flex-wrap: wrap;
    align-items: center;
  }

  header {
    justify-content: space-between;
  }

  header p {
    color: var(--dczy-text-secondary);
  }

  .states .el-button + .el-button {
    margin-left: 0;
  }

  .query-control {
    width: 240px;
    max-width: 100%;
  }

  .preview .d-layout {
    height: 100%;
  }
</style>
