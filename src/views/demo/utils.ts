import { GetAddress } from "@/utils";
import type { PrivateLineAttachment } from "@/types/railway/privateLine";

export const splitPrivateLineValues = (value?: string) =>
  (value || "")
    .split(/[,，、]/)
    .map((item) => item.trim())
    .filter(Boolean);

export const normalizePrivateLineTags = (tags?: string[]) =>
  (Array.isArray(tags) ? tags : []).flatMap((tag) =>
    splitPrivateLineValues(String(tag)),
  );

export const getPrivateLineAddress = (address?: string) => {
  if (!address || address === "null") return "地址收集中";
  return GetAddress(address)?.address || address;
};

const imageExtensions = new Set(["png", "jpg", "jpeg", "bmp", "gif", "webp"]);

export const isPrivateLineImage = (file: PrivateLineAttachment) => {
  const value = file.fileType || file.filePath || file.fileRealName || "";
  const fileExtension =
    value.split("?")[0].split(".").pop()?.toLowerCase() || "";
  return imageExtensions.has(fileExtension);
};
