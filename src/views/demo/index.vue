<template>
  <DLayout
    v-model:show-details="showDetail"
    ref="layoutRef"
    class="dczy-list"
    :table-attrs="{ class: 'dczy-table' }"
    :columns="privateLineTableColumns"
    :table-data="privateLineList"
    :total="paginationState.totalCount"
    :page-size="paginationState.limit"
    :loading="indicateState.isLoading"
    :query-default-show="true"
    :show-quick-query="false"
    :show-bar="false"
    :operate="{ show: true, width: 180 }"
    dialog-dt-width="760"
    dt-title="专用线详情"
    @query="handleQuery"
    @query-reset="handleReset"
    @page-change="handlePageChange"
  >
    <template #querybutton>
      <el-button v-if="canAdd" @click="handleAdd">新增</el-button>
    </template>

    <template #queryform>
      <el-form-item label="专用线名称">
        <el-input
          class="dczy-field"
          v-model="privateLineName"
          clearable
          placeholder="请输入专用线名称"
        />
      </el-form-item>
      <el-form-item label="所属站点">
        <DStationAddressSelect
          v-model:address="stationName"
          station-type="railway"
          placeholder="请选择所属站点"
        ></DStationAddressSelect>
      </el-form-item>
      <el-form-item label="站点类型">
        <el-radio-group v-model="stationType" class="inline-block">
          <el-radio value="all">全部</el-radio>
          <el-radio value="start">发站</el-radio>
          <el-radio value="arrive">到站</el-radio>
        </el-radio-group>
      </el-form-item>
      <template v-if="stationType !== 'all'">
        <el-form-item label="货物品类">
          <el-input v-model="category" clearable placeholder="请输入货物品类" />
        </el-form-item>
        <el-form-item label="是否集装箱">
          <el-radio-group v-model="isContainer" class="inline-block">
            <el-radio :value="true">是</el-radio>
            <el-radio :value="false">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="是否危险品">
          <el-radio-group v-model="isDanger" class="inline-block">
            <el-radio :value="true">是</el-radio>
            <el-radio :value="false">否</el-radio>
          </el-radio-group>
        </el-form-item>
      </template>
    </template>

    <template #operate="scope">
      <el-button type="primary" link @click="openDetail(scope.row)"
        >详情</el-button
      >

      <el-button type="primary" link @click="handleEdit(scope.row)"
        >编辑</el-button
      >
    </template>

    <template #stationName="scope">
      <el-link
        v-if="canOpenStation"
        type="primary"
        :underline="false"
        @click="toStationDetail(scope.row)"
      >
        {{ scope.row.stationName || "-" }}
      </el-link>
      <span v-else>{{ scope.row.stationName || "-" }}</span>
    </template>

    <template #tags="scope">
      <el-tag
        v-for="tag in normalizePrivateLineTags(scope.row.tags)"
        :key="tag"
        type="success"
        class="my-2px mr-4px dczy-tag"
      >
        {{ tag }}
      </el-tag>
     
    </template>

    <template #contacts="scope">
      <span v-if="scope.row.phone" v-html="getContactHtml(scope.row)" />
      <span v-else>{{ scope.row.contacts || "-" }}</span>
    </template>

    <template #customColumn>
      <el-table-column
        label="专用线等级"
        width="160"
        align="center"
        prop="lineType"
      >
        <template #default="scope">
          <el-tag class="dczy-tag" :type="getLineType(scope.row.lineType)">{{
            scope.row.lineType || "-"
          }}</el-tag>
        </template>
        <template #header>
          <el-tooltip placement="bottom" effect="light">
            <template #content>
              <div class="type-tooltip">
                <p>A类：托运人和收货人只能是专用线名称栏所列单位。</p>
                <p>B类：还可以是与车站和专用线单位签订共用协议的其他单位。</p>
                <p>C类：开放式共用专用线，托运人、收货人不受前两类限制。</p>
              </div>
            </template>
            <span class="inline-flex gap-4px cursor-help items-center">
              专用线等级
              <DAliIcon icon-name="help-circle" />
            </span>
          </el-tooltip>
        </template>
      </el-table-column>
    </template>

    <template #detailsExtented>
      <PrivateLineDetailForm :private-line-detail="detailRow" />
    </template>
  </DLayout>
  <PrivateLineEditForm
    v-model="showEdit"
    :private-line="editRow"
  ></PrivateLineEditForm>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, useTemplateRef, watch } from "vue";
import { DLayout } from "@dczy/tie-pc";
import { checkFunPermissionAsync } from "@/utils/funPermissionChecked";
import { privateLineTableColumns } from "./config";
import PrivateLineDetailForm from "./components/privateLineDetailForm.vue";
import PrivateLineEditForm from "./components/privateLineEditForm.vue";
import usePrivateLineList from "./usePrivateLineList";
import { normalizePrivateLineTags } from "./utils";
import { useRoute, useRouter } from "vue-router";
import { createPrivatePhone } from "@/components/PrivatePhone/createPrivatePhone";
import type { PrivateLineItem } from "@/types/railway/privateLine";

defineOptions({ name: "RailwayPrivateLineList" });

const route = useRoute();
const router = useRouter();
const layoutRef = useTemplateRef("layoutRef");
const {
  privateLineList,
  privateLineName,
  stationName,
  paginationState,
  indicateState,
  loadData,
  isDanger,
  isContainer,
  category,
  stationType,
} = usePrivateLineList();

const canAdd = ref(false);
const handleQuery = () => {
  paginationState.page = 1;
  layoutRef.value?.setCurrentPage(1);
  loadData();
};

const handleReset = () => {
  paginationState.page = 1;
  paginationState.limit = 20;
  paginationState.totalCount = 0;
  privateLineName.value = "";
  stationName.value = "";
  stationType.value = "all";
  category.value = "";
  isContainer.value = true;
  isDanger.value = true;
  layoutRef.value?.setCurrentPage(1);
  loadData();
};

const handlePageChange = (page: number, pageSize: number) => {
  paginationState.page = page;
  paginationState.limit = pageSize;
  loadData();
};

const showDetail = ref(false);
const detailRow = ref<PrivateLineItem | null>(null);
const openDetail = (row: PrivateLineItem) => {
  detailRow.value = { ...row };
  showDetail.value = true;
};

const showEdit = ref(false);
const editRow = ref<PrivateLineItem | null>(null);
const handleEdit = (row: PrivateLineItem) => {
  editRow.value = { ...row };
  showEdit.value = true;
};
const handleAdd = () => {
  editRow.value = null;
  showEdit.value = true;
};

const canOpenStation = computed(() => router.hasRoute("RailwayStationDetail"));
const toStationDetail = (row: PrivateLineItem) => {
  if (!canOpenStation.value || !row.stationId) return;
  router.push({
    path: "/resource-app/station-dt",
    query: { id: row.stationId, name: row.stationName },
  });
};
const getContactHtml = (row: PrivateLineItem) =>
  createPrivatePhone(row.phone || "", row.contacts || "").outerHTML;

const getLineType = (
  lineType?: string,
): "success" | "warning" | "danger" | "info" => {
  if (lineType === "A") return "success";
  if (lineType === "B") return "warning";
  if (lineType === "C") return "danger";
  return "info";
};

watch(
  () => route.query.privateName,
  async (value) => {
    privateLineName.value = typeof value === "string" ? value : "";
    paginationState.page = 1;
    handleQuery();
  },
  {
    immediate: true,
  },
);

onMounted(() => {
  checkFunPermissionAsync("/resource-app/station-dt", "newPrivateLine").then(
    (allowed) => {
      canAdd.value = allowed === true;
    },
  );
});
</script>

<style scoped lang="less">
.type-tooltip {
  max-width: 24rem;
  line-height: 1.7;
}
</style>
