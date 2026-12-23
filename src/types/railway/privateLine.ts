import type { AddressState } from "@dczy/tie-pc";
import type { FileAttach } from "@/utils/base-entity";

export type PrivateLineStationType = "all" | "start" | "arrive";
export interface PrivateLineAttachment extends FileAttach {
  id?: string;
  filePath?: string;
  fileType?: string;
  fileRealName?: string;
}

export interface RailWayPrivatelLine {
  id: string;
  /** 站点Id*/
  stationId: string;
  /** 站点名称*/
  stationName: string;
  /** 专用线名称*/
  name: string;
  /** 专用线代码*/
  num: string;
  /** 取送车里程(米)*/
  transferMileage: number | string;
  /** 属性*/
  lineProperty: string;
  /** 类别*/
  lineType: string;
  /** 所属单位*/
  ownerUnit: string;
  /** 产权单位*/
  rightUnit: string;
  /** 共有单位*/
  shareUnit: string;
  /** 共有单位列表*/
  shareUnitList: string;
  /** 联系人*/
  contacts: string;
  /** 联系电话*/
  phone: string;
  /** 达到品类*/
  arriveCategory: string;
  /** 发送品类*/
  sendCategory: string;
  /** 超限*/
  overrun: boolean;
  /** 超重*/
  overweight: boolean;
  /** 集装箱发送办理范围*/
  containerSendHS: string;
  /** 集装箱到达办理范围*/
  containerArriveHS: string;
  /** 集装箱混装*/
  containerMixedLoading: boolean;
  /** 最大起重能力*/
  maxLiftingCapacity: number;
  /** 叉车起重能力*/
  forkliftLC: number;
  /** 20尺集装箱起重能力*/
  container20LC: number;
  /** 40尺集装箱起重能力*/
  container40LC: number;
  /** 危险品发送灌装*/
  dangerSendFilling: string;
  /** 危险品发送非灌装*/
  dangerSendNotFilling: string;
  /** 危险品发送集装箱*/
  dangerSendContainer: string;
  /** 危险品到达灌装*/
  dangerArriveFilling: string;
  /** 危险品到达非灌装*/
  dangerArriveNotFilling: string;
  /** 危险品到达集装箱*/
  dangerArriveContainer: string;
  /** 收费说明*/
  chargeRemark: string;
  /** 专用线地址 */
  address: string;
  /** 地址格式化 */
  addressFormat?: AddressState;
  /** 是否与专用线签订共用协议 */
  isAgreement: boolean;
  /** 附件 */
  fileAttach?: FileAttach[];
}

export interface PrivateLineItem extends RailWayPrivatelLine {
  tags?: string[];
  fileAttach?: PrivateLineAttachment[];
  fileAttachIds?: string | string[];
  isScrap?: boolean;
  scraperId?: string | null;
  scraperName?: string | null;
  scrapTime?: string | null;
  organizationId?: string;
  organizationRelationshipId?: string;
  organizationCode?: string;
  organizationRelationshipCode?: string;
  organizationName?: string;
  creatorName?: string;
  lastModifierName?: string;
  deleterName?: string | null;
  isDeleted?: boolean;
  deleterId?: string | null;
  deletionTime?: string | null;
  lastModificationTime?: string;
  lastModifierId?: string;
  creationTime?: string;
  creatorId?: string;
}

export type RailWayPrivatelLineCrudDto = Partial<
  Omit<RailWayPrivatelLine, "id">
> & {
  fileAttachIds?: string[];
};

export interface QueryPrivateLineParams {
  page:number,
  limit: number,
  name: string,
  stationName: string
}