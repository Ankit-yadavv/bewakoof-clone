export interface Product {
  id: number;
  col_sm_4_href?: string;
  "col-sm-4-href"?: string;
  productImgTagSrc: string;
  plp?: string;
  brand_namez?: string;
  clr_shade_4: string;
  "wishlist-icon-animate-src"?: string;
  discountedPriceText: number;
  actualPriceText: number;
  discount_price_box?: number;
  status: boolean;
  size: string[];
  multi_image: string[];
  off?: number;
  rating?: string;
  category?: string;
  reviews?: number;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  link: string;
}

export interface NavItem {
  name: string;
  href: string;
  subItems?: NavItem[];
}

export interface DatabaseData {
  mensdata: Product[];
  womensdata: Product[];
}
