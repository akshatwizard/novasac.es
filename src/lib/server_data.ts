import type { MenuResponse } from "@/types/menu.types";
import type { HomeCategoryData, HomeCategoryResponse } from "@/types/home_category.types";
import type { FAQData, FAQResponse } from "@/types/faq.types";

/**
 * Data fetched on the server so that the menu, footer and FAQ are in the HTML that
 * search engines receive (before, they only appeared after JavaScript ran in the browser).
 * Cached for an hour; on failure the components fetch it in the browser as before.
 */
const API = "https://admin.novasac.es/api";

async function getJson<T>(path: string): Promise<T | null> {
    try {
        const res = await fetch(`${API}${path}`, {
            next: { revalidate: 3600 },
            signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) return null;
        return (await res.json()) as T;
    } catch {
        return null;
    }
}

export async function getMenu(): Promise<MenuResponse | null> {
    const data = await getJson<MenuResponse>("/menu");
    return data?.data ? data : null;
}

export async function getHomeCategories(): Promise<HomeCategoryData[] | null> {
    const data = await getJson<HomeCategoryResponse>("/home/category");
    return data?.data ?? null;
}

export async function getFaqs(): Promise<FAQData[] | null> {
    const data = await getJson<FAQResponse>("/home/faq");
    return data?.data ?? null;
}
