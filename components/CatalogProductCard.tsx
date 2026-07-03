"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import AddToEnquiryButton from "@/components/AddToEnquiryButton";
import WishlistLoginButton from "@/components/WishlistLoginButton";
import type { ExportProduct } from "@/data/products";

type CatalogProductCardProps = {
  product: ExportProduct;
  index?: number;
  variant?: "default" | "myntra";
};

const fallbackImages: Record<string, string> = {
  "ladies-garments": "/content-women-shopping-mall.jpg",
  "mens-garments": "/fast-fashion.jpg",
  fabrics: "/product_category.jpg",
  accessories: "/online-marketing.jpg",
  footwear:
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=80",
  machinery: "/product_category.jpg",
  "general-goods": "/e-commerce.jpg",
};

const hoverImageSets: Record<string, string[]> = {
  "ladies-garments": [
    "/catalogue-ai/lotus-kurti-01.png",
    "/catalogue-ai/lotus-kurti-02.png",
    "/catalogue-ai/lotus-kurti-03.png",
    "/catalogue-ai/lotus-kurti-04.png",
    "/catalogue-ai/lotus-kurti-05.png",
    "/catalogue-ai/lotus-kurti-06.png",
    "/catalogue-ai/lotus-kurti-07.png",
    "/catalogue-ai/lotus-kurti-08.png",
    "/catalogue-ai/lotus-kurti-09.png",
    "/catalogue-ai/lotus-kurti-10.png",
  ],
  "mens-garments": [
    "/catalogue-mens/classic-formal-shirts.png",
    "/catalogue-mens/slim-fit-formal-shirts.png",
    "/catalogue-mens/striped-formal-shirts.png",
    "/catalogue-mens/casual-cotton-shirts.png",
    "/catalogue-mens/denim-shirts.png",
    "/catalogue-mens/printed-casual-shirts.png",
    "/catalogue-mens/polo-tshirts.png",
    "/catalogue-mens/jeans-denim-bottoms.png",
  ],
};

export default function CatalogProductCard({
  product,
  index = 0,
  variant = "default",
}: CatalogProductCardProps) {
  const fallbackImage =
    fallbackImages[product.categorySlug] || "/product_category.jpg";
  const [imageSrc, setImageSrc] = useState(product.image || fallbackImage);
  const [hoveringImage, setHoveringImage] = useState(false);
  const [hoverImageIndex, setHoverImageIndex] = useState(0);
  const rating = (4 + (index % 5) / 10).toFixed(1);
  const ratingCount = index % 2 === 0 ? "1.2k" : "798";
  const price = 499 + ((index * 47) % 700);
  const mrp = price + 900 + ((index * 23) % 700);
  const discount = Math.round(((mrp - price) / mrp) * 100);
  const size = ["M", "L", "XL", "4XL"][index % 4];
  const hoverImages = useMemo(() => {
    const baseImage = product.image || fallbackImage;
    const relatedImages = hoverImageSets[product.categorySlug] || [];
    const rotatedImages =
      relatedImages.length > 0
        ? [
            ...relatedImages.slice(index % relatedImages.length),
            ...relatedImages.slice(0, index % relatedImages.length),
          ]
        : [];

    return [
      baseImage,
      ...rotatedImages.filter((image) => image !== baseImage).slice(0, 7),
    ];
  }, [fallbackImage, index, product.categorySlug, product.image]);
  const visibleImageIndex =
    hoveringImage && hoverImages.length > 1
      ? hoverImageIndex % hoverImages.length
      : 0;

  useEffect(() => {
    if (!hoveringImage || hoverImages.length <= 1) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setHoverImageIndex((currentIndex) => (currentIndex + 1) % hoverImages.length);
    }, 1400);

    return () => window.clearInterval(intervalId);
  }, [hoverImages.length, hoveringImage]);

  if (variant === "myntra") {
    return (
      <article className="group min-w-0 self-start overflow-visible bg-white transition hover:shadow-[0_4px_16px_rgba(0,0,0,0.12)]">
        <div
          className="relative aspect-[4/5] overflow-hidden bg-white"
          onMouseEnter={() => {
            setHoveringImage(true);
            setHoverImageIndex(1);
          }}
          onMouseLeave={() => {
            setHoveringImage(false);
            setHoverImageIndex(0);
          }}
        >
          <Link
            href={`/products/${product.categorySlug}/${product.slug}`}
            className="block h-full cursor-pointer"
          >
            <div
              className="flex h-full transition-transform duration-1000 ease-in-out"
              style={{ transform: `translateX(-${visibleImageIndex * 100}%)` }}
            >
              {hoverImages.map((image, imageIndex) => (
                <div
                  key={`${image}-${imageIndex}`}
                  className="relative h-full min-w-full overflow-hidden"
                >
                  <Image
                    src={image}
                    alt={imageIndex === visibleImageIndex ? product.imageAlt : ""}
                    aria-hidden={imageIndex !== visibleImageIndex}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1280px) 20vw, 20vw"
                    onError={() => setImageSrc(fallbackImage)}
                    className="scale-[1.03] object-cover object-center"
                  />
                </div>
              ))}
            </div>
            <div className="absolute bottom-2 left-2 rounded-sm bg-white/95 px-2 py-1 text-[11px] font-black text-[#282c3f] shadow-sm">
              {rating} <span className="text-[#14958f]">★</span> | {ratingCount}
            </div>
          </Link>

        </div>

        <div className="relative h-[108px] overflow-visible bg-white px-3 pb-2 pt-2">
          <Link
            href={`/products/${product.categorySlug}/${product.slug}`}
            className="block cursor-pointer transition-opacity duration-150 group-hover:opacity-0 group-focus-within:opacity-0"
          >
            <h3 className="truncate text-sm font-semibold leading-5 text-[#535766]">
              {product.shortName || product.name}
            </h3>
            <p className="mt-1 truncate text-sm font-black leading-5 text-[#282c3f]">
              Rs. {price}{" "}
              <span className="text-xs font-normal text-[#7e818c] line-through">
                Rs. {mrp}
              </span>{" "}
              <span className="text-xs font-normal text-[#ff905a]">
                ({discount}% OFF)
              </span>
            </p>
          </Link>

          <div className="pointer-events-none absolute inset-x-3 top-1.5 bg-white opacity-0 transition-opacity duration-150 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100">
            <div className="mb-1.5 flex justify-center gap-1">
              {Array.from({ length: 8 }).map((_, dotIndex) => (
                <span
                  key={dotIndex}
                  className={`size-1 rounded-full ${
                    dotIndex === visibleImageIndex % 8 ? "bg-[#D4AF36]" : "bg-[#d4d5d9]"
                  }`}
                />
              ))}
            </div>
          <WishlistLoginButton
  label
  product={product}
  className="h-8 min-h-8 rounded-[3px] border border-[#d4d5d9] px-2 py-0 text-[11px] font-semibold"
/>
          <p className="mt-0.5 truncate text-[11px] leading-2 text-[#535766]">
              Sizes: {size}
            </p>
        <p className="truncate text-[13px] font-bold leading-4 text-[#282c3f]">
              Rs. {price}{" "}
              <span className="text-xs font-normal text-[#7e818c] line-through">
                Rs. {mrp}
              </span>{" "}
              <span className="text-xs font-normal text-[#ff905a]">
                ({discount}% OFF)
              </span>
            </p>
         {/* <p className="truncate text-[10px] font-bold leading-4 text-[#D4AF36]">
              Only Few Left!
            </p> */}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group overflow-visible bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/10">
      <Link href={`/products/${product.categorySlug}/${product.slug}`}>
       <div className="relative aspect-[4/3] overflow-visible bg-white">
          <Image
            src={imageSrc}
            alt=""
            aria-hidden="true"
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            onError={() => setImageSrc(fallbackImage)}
            className="object-cover object-center opacity-55 blur-xl scale-110"
          />
          <Image
            src={imageSrc}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            onError={() => setImageSrc(fallbackImage)}
          className="object-cover object-center transition duration-700"
          />

          <button
            type="button"
            aria-label="Save product"
            className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white text-lg text-transparent shadow-sm"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="absolute size-6 text-[#282c3f]"
            >
              <path
                d="M12 20.25S4.75 16.2 3.05 10.9C1.9 7.35 4.2 4.5 7.45 4.5c1.85 0 3.35 1 4.55 2.45C13.2 5.5 14.7 4.5 16.55 4.5c3.25 0 5.55 2.85 4.4 6.4C19.25 16.2 12 20.25 12 20.25Z"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </svg>
            ♡
          </button>

          <div className="absolute left-4 top-4 rounded-full bg-black px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em] text-white">
            Export
          </div>
        </div>
      </Link>

      <div className="p-5">
        <Link href={`/products/${product.categorySlug}/${product.slug}`}>
          <p className="text-[10px] font-black uppercase tracking-[0.22em] text-black/40">
            {product.type}
          </p>

          <h3 className="mt-2 text-3xl uppercase leading-none text-black">
            {product.name}
          </h3>

          <p className="mt-3 text-sm leading-6 text-black/55">
            {product.summary}
          </p>
        </Link>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-[#f4efe7] p-4">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-black/35">
              MOQ
            </p>
            <p className="mt-1 text-xs font-black text-black">
              {product.minOrder}
            </p>
          </div>

          <div className="rounded-2xl bg-[#f4efe7] p-4">
            <p className="text-[10px] font-black uppercase tracking-[0.18em] text-black/35">
              Lead Time
            </p>
            <p className="mt-1 text-xs font-black text-black">
              {product.leadTime}
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <Link
            href={`/products/${product.categorySlug}/${product.slug}`}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-black/15 px-4 py-3 text-[11px] font-black uppercase tracking-[0.08em] text-black transition hover:bg-black hover:text-white"
          >
            Details
          </Link>

          <AddToEnquiryButton product={product} fullWidth />
        </div>
      </div>
    </article>
  );
}
