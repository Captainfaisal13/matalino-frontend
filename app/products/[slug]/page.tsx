import Layout from "@/components/Layout";
import { fetchAPI } from "../../../utils/api";
import { Product } from "@/types/strapi";
import Image from "next/image";
import { STRAPI_API_URL } from "@/utils/utils";

interface ProductResponse {
  data: Product[];
}

export default async function ProductDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { slug } = await params;

  // Fetch product by slug
  const res = await fetchAPI<ProductResponse>(
    `/products?populate=*&filters[slug][$eq]=${slug}`
  );
  //   console.log({ res: res?.data?.[0].description[0].children[0].text });

  const product = res?.data?.[0];

  if (!product) {
    return (
      <Layout>
        <p className="text-center text-gray-600">Product not found.</p>
      </Layout>
    );
  }

  const { name, description, price, salePrice, images, category } = product;

  const imgUrl = images?.[0]?.url;

  return (
    <Layout>
      <section className="max-w-[1600px] mx-auto px-6 md:px-10 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Image */}
          {imgUrl && (
            <Image
              src={
                imgUrl.startsWith("http")
                  ? imgUrl
                  : `${STRAPI_API_URL}${imgUrl}`
              }
              alt={name}
              width={500}
              height={500}
              className="rounded w-full object-cover"
            />
          )}

          {/* Product Info */}
          <div>
            <h1 className="text-2xl md:text-3xl">{name}</h1>
            {category && (
              <p className="text-sm text-gray-500 mt-1">
                Category: {category.name}
              </p>
            )}

            {/* Price */}
            <div className="mt-4 flex items-center gap-3">
              {salePrice ? (
                <>
                  <span className="text-lg md:text-2xl font-semibold text-[#425652]">
                    {`₹. ${salePrice}.00`}
                  </span>
                  <span className="text-base text-[#4C4C4C] line-through">{`₹. ${price}.00`}</span>
                </>
              ) : (
                <span className="text-lg md:text-2xl font-semibold">{`₹. ${price}.00`}</span>
              )}
            </div>

            {/* Description */}
            {description && (
              <p className="mt-4 text-gray-700 leading-relaxed">
                {description[0]?.children[0]?.text}
              </p>
            )}

            {/* WhatsApp Order */}
            <a
              href={`https://wa.me/919769873457?text=Hi, I want to order: ${name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block bg-black text-white px-6 py-3 rounded shadow hover:bg-gray-900 transition w-full text-center tracking-widest text-sm"
            >
              BUY IT NOW
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
