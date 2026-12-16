import { ProductData } from "@/types/home_product.types";
import { SPProducts } from "@/types/search_product.type";
import { Star, StarHalf, Tag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type Props = {
    product: ProductData | SPProducts;
}

export default function ProductCard({ product }: Props) {
    return (
        <div className="w-full h-full border border-gray-200 rounded-xl bg-white group transition-all duration-300 ease-in-out hover:border-primary-300 cursor-pointer hover:shadow-soft">
            <div className="relative w-full h-full">

                {/* Image */}
                <div className="overflow-hidden rounded-t-xl">
                    <Image
                        src={product.image ?? "/images/no-image.svg"}
                        alt={product.title}
                        width={500}
                        height={400}
                        className="w-full h-50 object-contain group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                    />
                </div>

                {/* Content */}
                <div className="w-full px-3 py-4 space-y-2">

                    {/* Category badge */}
                    <span className="text-[10px] px-1.5 py-0.5 border border-primary-300 bg-primary-50 rounded-full w-max text-primary-500 inline-block">
                        {product.category.title}
                    </span>

                    {/* Title */}
                    <Link
                        href={`/products/${product.slug}/${product.attribute_value ?? product.attribute_value_slug}`}
                        className="text-primary-600 leading-snug mt-1 block text-sm font-medium line-clamp-2 hover:underline underline-offset-2"
                    >
                        {product.title}
                    </Link>

                    {/* SKU */}
                    {product.sku && (
                        <p className="text-[10px] text-zinc-400 flex items-center gap-1">
                            <Tag size={10} />
                            SKU: {product.sku}
                        </p>
                    )}
                </div>

            </div>
        </div>
    );
}