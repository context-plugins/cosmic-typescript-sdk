import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Sort order. Prefix with `-` for descending. */
export const SortListMedia = {
  CreatedAt: "created_at",
  CreatedAt2: "-created_at",
  ModifiedAt: "modified_at",
  ModifiedAt2: "-modified_at",
  Random: "random",
} as const;
export type SortListMedia = (typeof SortListMedia)[keyof typeof SortListMedia] | (string & {});

export const sortListMediaSchema: EnumSchema<SortListMedia> = s.enumOf<SortListMedia>(SortListMedia);
