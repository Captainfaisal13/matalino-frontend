import Layout from "../components/Layout";
import { fetchAPI } from "../utils/api";
import { Banner, Product } from "../types/strapi";
import BannerSlider from "@/components/BannerSlider";
import { ProductCard } from "@/components/ProductCard";
import Link from "next/link";

export default async function Home() {
  const banners = await fetchAPI<{ data: Banner[] }>("/banners?populate=*");
  const featuredProducts = await fetchAPI<{ data: Product[] }>(
    "/products?populate=*&filters[featured][$eq]=true&pagination[limit]=6"
  );
  // console.log({ featuredProducts });

  return (
    <Layout>
      {/* Hero Banner */}
      <BannerSlider banners={banners?.data ?? []} />

      {/* Featured Products */}
      <section className="max-w-[1600px] mx-auto px-6 md:px-10 py-8">
        <h2 className="text-2xl md:text-4xl mt-8 mb-8 md:mb-12 md:mt-12">
          Featured Products
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-3 gap-y-8 md:gap-x-[2px]">
          {featuredProducts?.data?.length ? (
            featuredProducts.data.map((product) => (
              <ProductCard key={product.id} product={product} rounded={false} />
            ))
          ) : (
            <p>No products found.</p>
          )}
        </div>
      </section>

      <section className="flex justify-center my-8">
        <Link
          href="/products"
          className="mt-6 inline-block bg-black text-white px-6 py-3 rounded shadow hover:bg-gray-900 transition text-center tracking-widest text-sm"
        >
          View All Products
        </Link>
      </section>
    </Layout>
  );
}
