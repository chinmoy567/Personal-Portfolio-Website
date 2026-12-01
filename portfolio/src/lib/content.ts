import siteJson from "../../content/site.json";
import seoJson from "../../content/seo.json";
import { SiteContentSchema, SeoContentSchema } from "./schema";
import type { SiteContent, SeoContent } from "./schema";

function validate<T>(schema: { parse: (data: unknown) => T }, data: unknown, file: string): T {
  try {
    return schema.parse(data);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : String(err);
    throw new Error(
      `Content validation failed for ${file}:\n${message}`
    );
  }
}

export const site: SiteContent = validate(SiteContentSchema, siteJson, "content/site.json");
export const seo: SeoContent = validate(SeoContentSchema, seoJson, "content/seo.json");
