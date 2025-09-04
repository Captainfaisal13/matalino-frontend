export interface ImageFormat {
  url: string;
  width: number;
  height: number;
}

export interface ImageData {
  id: number;
  url: string;
  formats?: {
    thumbnail?: ImageFormat;
    medium?: ImageFormat;
    large?: ImageFormat;
  };
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  salePrice?: number;
  featured?: boolean;
  images: ImageData[];
  description: { children: { text: string }[] }[];
  category: Category;
}

export interface Banner {
  id: number;
  title: string;
  link: string;
  desktopImage: ImageData;
  mobileImage: ImageData;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}
