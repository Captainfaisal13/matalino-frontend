import { Product } from "@/types/strapi";
import { STRAPI_API_URL } from "@/utils/utils";
import Image from "next/image";
import Link from "next/link";

export function ProductCard({
  product,
  rounded = true,
}: {
  product: Product;
  rounded?: boolean;
}) {
  console.log({ product });

  const imgUrl = product.images[0]?.url;

  return (
    <Link href={`/products/${product.slug}`} className="flex flex-col">
      {imgUrl && (
        <Image
          // if imgUrl is cloudinary URL, use it directly else prepend STRAPI_API_URL
          src={
            imgUrl.startsWith("http") ? imgUrl : `${STRAPI_API_URL}${imgUrl}`
          }
          alt={product.name}
          width={300}
          height={300}
          className={`w-full aspect-[2/3] object-cover object-top ${
            rounded && "rounded"
          }`}
        />
      )}
      <h3 className="text-sm md:text-base mt-4 font-light leading-[1.5] text-[#353535]">
        {product.name}
      </h3>
      <div className="flex items-center gap-1 md:gap-3 mt-1 flex-wrap">
        {product.salePrice ? (
          <>
            <span className="text-sm sm:text-base md:text-lg font-medium text-gray-600">
              {`₹. ${product.salePrice}.00`}
            </span>
            <span className="text-sm sm:text-base md:text-lg font-medium line-through text-gray-500">
              {`₹. ${product.price}.00`}
            </span>
          </>
        ) : (
          <span className="text-lg font-semibold">₹{product.price}</span>
        )}
      </div>
      {/* <div
        // href={`https://wa.me/919876543210?text=Hi, I want to order ${product.name}`}
        // target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-block bg-green-500 text-white px-3 py-1 rounded text-center"
      >
        Order via WhatsApp
      </div> */}
    </Link>
  );
}
