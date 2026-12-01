import coastalImage from "@/assets/property-coastal.jpg";
import hillsideImage from "@/assets/property-hillside.jpg";
import estateImage from "@/assets/property-estate.jpg";
import heroImage from "@/assets/eloria-hero.jpg";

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
  propertyType: "Coastal" | "Modern" | "Estate" | "Penthouse";
  image: string;
  alt: string;
  gallery: string[];
  features: string[];
  description: string;
};

export const PROPERTY_MIN_PRICE = 850_000;
export const PROPERTY_MAX_PRICE = 12_000_000;

export const properties: Property[] = [
  {
    slug: "seabright-house",
    name: "Seabright House",
    address: "248 Seabright Lane",
    neighborhood: "Malibu",
    city: "Malibu",
    state: "CA",
    price: 12_000_000,
    bedrooms: 5,
    bathrooms: 6,
    sqft: 5810,
    lot: "1.2 acres",
    yearBuilt: 2024,
    propertyType: "Coastal",
    image: coastalImage,
    alt: "Limestone coastal home beside an infinity pool overlooking the Pacific",
    gallery: [coastalImage, heroImage, hillsideImage],
    features: ["Pool", "Waterfront", "Ocean view", "Guest house"],
    description:
      "Set above a quiet stretch of coastline, Seabright House lets the horizon become part of the home. Limestone, oak, and broad panes of glass bring a measured warmth to its generous, light-filled rooms.",
  },
  {
    slug: "olive-grove-estate",
    name: "Olive Grove Estate",
    address: "14 Olive Grove Road",
    neighborhood: "Brentwood",
    city: "Los Angeles",
    state: "CA",
    price: 4_850_000,
    bedrooms: 4,
    bathrooms: 5,
    sqft: 4220,
    lot: "0.6 acres",
    yearBuilt: 2022,
    propertyType: "Modern",
    image: hillsideImage,
    alt: "Contemporary stone villa framed by olive trees and native grasses",
    gallery: [hillsideImage, estateImage, heroImage],
    features: ["Pool", "Garden", "Guest suite", "Outdoor kitchen"],
    description:
      "A quiet composition of stone, glass, and planted courtyards, this Brentwood residence is designed for unhurried days. The living spaces open naturally to a sun-warmed terrace and a garden of mature olive trees.",
  },
  {
    slug: "alder-ridge-retreat",
    name: "Alder Ridge Retreat",
    address: "772 Pinecrest Drive",
    neighborhood: "Carmel Highlands",
    city: "Carmel",
    state: "CA",
    price: 3_200_000,
    bedrooms: 4,
    bathrooms: 4,
    sqft: 3650,
    lot: "0.55 acres",
    yearBuilt: 2021,
    propertyType: "Estate",
    image: estateImage,
    alt: "Timber and stone retreat surrounded by mature trees",
    gallery: [estateImage, heroImage, coastalImage],
    features: ["Fireplace", "Forest view", "Private garden", "Wine cellar"],
    description:
      "Tucked into a canopy of coastal trees, Alder Ridge is an expressive balance of dark timber and hand-set stone. A central hearth anchors the home, while tall windows keep the forest close through every season.",
  },
  {
    slug: "palm-ridge-residence",
    name: "Palm Ridge Residence",
    address: "90 Palm Ridge Drive",
    neighborhood: "Beverly Hills",
    city: "Beverly Hills",
    state: "CA",
    price: 8_750_000,
    bedrooms: 6,
    bathrooms: 7,
    sqft: 6220,
    lot: "0.9 acres",
    yearBuilt: 2023,
    propertyType: "Modern",
    image: hillsideImage,
    alt: "Modern hillside residence with a broad terrace and pool",
    gallery: [hillsideImage, coastalImage, heroImage],
    features: ["Pool", "City view", "Screening room", "Wellness suite"],
    description:
      "A hillside address with a distinctly private outlook, Palm Ridge pairs quiet interiors with open-air rooms made for the long California afternoon. Every detail is calm, tactile, and purposefully restrained.",
  },
  {
    slug: "moonrise-court",
    name: "Moonrise Court",
    address: "601 Moonrise Court",
    neighborhood: "Pacific Palisades",
    city: "Los Angeles",
    state: "CA",
    price: 6_400_000,
    bedrooms: 5,
    bathrooms: 6,
    sqft: 4800,
    lot: "0.75 acres",
    yearBuilt: 2020,
    propertyType: "Coastal",
    image: coastalImage,
    alt: "Elegant coastal home with glass walls and an infinity pool",
    gallery: [coastalImage, estateImage, heroImage],
    features: ["Pool", "Ocean view", "Terrace", "Library"],
    description:
      "Moonrise Court sits between the Pacific and the quiet streets of the Palisades. Its long sightlines, natural finishes, and planted outdoor rooms give the home a relaxed sense of permanence.",
  },
  {
    slug: "aspen-wood-house",
    name: "Aspen Wood House",
    address: "31 Alder Lane",
    neighborhood: "Aspen",
    city: "Aspen",
    state: "CO",
    price: 5_250_000,
    bedrooms: 4,
    bathrooms: 4,
    sqft: 3900,
    lot: "2.1 acres",
    yearBuilt: 2019,
    propertyType: "Estate",
    image: estateImage,
    alt: "Mountain estate in timber and stone beneath a soft overcast sky",
    gallery: [estateImage, heroImage, hillsideImage],
    features: ["Fireplace", "Mountain view", "Hot tub", "Mudroom"],
    description:
      "A mountain home shaped around its setting, Aspen Wood House brings timber, stone, and broad windows together in an inviting retreat. The surrounding acreage offers privacy through every season.",
  },
  {
    slug: "ocean-vista",
    name: "Ocean Vista",
    address: "18 Ocean Vista Way",
    neighborhood: "Laguna Beach",
    city: "Laguna Beach",
    state: "CA",
    price: 9_800_000,
    bedrooms: 5,
    bathrooms: 6,
    sqft: 5100,
    lot: "0.8 acres",
    yearBuilt: 2024,
    propertyType: "Coastal",
    image: coastalImage,
    alt: "Stone coastal residence and infinity pool above the ocean at sunset",
    gallery: [coastalImage, hillsideImage, heroImage],
    features: ["Pool", "Waterfront", "Private access", "Guest suite"],
    description:
      "Ocean Vista is defined by a close relationship to the water. Wide terraces, mineral-toned stone, and unbroken sea views make each room feel connected to the changing light outside.",
  },
  {
    slug: "orchard-hill-house",
    name: "Orchard Hill House",
    address: "4 Orchard Hill Road",
    neighborhood: "Napa Valley",
    city: "Napa",
    state: "CA",
    price: 2_450_000,
    bedrooms: 4,
    bathrooms: 3,
    sqft: 2980,
    lot: "1.1 acres",
    yearBuilt: 2018,
    propertyType: "Estate",
    image: hillsideImage,
    alt: "Warm contemporary home nestled among trees and native planting",
    gallery: [hillsideImage, estateImage, coastalImage],
    features: ["Garden", "Vineyard view", "Outdoor dining", "Fireplace"],
    description:
      "Set among old orchards and open land, this single-level home is an easy study in indoor-outdoor living. Its generous kitchen and sheltered garden make room for gatherings large and small.",
  },
  {
    slug: "canyon-view-penthouse",
    name: "Canyon View Penthouse",
    address: "104 Canyon View Avenue",
    neighborhood: "Hollywood Hills",
    city: "Los Angeles",
    state: "CA",
    price: 850_000,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1680,
    lot: "Private terrace",
    yearBuilt: 2021,
    propertyType: "Penthouse",
    image: heroImage,
    alt: "Floor-to-ceiling windows reveal a warm contemporary home at dusk",
    gallery: [heroImage, hillsideImage, coastalImage],
    features: ["City view", "Terrace", "Concierge", "Secure parking"],
    description:
      "A considered retreat above the city, Canyon View brings the quiet of a private residence to a refined penthouse setting. A broad terrace and warm material palette make the most of its elevated outlook.",
  },
];

export const neighborhoodNames = [
  "Malibu",
  "Beverly Hills",
  "Pacific Palisades",
  "Napa Valley",
  "Carmel Highlands",
  "Aspen",
];

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatCompactPrice(price: number) {
  if (price >= 1_000_000) {
    const millions = price / 1_000_000;
    return `$${Number.isInteger(millions) ? millions.toFixed(0) : millions.toFixed(2).replace(/0$/, "")}M`;
  }
  return `$${Math.round(price / 1_000)}K`;
}