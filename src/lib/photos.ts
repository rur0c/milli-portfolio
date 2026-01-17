export type Category = "all" | "bts" | "nightlife" | "fashion" | "campaigns";

export interface Photo {
  src: string;
  category: Exclude<Category, "all">;
  alt: string;
  featured?: boolean;
}

export const categories: { value: Category; label: string }[] = [
  { value: "all", label: "All" },
  { value: "bts", label: "Film & BTS" },
  { value: "nightlife", label: "Nightlife & Events" },
  { value: "fashion", label: "Fashion" },
  { value: "campaigns", label: "Campaigns" },
];

export const photos: Photo[] = [
  // BTS & Film
  { src: "/photos/IMG_0052.jpg", category: "bts", alt: "Behind the scenes" },
  { src: "/photos/IMG_0134.jpg", category: "bts", alt: "Film production" },
  { src: "/photos/IMG_0400.jpg", category: "bts", alt: "On set" },
  { src: "/photos/IMG_0407.jpg", category: "bts", alt: "Behind the scenes" },
  { src: "/photos/IMG_0411.JPG", category: "bts", alt: "Production moment" },
  { src: "/photos/IMG_0420.JPG", category: "bts", alt: "Crew at work" },
  { src: "/photos/IMG_0423.JPG", category: "bts", alt: "Behind the lens" },
  { src: "/photos/IMG_0486.jpg", category: "bts", alt: "Set life" },
  { src: "/photos/IMG_0501.JPG", category: "bts", alt: "Production" },
  { src: "/photos/IMG_0512.jpg", category: "bts", alt: "Behind the scenes" },
  { src: "/photos/IMG_0516.jpg", category: "bts", alt: "On set moment" },
  { src: "/photos/IMG_0520.JPG", category: "bts", alt: "Film crew" },
  { src: "/photos/IMG_9051.jpg", category: "bts", alt: "Production shot", featured: true },
  { src: "/photos/IMG_9052.JPG", category: "bts", alt: "Behind the scenes" },
  { src: "/photos/IMG_9066.jpg", category: "bts", alt: "Set moment" },
  { src: "/photos/IMG_8209.jpg", category: "bts", alt: "Film production" },
  { src: "/photos/IMG_8244.jpg", category: "bts", alt: "Behind the lens" },
  { src: "/photos/IMG_8277.jpg", category: "bts", alt: "Production shot" },

  // Nightlife & Events
  { src: "/photos/IMG_0599.jpg", category: "nightlife", alt: "Event photography", featured: true },
  { src: "/photos/IMG_0604.jpg", category: "nightlife", alt: "Night event" },
  { src: "/photos/IMG_0605.jpg", category: "nightlife", alt: "Club moment" },
  { src: "/photos/IMG_0606.jpg", category: "nightlife", alt: "Event atmosphere" },
  { src: "/photos/IMG_0612.jpg", category: "nightlife", alt: "Nightlife" },
  { src: "/photos/IMG_0614.jpg", category: "nightlife", alt: "Party moment" },
  { src: "/photos/IMG_0666.jpg", category: "nightlife", alt: "Event shot" },
  { src: "/photos/IMG_0667.jpg", category: "nightlife", alt: "Night out" },
  { src: "/photos/IMG_0673.jpg", category: "nightlife", alt: "Club photography", featured: true },
  { src: "/photos/IMG_0687.jpg", category: "nightlife", alt: "Event capture" },
  { src: "/photos/IMG_0696.jpg", category: "nightlife", alt: "Nightlife moment" },
  { src: "/photos/IMG_0710.jpg", category: "nightlife", alt: "Party shot" },
  { src: "/photos/IMG_8577.jpg", category: "nightlife", alt: "Event photography" },
  { src: "/photos/IMG_8627.jpg", category: "nightlife", alt: "Night event" },
  { src: "/photos/IMG_8654.jpg", category: "nightlife", alt: "Club atmosphere" },
  { src: "/photos/IMG_8693.jpg", category: "nightlife", alt: "Party moment" },
  { src: "/photos/IMG_8704.jpg", category: "campaigns", alt: "Gymnastics shoot" },
  { src: "/photos/IMG_8706.jpg", category: "campaigns", alt: "Gymnastics performance" },
  { src: "/photos/IMG_8730.jpg", category: "nightlife", alt: "Event capture" },
  { src: "/photos/IMG_2265.jpg", category: "campaigns", alt: "Gymnastics shoot", featured: true },
  { src: "/photos/IMG_2279.jpg", category: "campaigns", alt: "Gymnastics beam" },
  { src: "/photos/IMG_2327.jpg", category: "campaigns", alt: "Gymnastics performance", featured: true },
  { src: "/photos/IMG_3673.jpg", category: "campaigns", alt: "Gymnastics moment" },
  { src: "/photos/IMG_3701.jpg", category: "campaigns", alt: "Gymnastics training" },
  { src: "/photos/IMG_3706.jpg", category: "campaigns", alt: "Gymnastics capture" },
  { src: "/photos/IMG_4383.jpg", category: "nightlife", alt: "Event capture" },

  // Fashion
  { src: "/photos/IMG_0761.JPG", category: "fashion", alt: "Fashion shoot" },
  { src: "/photos/IMG_0764.jpg", category: "fashion", alt: "Style moment" },
  { src: "/photos/IMG_0766.jpg", category: "fashion", alt: "Fashion photography", featured: true },
  { src: "/photos/IMG_0785.jpg", category: "fashion", alt: "Editorial shot" },
  { src: "/photos/IMG_0796.JPG", category: "fashion", alt: "Fashion portrait" },
  { src: "/photos/IMG_0799.JPG", category: "fashion", alt: "Style capture" },
  { src: "/photos/IMG_0800.jpg", category: "fashion", alt: "Fashion moment" },
  { src: "/photos/IMG_0804.jpg", category: "fashion", alt: "Editorial" },
  { src: "/photos/IMG_0808.JPG", category: "fashion", alt: "Fashion shoot" },
  { src: "/photos/IMG_0814.JPG", category: "fashion", alt: "Style shot" },
  { src: "/photos/IMG_0815.jpg", category: "fashion", alt: "Fashion capture" },
  { src: "/photos/IMG_0822.jpg", category: "fashion", alt: "Editorial moment" },
  { src: "/photos/IMG_8983.jpg", category: "fashion", alt: "Fashion photography" },
  { src: "/photos/IMG_9002.jpg", category: "fashion", alt: "Style portrait", featured: true },
  { src: "/photos/IMG_9017.jpg", category: "fashion", alt: "Fashion shot" },
  { src: "/photos/IMG_9018.jpg", category: "fashion", alt: "Editorial capture" },
  { src: "/photos/IMG_9020.jpg", category: "fashion", alt: "Style moment" },
  { src: "/photos/IMG_9026.jpg", category: "fashion", alt: "Fashion portrait" },
  { src: "/photos/IMG_9030.jpg", category: "fashion", alt: "Editorial shot" },
  { src: "/photos/IMG_9047.JPG", category: "fashion", alt: "Fashion photography" },
  { src: "/photos/IMG_9226.jpg", category: "fashion", alt: "Style capture" },
  { src: "/photos/IMG_9230.jpg", category: "fashion", alt: "Fashion moment" },
  { src: "/photos/IMG_9256.jpg", category: "fashion", alt: "Editorial" },
  { src: "/photos/IMG_9257.jpg", category: "fashion", alt: "Fashion shoot" },
  { src: "/photos/IMG_9258.jpg", category: "fashion", alt: "Style photography" },

  // Campaigns
  { src: "/photos/IMG_6493.jpg", category: "campaigns", alt: "Campaign shoot" },
  { src: "/photos/IMG_6499.jpg", category: "campaigns", alt: "Marketing photography" },
  { src: "/photos/IMG_6500.jpg", category: "campaigns", alt: "Campaign moment" },
  { src: "/photos/IMG_6630.jpg", category: "campaigns", alt: "Brand shoot" },
  { src: "/photos/IMG_6637.jpg", category: "campaigns", alt: "Campaign capture" },
  { src: "/photos/IMG_9497.jpg", category: "campaigns", alt: "Marketing shot" },
  { src: "/photos/IMG_9498.jpg", category: "campaigns", alt: "Campaign photography" },
  { src: "/photos/IMG_9499.jpg", category: "campaigns", alt: "Brand moment" },
  { src: "/photos/IMG_9501.jpg", category: "campaigns", alt: "Campaign shot" },
  { src: "/photos/IMG_9505.jpg", category: "campaigns", alt: "Marketing capture" },
  { src: "/photos/IMG_9520.jpg", category: "campaigns", alt: "Campaign work" },
  { src: "/photos/IMG_9526.jpg", category: "campaigns", alt: "Brand photography" },
  { src: "/photos/IMG_9528.jpg", category: "campaigns", alt: "Campaign moment" },
  { src: "/photos/IMG_9531.jpg", category: "campaigns", alt: "Marketing shoot" },
  { src: "/photos/IMG_9628.jpg", category: "campaigns", alt: "Campaign capture" },
  { src: "/photos/IMG_9630.jpg", category: "campaigns", alt: "Brand shot" },
  { src: "/photos/IMG_9631.jpg", category: "campaigns", alt: "Campaign photography" },
  { src: "/photos/IMG_9632.jpg", category: "campaigns", alt: "Marketing moment" },
  { src: "/photos/IMG_9633.jpg", category: "campaigns", alt: "Campaign work" },
  { src: "/photos/IMG_9634.jpg", category: "campaigns", alt: "Brand capture" },
  { src: "/photos/IMG_9636.jpg", category: "campaigns", alt: "Campaign shot" },
  { src: "/photos/IMG_9637.jpg", category: "campaigns", alt: "Marketing photography" },
  { src: "/photos/IMG_9670.jpg", category: "campaigns", alt: "Campaign moment" },
  { src: "/photos/IMG_9686.jpg", category: "campaigns", alt: "Brand shoot" },
  { src: "/photos/IMG_9864.jpg", category: "campaigns", alt: "Campaign capture" },
  { src: "/photos/IMG_9883.jpg", category: "campaigns", alt: "Marketing work" },

  // UUID named files - mixed categories
  { src: "/photos/38effafa-0ae3-4e01-8e92-a3201e285e72.jpg", category: "fashion", alt: "Fashion shot" },
  { src: "/photos/58013c48-3381-43c5-98f7-b333c1130fc8.jpg", category: "nightlife", alt: "Event moment" },
  { src: "/photos/754e6a59-0014-400c-a06a-2a2895a27055.jpg", category: "bts", alt: "Behind the scenes" },
  { src: "/photos/8cb2f9b5-653e-40a7-844d-94d47d845097.jpg.JPG", category: "campaigns", alt: "Campaign shot" },
  { src: "/photos/b60b6e9e-efb6-4724-bf12-176f2d226121.jpg", category: "fashion", alt: "Fashion moment" },
  { src: "/photos/bca79461-7353-4c7b-aadf-68c3f80a36d7.jpg", category: "bts", alt: "Production shot" },
];

export function getPhotosByCategory(category: Category): Photo[] {
  if (category === "all") {
    return photos;
  }
  return photos.filter((photo) => photo.category === category);
}

export function getCategoryCount(category: Category): number {
  if (category === "all") {
    return photos.length;
  }
  return photos.filter((photo) => photo.category === category).length;
}

export function getFeaturedPhotos(): Photo[] {
  return photos.filter((photo) => photo.featured);
}

export function getCategoryLabel(category: Exclude<Category, "all">): string {
  const cat = categories.find((c) => c.value === category);
  return cat?.label || category;
}
