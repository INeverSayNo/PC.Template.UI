import type { AxiosResponse } from "axios";
import type { ResponseError } from "@dczy/tie-tools";

export type RuntimeEnv = "dev" | "test" | "pro";

export type ApiResult<T, E = unknown> = Promise<[ResponseError<E> | null, T]>;

export type ApiResponseResult<T, E = unknown> = Promise<
  [ResponseError<E> | null, AxiosResponse<T> | null]
>;

export interface ConfigOptions {
  applicationId: string;
  login_url: UrlObject;
  gateway_url: UrlObject;
  view_url: UrlObject;
  estimatePrice_url: UrlObject;
  businessDataSync_url: UrlObject;
  single_map_url: UrlObject;
  useCrypto: boolean;
  cryptoType: number;
  auth: {
    clientId: string;
    clientSecret: string;
  };
}

export interface UrlObject {
  dev: string;
  pro: string;
  test: string;
}

export interface RuntimeEndpoints {
  gateway: string;
  login: string;
  view: string;
  estimatePrice: string;
  businessDataSync: string;
  singleMap: string;
}

export interface Rsp<T, V = {}> {
  data: T;
  multipleData: V;
  multipleMessage: {};
  isSuccessful: boolean;
  message: string | number | null;
  code: string | number | null;
}
export interface Rsp8<T, V = {}> {
  result: T;
  message: string | number | null;
  code: string | number | null;
}

export interface PagedResultDto<T> {
  totalCount: number;
  items?: T[];
  isSuccessful: boolean;
  message: string;
}
