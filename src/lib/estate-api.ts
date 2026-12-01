import { supabase } from "@/lib/supabase";
import type { Neighborhood, Property, PropertyType, Testimonial } from "@/types/estate";

type PropertyRow = {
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
  year_built: number;
  property_type: PropertyType;
  image_url: string;
  image_alt: string;
  gallery: string[];
  features: string[];
  description: string;
};

const toProperty = (row: PropertyRow): Property => ({
  slug: row.slug,
  name: row.name,
  address: row.address,
  neighborhood: row.neighborhood,
  city: row.city,
  state: row.state,
  price: row.price,
  bedrooms: row.bedrooms,
  bathrooms: row.bathrooms,
  sqft: row.sqft,
  lot: row.lot,
  yearBuilt: row.year_built,
  propertyType: row.property_type,
  image: row.image_url,
  alt: row.image_alt,
  gallery: row.gallery,
  features: row.features,
  description: row.description,
});

export type PropertyFilters = { q?: string; type?: string; max?: number };

export async function getProperties(filters: PropertyFilters = {}): Promise<Property[]> {
  let query = supabase
    .from("properties")
    .select("*")
    .order("price", { ascending: false });

  if (filters.type) query = query.eq("property_type", filters.type);
  if (filters.max) query = query.lte("price", filters.max);
  if (filters.q) {
    const term = filters.q.replace(/[%,]/g, "");
    query = query.or(`name.ilike.%${term}%,city.ilike.%${term}%,neighborhood.ilike.%${term}%`);
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data as PropertyRow[]).map(toProperty);
}

export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw error;
  return data ? toProperty(data as PropertyRow) : null;
}

export async function getNeighborhoods(): Promise<Neighborhood[]> {
  const { data, error } = await supabase
    .from("neighborhoods")
    .select("slug, name, region, image_url, image_alt, detail")
    .order("sort_order");

  if (error) throw error;
  return data.map((n) => ({
    slug: n.slug,
    name: n.name,
    region: n.region,
    image: n.image_url,
    alt: n.image_alt,
    detail: n.detail,
  }));
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const { data, error } = await supabase
    .from("testimonials")
    .select("id, quote, name, home")
    .eq("published", true)
    .order("sort_order");

  if (error) throw error;
  return data;
}

export async function getCounts() {
  const [properties, neighborhoods] = await Promise.all([
    supabase.from("properties").select("*", { count: "exact", head: true }),
    supabase.from("neighborhoods").select("*", { count: "exact", head: true }),
  ]);
  return {
    propertyCount: properties.count ?? 0,
    neighborhoodCount: neighborhoods.count ?? 0,
  };
}