export type PropertyType = "Coastal" | "Modern" | "Estate" | "Penthouse";

export type Property = {
  slug: string;
  name: string;
  address: string;
  neighborhood: string;
  city: string;
  state: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  lot: string;
  yearBuilt: number;
  propertyType: PropertyType;
  image: string;
  alt: string;
  gallery: string[];
  features: string[];
  description: string;
};

export type Neighborhood = {
  slug: string;
  name: string;
  region: string;
  image: string;
  alt: string;
  detail: string;
};

export type Testimonial = { id: string; quote: string; name: string; home: string };