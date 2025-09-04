"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

interface CategoryTabsProps {
  categories: { id: number; name: string; slug: string }[];
}

export function CategoryTabs({ categories }: CategoryTabsProps) {
  const search = useSearchParams();
  const categorySlug = search.get("category");

  return (
    <div className="relative mb-8 overflow-x-auto scrollbar-hide max-w-min">
      {/* Tab Row */}
      <div className="flex gap-8 md:gap-16 whitespace-nowrap">
        <Link
          href="/products"
          className={`text-base md:text-lg font-light tracking-wide transition-colors pb-1 md:pb-2 border-b-2
            ${
              !categorySlug
                ? "text-black border-black"
                : "text-[#4C4C4C] border-transparent hover:text-black"
            }
          `}
          style={{ minWidth: "max-content" }}
        >
          All
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/products?category=${cat.slug}`}
            className={`text-base md:text-lg font-light tracking-wide transition-colors pb-1 md:pb-2 border-b-2
              ${
                categorySlug === cat.slug
                  ? "text-black border-black"
                  : "text-[#4C4C4C] border-transparent hover:text-black"
              }
            `}
            style={{ minWidth: "max-content" }}
          >
            {cat.name.toUpperCase()}
          </Link>
        ))}
      </div>
      {/* Gray underline track, placed behind the tab underlines */}
      <div
        className="hidden absolute md:block left-0 right-0 bottom-0 h-[1px] bg-[#1a1a1a24] -z-10"
        aria-hidden="true"
      />
    </div>
  );
}
