// ─── Common API Response ────────────────────────────────────
export interface ApiPagination {
  page: number;
  limit: number;
  totalPages: number;
  previousPage: boolean;
  nextPage: boolean;
  totalItems: number;
  currentPageItems: number;
}

export interface ApiResponse<T> {
  statusCode: number;
  data: ApiPagination & { data: T[] };
  message: string;
  success: boolean;
}

// ─── Products ───────────────────────────────────────────────
export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

// ─── Random Users ───────────────────────────────────────────
export interface RandomUser {
  id: number;
  gender: string;
  name: { title: string; first: string; last: string };
  location: {
    street: { number: number; name: string };
    city: string;
    state: string;
    country: string;
    postcode: number | string;
    coordinates: { latitude: string; longitude: string };
    timezone: { offset: string; description: string };
  };
  email: string;
  login: { uuid: string; username: string };
  dob: { date: string; age: number };
  registered: { date: string; age: number };
  phone: string;
  cell: string;
  picture: { large: string; medium: string; thumbnail: string };
  nat: string;
}

// ─── Jokes ──────────────────────────────────────────────────
export interface Joke {
  id: number;
  categories: string[];
  content: string;
}

// ─── Books ──────────────────────────────────────────────────
export interface Book {
  id: number;
  kind: string;
  etag: string;
  selfLink: string;
  volumeInfo: {
    title: string;
    subtitle?: string;
    authors?: string[];
    publisher?: string;
    publishedDate?: string;
    description?: string;
    pageCount?: number;
    printType?: string;
    categories?: string[];
    averageRating?: number;
    ratingsCount?: number;
    maturityRating?: string;
    imageLinks?: {
      smallThumbnail?: string;
      thumbnail?: string;
    };
    previewLink?: string;
    infoLink?: string;
  };
  saleInfo?: {
    saleability?: string;
    isEbook?: boolean;
    listPrice?: { amount: number; currencyCode: string };
    retailPrice?: { amount: number; currencyCode: string };
    buyLink?: string;
  };
}

// ─── Stocks ─────────────────────────────────────────────────
export interface Stock {
  Name: string;
  Symbol: string;
  ListingDate: string;
  ISIN: string;
  MarketCap: string;
  CurrentPrice: string;
  HighLow: string;
  StockPE: string;
  BookValue: string;
  DividendYield: string;
  ROCE: string;
  ROE: string;
  FaceValue: string;
}

// ─── Auth ───────────────────────────────────────────────────
export interface AuthUser {
  _id: string;
  avatar?: { url: string; localPath: string };
  username: string;
  email: string;
  role: string;
  loginType: string;
  isEmailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  role: string;
  username: string;
}

export interface LoginPayload {
  username: string;
  password: string;
}
