import { cache } from "react";
import { prisma } from "@/lib/prisma";
import {
  HOME_CONTENT_DEFAULTS,
  HOME_CONTENT_FIELDS,
} from "@/lib/home-content-fields";

export const getHomeContent = cache(async (): Promise<Record<string, string>> => {
  try {
    const rows = await prisma.siteContent.findMany({
      where: { key: { in: HOME_CONTENT_FIELDS.map((field) => field.key) } },
      select: { key: true, value: true },
    });

    return {
      ...HOME_CONTENT_DEFAULTS,
      ...Object.fromEntries(rows.map((row) => [row.key, row.value])),
    };
  } catch {
    return HOME_CONTENT_DEFAULTS;
  }
});

