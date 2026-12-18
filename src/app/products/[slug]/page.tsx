import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getProducts } from "@/lib/api-client";
import { SITE_URL } from "@/lib/site";
import { ProductDetailsClient } from "@/components/products/ProductDetailsClient";
import { ProductDetailSkeleton } from "@/components/ui/SkeletonLoaders";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

// Cache Components requires at least one param. If the API is unreachable at
// build time, fall back to a placeholder; real slugs still render on request.
const PLACEHOLDER_SLUG = "__placeholder__";

export async function generateStaticParams() {
  const products = await getProducts({ limit: 50 });
  if (products.length === 0) {
    return [{ slug: PLACEHOLDER_SLUG }];
  }
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug === PLACEHOLDER_SLUG) {
    return { title: "Pair Not Found" };
  }

  let product;
  try {
    product = await getProductBySlug(slug);
  } catch {
    // The page body surfaces the error; keep metadata generic.
    return { title: "DÁMS Footwear" };
  }

  if (!product) {
    return {
      title: "Pair Not Found",
    };
  }

  return {
    title: `${product.name} — ${product.subtitle}`,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | DÁMS Footwear Nigeria`,
      description: product.description,
      type: "website",
      images: product.images.map((img) => ({
        url: img.url,
        alt: img.alt,
      })),
    },
  };
}

async function ProductDetailsContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  if (slug === PLACEHOLDER_SLUG) {
    notFound();
  }
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const totalStock = product.sizes.reduce((acc, s) => acc + s.stock, 0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((img) => img.url),
    sku: product.id,
    brand: {
      "@type": "Brand",
      name: "DÁMS Footwear",
    },
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/products/${product.slug}`,
      priceCurrency: "NGN",
      price: product.price,
      availability:
        totalStock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductDetailsClient product={product} />
    </>
  );
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <ProductDetailsContent paramsPromise={params} />
    </Suspense>
  );
}
