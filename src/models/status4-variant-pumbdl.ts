import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Which version of each Object to return. `any` returns the latest draft or published version. */
export const Status4VariantPumbdl = {
  Published: "published",
  Draft: "draft",
  Any: "any",
} as const;
export type Status4VariantPumbdl =
  | (typeof Status4VariantPumbdl)[keyof typeof Status4VariantPumbdl]
  | (string & {});

export const status4VariantPumbdlSchema: EnumSchema<Status4VariantPumbdl> =
  s.enumOf<Status4VariantPumbdl>(Status4VariantPumbdl);
