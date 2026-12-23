import type { Sharp } from "sharp";
export interface CutoutOptions {
  scale?: number;
  max?: number;
  white?: number;
  reach?: number;
  window?: number;
  green?: boolean;
  keep?: number;
  force?: boolean;
}
export function cutout(src: string | Buffer, o?: CutoutOptions): Promise<{ image: Sharp; cut: boolean }>;
