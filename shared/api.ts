/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * Product model for the marketplace
 */
export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  price: number; // in selected currency (USD)
  image: string; // path under public/
  rating: number; // 0-5
  reviews: number; // count
  weight: string; // e.g. "2 kg"
  category: "Dry Food" | "Wet Food" | "Treats" | "Supplements";
  tags?: string[];
}
