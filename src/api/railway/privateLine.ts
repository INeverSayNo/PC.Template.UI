import { BaseApi } from "@/request";
import { GATEWAY_URL, USE_CRY_PTO } from "@/request/config";
import type { PagedResultDto, Rsp } from "@/request/types";
import type {
  PrivateLineItem,
  QueryPrivateLineParams,
  RailWayPrivatelLineCrudDto,
} from "@/types/railway/privateLine";

const Api = new BaseApi({ baseURL: GATEWAY_URL, crypto: USE_CRY_PTO });

export async function GetPrivateLineList(params: Partial<QueryPrivateLineParams>) {
  return Api.post<Rsp<PagedResultDto<PrivateLineItem>>>(
    `api/resource/railway/private-page`,
    params,
  );
}

export async function GetPrivateLineDetail(id: string) {
  return Api.get<Rsp<PrivateLineItem>>(
    `api/resource/railway/${id}/private-line`,
  );
}
export async function CreatePrivateLine(
  stationId: string,
  payload: RailWayPrivatelLineCrudDto,
) {
  return Api.post<Rsp<boolean>>(
    `api/resource/railway/${stationId}/private-line`,
    payload,
    true,
  );
}

export async function UpdatePrivateLine(
  id: string,
  payload: RailWayPrivatelLineCrudDto,
) {
  return Api.put<Rsp<boolean>>(
    `api/resource/railway/${id}/private-line`,
    payload,
  );
}
