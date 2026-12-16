'use client';

import Image from "next/image";
import Link from "next/link";
import { ProductData } from "@/types/home_product.types";

type Props = {
    product: ProductData;
    /** Image beside the text instead of on top — used for the featured card in the categories grid. */
    horizontal?: boolean;
    /** Smaller card for the homepage Popular Products strip (shorter image, no SKU). */
    compact?: boolean;
};

export const productHref = (product: ProductData) =>
    `/products/${product.slug}/${product.attribute_value ?? product.attribute_value_slug ?? ""}`;

export const productImage = (product: ProductData) => product.image ?? "/images/no-image.svg";

/** Popular-products card in the same style as the catalog listing card: image, title and SKU, linking to the product. */
export default function HomeProductCard({ product, horizontal, compact }: Props) {
    const href = productHref(product);

    return (
        <div className={`group relative flex ${horizontal ? "flex-row" : "flex-col"} rounded-2xl border border-black/10 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-primary-300 overflow-hidden`}>

            {/* Image */}
            {/* Square frame: product photos (mostly portrait or square) fill it instead of floating in a short, wide strip */}
            <Link
                href={href}
                className={`relative shrink-0 overflow-hidden bg-white ${horizontal ? "w-32 sm:w-40 self-stretch min-h-32" : compact ? "aspect-[5/4] w-full" : "aspect-square w-full"}`}
                tabIndex={-1}
                aria-hidden="true"
            >
                <Image
                    src={productImage(product)}
                    alt={product.title}
                    fill
                    sizes={horizontal ? "160px" : "(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"}
                    className={`object-contain ${horizontal ? "p-1" : "p-2"} transition-transform duration-700 ease-out group-hover:scale-105`}
                />
            </Link>

            {/* Content */}
            <div className={`flex flex-col flex-1 min-w-0 ${compact ? "gap-1.5 p-3" : "space-y-2"} ${horizontal ? "p-3 sm:p-4" : compact ? "" : "px-4 py-4"}`}>
                <Link href={href}>
                    <h3 className={`${compact ? "text-sm" : "text-[15px]"} font-semibold text-gray-800 leading-snug transition hover:text-primary-600 line-clamp-2`}>
                        {product.title}
                    </h3>
                </Link>

                {product.sku && !compact && (
                    <p className="text-[10px] text-gray-400 tracking-wide">
                        SKU · {product.sku}
                    </p>
                )}

            </div>
        </div>
    );
}
