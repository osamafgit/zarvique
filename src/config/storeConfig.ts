import { ProductConfig, BenefitItem, IngredientItem, ReviewItem } from '../types';

export const STORE_CONFIG: ProductConfig = {
  name: "ZARVIQUE Hair Growth Oil",
  brand: "ZARVIQUE",
  tagline: "Strong Hair. Strong You.",
  location: "Khushab, Punjab, Pakistan",
  whatsappNumber: "03016775690",
  whatsappFormatted: "923016775690",
  deliveryCharge: 0, // Free Cash on Delivery across Pakistan
  freeDeliveryThreshold: 0,
  currencySymbol: "PKR ",
  currencyCode: "PKR",
  defaultPrice: 2499,
  defaultOriginalPrice: 3499,
  description: "A carefully designed hair-care oil created to nourish the scalp, strengthen hair from the roots and help reduce everyday hair fall. Formulated with 100% natural cold-pressed botanicals and traditional Pakistani herbal extracts.",
  trustPoints: [
    "Herbal-inspired formula",
    "Scalp nourishment & moisturizing",
    "Suitable for everyday hair care"
  ],
  options: [
    {
      id: "zarvique-100ml",
      name: "ZARVIQUE Standard Bottle",
      size: "120 ml",
      price: 2499,
      originalPrice: 3499,
      savingsPct: 28,
      description: "Ideal for 30-45 days of consistent daily application.",
    },
    {
      id: "zarvique-200ml-pack",
      name: "ZARVIQUE Value Pack (Pack of 2)",
      size: "240 ml (2x 120ml)",
      price: 4399,
      originalPrice: 6998,
      savingsPct: 37,
      isPopular: true,
      description: "Best Value! Recommended for complete 60-day hair-care routine with free express delivery.",
    },
    {
      id: "zarvique-family-pack",
      name: "ZARVIQUE Family Bundle (Pack of 3)",
      size: "360 ml (3x 120ml)",
      price: 5999,
      originalPrice: 10497,
      savingsPct: 43,
      description: "Maximum savings for whole family scalp nourishment.",
    }
  ]
};

export const BENEFITS_DATA: BenefitItem[] = [
  {
    id: "benefit-1",
    title: "Helps Reduce Hair Fall",
    description: "Designed to support healthier-looking hair and help reduce everyday hair fall caused by weakness, scalp dryness, and environmental stress.",
    iconName: "ShieldCheck",
    highlight: "Root Strength Support"
  },
  {
    id: "benefit-2",
    title: "Nourishes the Scalp",
    description: "Helps keep the scalp deeply nourished, hydrated, and moisturized, soothing irritation and flakiness for a balanced scalp environment.",
    iconName: "Droplet",
    highlight: "Scalp Hydration"
  },
  {
    id: "benefit-3",
    title: "Supports Stronger Hair",
    description: "Rich in vital plant-based nutrients that help hair feel stronger, denser, and visibly thicker with regular, consistent usage.",
    iconName: "Zap",
    highlight: "Follicle Care"
  },
  {
    id: "benefit-4",
    title: "Healthy-Looking Shine",
    description: "Restores natural luster, smoothness, and softness to dull tresses without leaving a heavy or sticky residue.",
    iconName: "Sparkles",
    highlight: "Natural Luster"
  }
];

export const INGREDIENTS_DATA: IngredientItem[] = [
  {
    id: "amla",
    name: "Amla",
    urduName: "آملہ",
    shortDesc: "Rich in Vitamin C & antioxidants that nourish hair roots and enhance natural dark shine.",
    fullDesc: "Amla (Indian Gooseberry) is celebrated in traditional wellness for its essential fatty acids and natural Vitamin C. It strengthens the hair shaft, improves scalp vitality, and minimizes early graying appearance.",
    benefits: ["Rich Vitamin C", "Scalp Conditioning", "Dark Luster Enhancer"],
    iconName: "Leaf"
  },
  {
    id: "bhringraj",
    name: "Bhringraj",
    urduName: "بھرنگراج",
    shortDesc: "Known as 'King of Hair', helps invigorate scalp microcirculation and soothe hair roots.",
    fullDesc: "Bhringraj is an ancient Ayurvedic herb renowned for stimulating scalp follicles, cooling heated scalps, and reducing hair breakage from brittle ends.",
    benefits: ["Follicle Invigoration", "Scalp Cooling", "Breakage Protection"],
    iconName: "Crown"
  },
  {
    id: "rosemary",
    name: "Rosemary",
    urduName: "روزمیری",
    shortDesc: "Essential botanical oil that supports blood circulation to hair follicles for density.",
    fullDesc: "Rosemary extract is globally researched for its ability to revive sluggish hair follicles, control excess scalp sebum, and promote fuller-looking hair texture.",
    benefits: ["Follicle Activation", "Sebum Balance", "Hair Density Support"],
    iconName: "Flower2"
  },
  {
    id: "methi",
    name: "Methi (Fenugreek)",
    urduName: "میتھی دانہ",
    shortDesc: "High in plant proteins and nicotinic acid that repair damaged cuticles.",
    fullDesc: "Fenugreek seeds contain unique mucilage compounds and proteins that coat hair strands, smoothing frizz and preventing split ends caused by harsh weather.",
    benefits: ["Protein Infusion", "Frizz Control", "Cuticle Smoothness"],
    iconName: "Wheat"
  },
  {
    id: "neem",
    name: "Neem",
    urduName: "نیم",
    shortDesc: "Natural scalp purifier with anti-fungal properties to keep scalp clean and clear.",
    fullDesc: "Neem leaves provide antibacterial and clarifying qualities, helping prevent dandruff flakes, scalp itchiness, and pore blockages.",
    benefits: ["Dandruff Control", "Scalp Purifier", "Itch Relief"],
    iconName: "Shield"
  },
  {
    id: "hibiscus",
    name: "Hibiscus",
    urduName: "گڑھل",
    shortDesc: "Amino acid-rich floral extract that locks in moisture and prevents dry brittle hair.",
    fullDesc: "Hibiscus petals act as a natural conditioner. They seal moisture into the hair shaft, restoring elasticity and preventing daily environmental damage.",
    benefits: ["Deep Conditioning", "Elasticity Boost", "Split End Prevention"],
    iconName: "Sun"
  },
  {
    id: "aloe-vera",
    name: "Aloe Vera",
    urduName: "ایلوویرا",
    shortDesc: "Soothing gel extract that calms irritated scalps and locks in long-lasting moisture.",
    fullDesc: "Aloe Vera contains proteolytic enzymes that clear dead skin cells on the scalp while providing lightweight non-greasy hydration.",
    benefits: ["Scalp Soothing", "Weightless Moisture", "Cell Renewal"],
    iconName: "Sparkle"
  },
  {
    id: "coconut-oil",
    name: "Pure Coconut Oil",
    urduName: "ناریل کا تیل",
    shortDesc: "Deeply penetrating lauric acid base oil that protects hair shafts from protein loss.",
    fullDesc: "Cold-pressed coconut oil penetrates deep into the hair core rather than sitting on top, reducing hygral fatigue and preserving natural hair keratin.",
    benefits: ["Deep Penetration", "Protein Loss Barrier", "Softness Boost"],
    iconName: "CircleDot"
  },
  {
    id: "black-seed",
    name: "Black Seed Oil (Kalonji)",
    urduName: "کلونجی",
    shortDesc: "Thymoquinone-packed miracle oil that fortifies weak roots and restores vitality.",
    fullDesc: "Kalonji oil is revered in Sunnah tradition for its potent restorative compounds. It strengthens thin hair shafts and restores vibrancy.",
    benefits: ["Sunnah Tradition", "Thymoquinone Rich", "Root Fortification"],
    iconName: "Flame"
  },
  {
    id: "vitamin-e",
    name: "Vitamin E",
    urduName: "وٹامن ای",
    shortDesc: "Antioxidant shield that neutralizes free radical damage from sun and pollution.",
    fullDesc: "Pure Tocopherol (Vitamin E) protects scalp lipids, reduces oxidative stress, and gives hair a healthy glossy sheen.",
    benefits: ["Antioxidant Shield", "UV Protection", "Glossy Finish"],
    iconName: "Gem"
  }
];

export const REVIEWS_DATA: ReviewItem[] = [
  {
    id: "rev-1",
    author: "Saima Chaudhry",
    city: "Lahore",
    rating: 5,
    date: "2 weeks ago",
    verified: true,
    comment: "I've been using ZARVIQUE for 3 weeks now. My hair fall during combing has noticeably reduced, and my scalp feels so refreshed and hydrated. The herbal scent is pleasant and authentic!",
    recommended: true
  },
  {
    id: "rev-2",
    author: "Muhammad Usman",
    city: "Rawalpindi",
    rating: 5,
    date: "1 month ago",
    verified: true,
    comment: "Ordered directly on WhatsApp and received Cash on Delivery in 2 days in Pindi. The oil texture is non-sticky and light on the scalp. Highly recommend the Pack of 2 value offer!",
    recommended: true
  },
  {
    id: "rev-3",
    author: "Fatima Noor",
    city: "Islamabad",
    rating: 5,
    date: "3 weeks ago",
    verified: true,
    comment: "As someone dealing with dry scalp and postpartum hair fall, ZARVIQUE has been a game changer. My hair looks shinier and healthier. Very happy with the genuine herbal quality.",
    recommended: true
  },
  {
    id: "rev-4",
    author: "Tariq Malik",
    city: "Khushab",
    rating: 5,
    date: "1 week ago",
    verified: true,
    comment: "Local brand from Khushab! Quality is top tier. You can feel the purity of Amla, Kalonji, and Rosemary oils. Excellent packaging as well.",
    recommended: true
  },
  {
    id: "rev-5",
    author: "Zainab Raza",
    city: "Karachi",
    rating: 5,
    date: "2 days ago",
    verified: true,
    comment: "Super fast Cash on Delivery shipping to Karachi. The oil massages gently into the scalp and washes out easily with regular shampoo. 10/10 service!",
    recommended: true
  }
];

export const PAKISTANI_CITIES = [
  "Khushab",
  "Lahore",
  "Karachi",
  "Islamabad",
  "Rawalpindi",
  "Faisalabad",
  "Multan",
  "Peshawar",
  "Quetta",
  "Gujranwala",
  "Sialkot",
  "Sargodha",
  "Mianwali",
  "Bahawalpur",
  "Sukkur",
  "Hyderabad",
  "Abbottabad",
  "Gujrat",
  "Jhelum",
  "Rahim Yar Khan",
  "Sahiwal",
  "Okara",
  "Sheikhupura",
  "Other City in Pakistan"
];
