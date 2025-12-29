export interface Artwork {
  id?: number;
  title: string;
  artist: string;
  year?: number;
  category?: string;
  tags: string[];
  description?: string;
  images: string[];
}
