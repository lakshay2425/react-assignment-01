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


// ─── YouTube Videos ─────────────────────────────────────────
export interface YouTubeVideo {
  kind: string;
  items: {
    kind: string;
    id: string;
    snippet: {
      publishedAt: string;
      channelId: string;
      title: string;
      description: string;
      thumbnails: {
        default: { url: string; width: number; height: number };
        medium: { url: string; width: number; height: number };
        high: { url: string; width: number; height: number };
        standard?: { url: string; width: number; height: number };
        maxres?: { url: string; width: number; height: number };
      };
      channelTitle: string;
      tags?: string[];
      categoryId: string;
    };
    contentDetails: {
      duration: string;
      dimension: string;
      definition: string;
    };
    statistics: {
      viewCount: string;
      likeCount: string;
      favoriteCount: string;
      commentCount: string;
    };
  };
}

// ─── Quotes ─────────────────────────────────────────────────
export interface Quote {
  id: number;
  author: string;
  content: string;
  tags: string[];
  authorSlug: string;
  length: number;
}

// ─── Cats ───────────────────────────────────────────────────
export interface Cat {
  id: number;
  name: string;
  origin: string;
  temperament: string;
  description: string;
  life_span: string;
  weight: { imperial: string; metric: string };
  image: string;
  wikipedia_url?: string;
  adaptability: number;
  affection_level: number;
  child_friendly: number;
  dog_friendly: number;
  energy_level: number;
  intelligence: number;
  grooming: number;
  health_issues: number;
  shedding_level: number;
  social_needs: number;
}

// ─── Meals ──────────────────────────────────────────────────
export interface Meal {
  id: number;
  idMeal: string;
  strMeal: string;
  strCategory: string;
  strArea: string;
  strInstructions: string;
  strMealThumb: string;
  strTags: string | null;
  strYoutube: string;
  strSource: string | null;
  [key: string]: string | number | null;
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
