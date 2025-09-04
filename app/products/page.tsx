import Layout from "@/components/Layout";
import { fetchAPI } from "../../utils/api";
import { Product, Category } from "@/types/strapi";
import { ProductCard } from "@/components/ProductCard";
import { CategoryTabs } from "@/components/CategoryTabs";

// ✅ Products Listing Page
export default async function ProductsPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  // Fetch categories
  const categories = await fetchAPI<{ data: Category[] }>("/categories");

  // If category filter is applied
  const categoryFilter = searchParams.category
    ? `&filters[category][slug][$eq]=${searchParams.category}`
    : "";

  // Fetch products
  const products = await fetchAPI<{ data: Product[] }>(
    `/products?populate=*${categoryFilter}`
  );

  return (
    <Layout>
      <section className="min-h-screen max-w-[1600px] mx-auto px-6 md:px-10 pb-8">
        <h2 className="text-2xl md:text-4xl mt-8 mb-8 md:mb-12 md:mt-12">
          All Products
        </h2>

        {/* Categories Filter */}
        <CategoryTabs
          categories={
            categories?.data?.map((c) => ({
              id: c.id,
              name: c.name,
              slug: c.slug,
            })) ?? []
          }
        />

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-3 gap-y-8">
          {products?.data?.length ? (
            products.data.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p>No products found.</p>
          )}
        </div>
      </section>
    </Layout>
  );
}
