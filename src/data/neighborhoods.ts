import coastalImage from "@/assets/property-coastal.jpg";
import hillsideImage from "@/assets/property-hillside.jpg";
import estateImage from "@/assets/property-estate.jpg";
import heroImage from "@/assets/eloria-hero.jpg";

export const neighborhoods = [
  { name: "Malibu", region: "Coastal California", image: coastalImage, alt: "Coastal residence with an infinity pool above the Pacific", detail: "Ocean air, open horizons, and a slower rhythm along the water." },
  { name: "Beverly Hills", region: "Los Angeles", image: hillsideImage, alt: "Sunlit modern villa on a quiet hillside", detail: "Leafy streets, considered architecture, and an easy connection to the city." },
  { name: "Pacific Palisades", region: "Los Angeles", image: heroImage, alt: "Warm contemporary home framed by trees at dusk", detail: "A close-knit village feel between the coast and the canyons." },
  { name: "Napa Valley", region: "Northern California", image: estateImage, alt: "Timber and stone estate tucked into a green landscape", detail: "Vineyard views, generous land, and a natural sense of arrival." },
  { name: "Carmel Highlands", region: "Monterey County", image: estateImage, alt: "A secluded home among coastal trees", detail: "Rugged coastline and wooded lanes make room for quiet." },
  { name: "Aspen", region: "Colorado", image: heroImage, alt: "Glass and stone home glowing in the mountain evening", detail: "Mountain air, wooded acreage, and homes for every season." },
] as const;