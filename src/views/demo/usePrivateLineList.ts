import { GetPrivateLineList } from "@/api/railway/privateLine";
import { ElMessage } from "element-plus";
import { reactive, ref, toRefs } from "vue";
import type {
  PrivateLineItem,
  PrivateLineStationType,
} from "@/types/railway/privateLine";

const usePrivateLineList = () => {
  const privateLineName = ref("");
  const stationName = ref("");

  const otherQueryParams = reactive({
    stationType: "all" as PrivateLineStationType,
    category: "",
    isContainer: true,
    isDanger: true,
  });

  const privateLineList = ref<PrivateLineItem[]>([]);

  const paginationState = reactive({
    page: 1,
    limit: 20,
    totalCount: 0,
  });
  const indicateState = reactive({
    isLoading: false,
    isError: false,
  });

  const loadData = async () => {
    const payload = {
      ...paginationState,
      name: privateLineName.value,
      stationName: stationName.value,
    };
    if (otherQueryParams.stationType !== "all") {
      payload["isSend"] = otherQueryParams.stationType === "start";
      Object.assign(payload, {
        ...otherQueryParams,
      });
    }

    indicateState.isLoading = true;
    const [err, res] = await GetPrivateLineList(payload);
    indicateState.isLoading = false;
    if (err || !res.data || !Array.isArray(res.data.items)) {
      ElMessage.error(err?.message || "专用线数据加载失败");
      return;
    }
    privateLineList.value = res.data.items || [];
    paginationState.totalCount = res.data.totalCount || 0;
  };

  return {
    ...toRefs(otherQueryParams),
    indicateState,
    privateLineList,
    privateLineName,
    stationName,
    paginationState,
    loadData,
  };
};

export default usePrivateLineList;
