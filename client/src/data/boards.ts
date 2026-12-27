import data from "./products.json";

export interface Board {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  specifications: Record<string, string>;
}

// The JSON import infers a different shape per entry, so widen it once here.
export const boards = data as unknown as Board[];

/** `sm` is for cards and thumbnails, the default size is for detail views. */
export const boardImage = (slug: string, size?: "sm") =>
  `/images/boards/${slug}${size ? `-${size}` : ""}.webp`;
