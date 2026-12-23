<template>
  <DComDialog
    :show-fullscreen="true"
    :model-value="showDetails"
    :width="760"
    title="专用线信息维护"
    :destroy-on-close="true"
    :close-on-click-modal="false"
    @close="close"
  >
    <el-form
      ref="formRef"
      :model="editState"
      class="form-container"
      label-position="top"
      label-suffix=":"
      :rules="rules"
    >
      <el-row :gutter="16">
        <el-col :span="12">
          <el-form-item label="关联站点" prop="stationId">
            <DStationAddressSelect
              v-model:address="stationName"
              station-type="railway"
              placeholder="请输入关联站点"
              :rules="[{ required: true }]"
              @success="handleStationChange"
            ></DStationAddressSelect>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="专用线名称" prop="name">
            <el-input
              v-model="editState.name"
              placeholder="请输入专用线名称"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="专用线代码" prop="num">
            <el-input
              v-model="editState.num"
              placeholder="请输入专用线代码"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="取货里程" prop="transferMileage">
            <el-input
              v-model="editState.transferMileage"
              type="number"
              placeholder="请输入取货里程"
            >
              <template #suffix>米</template>
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item label="专用线地址">
        <DMapSelect v-model:value="editState.addressFormat"></DMapSelect>
      </el-form-item>
      <el-row :gutter="16">
        <el-col :span="12">
          <el-form-item label="联系人姓名" prop="contacts">
            <el-input
              v-model="editState.contacts"
              placeholder="请输入联系人姓名"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item
            label="联系人电话"
            prop="phone"
            :rules="[
              {
                validator: validatorNoHZZM,
                message: '请输入正确的电话号码',
                trigger: 'blur',
              },
            ]"
          >
            <el-input
              v-model="editState.phone"
              placeholder="请输入联系人电话"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="收费标准" prop="chargeRemark">
            <el-input
              v-model="editState.chargeRemark"
              type="textarea"
              :rows="3"
              placeholder="请输入收费标准"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="" prop="isAgreement">
            <span>是否与专用线签订共用协议</span>
            <el-switch
              v-model="editState.isAgreement"
              inline-prompt
            ></el-switch>
          </el-form-item>
        </el-col>

        <el-col :span="24">
          <el-form-item label="附件信息">
            <DUploadImage
              v-model="fileAttachList"
              :action="action"
              :limit="1"
            ></DUploadImage>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <el-button @click="showDetails = false">取消</el-button>
      <el-button type="primary" :loading="loading" @click="handleSave">
        保存
      </el-button>
    </template>
  </DComDialog>
</template>

<script setup lang="ts">
import { reactive, ref, watch } from "vue";
import { ElMessage, type FormInstance, type FormRules } from "element-plus";
import { FILE_URL } from "@/request/config";
import { validatorNoHZZM } from "@/utils";
import type { DUploadImageFile, StationAddressSelectItem } from "@dczy/tie-pc";
import type { PrivateLineItem } from "@/types/railway/privateLine";
import {
  CreatePrivateLine,
  UpdatePrivateLine,
} from "@/api/railway/privateLine";

export interface EditFormProps {
  privateLine: PrivateLineItem | null;
  stationId?: string;
}

export interface EditFormEmits {
  (eventName: "success", payload: PrivateLineItem): void;
}

defineOptions({ name: "PrivateLineEditForm" });

const props = withDefaults(defineProps<EditFormProps>(), {
  privateLine: null,
  stationId: "",
});

const emit = defineEmits<EditFormEmits>();

const showDetails = defineModel({
  type: Boolean,
  required: true,
});

const formRef = ref<FormInstance>();

const editState = reactive({
  name: "",
  num: "",
  transferMileage: "",
  addressFormat: {
    address: "",
  },
  contacts: "",
  phone: "",
  chargeRemark: "",
  isAgreement: false,
});

const stationName = ref("");
const stationIptId = ref("");
const loading = ref(false);
const fileAttachList = ref<DUploadImageFile[]>([]);
const expand = ref({ danger: false, LiftingCapacity: false, container: false });
const action = `${FILE_URL}/privateline`;

const rules: FormRules = {
  name: [{ required: true, message: "请输入专用线名称", trigger: "blur" }],
  num: [{ required: true, message: "请输入专用代码", trigger: "blur" }],
};

const handleStationChange = (payload: StationAddressSelectItem) => {
  stationIptId.value = payload.id;
};

const handleSave = async () => {
  const valid = await formRef.value?.validate().catch(() => false);
  if (!valid) {
    ElMessage.warning("请完整填写表单信息");
    return;
  }
  const isEdit = Boolean(props.privateLine);
  const fn = isEdit ? UpdatePrivateLine : CreatePrivateLine;
  const [err, res] = await fn(
    isEdit ? props.privateLine!.id : props.stationId,
    editState,
  );
  if (err || !res) {
    ElMessage.error(`${isEdit ? "修改" : "新增"}失败, 请重试`);
    return;
  }
  ElMessage.success(`${isEdit ? "修改" : "新增"}成功`);

  showDetails.value = false;
};

const clearState = () => {
  stationIptId.value = "";
  stationName.value = "";
  editState.name = "";
  editState.num = "";
  editState.transferMileage = "";
  editState.contacts = "";
  editState.phone = "";
  editState.chargeRemark = "";
  editState.isAgreement = false;
  editState.addressFormat.address = "";
};

const close = () => {
  clearState();
  showDetails.value = false;
};

const initState = (payload: PrivateLineItem | null) => {
  if (!payload) {
    clearState();
    return;
  }
  editState.name = payload.name;
  editState.num = payload.num;
  editState.transferMileage = `${payload.transferMileage}`;
  editState.contacts = payload.contacts;
  editState.phone = payload.phone;
  editState.chargeRemark = payload.chargeRemark;
  editState.isAgreement = payload.isAgreement;
  stationIptId.value = payload.stationId;
  stationName.value = payload.stationName;
};
watch(() => props.privateLine, initState);
</script>
