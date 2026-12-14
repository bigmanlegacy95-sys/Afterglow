/* ============================================================
   AFTERGLOW INTIMATES — PRODUCT DATA
   Edit this file only. Save it next to index.html.

   HOW TO EDIT
   - id        : unique, no spaces (used in the product link, e.g. #p-aurora)
   - title     : product name
   - category  : exactly one of "Vibrators", "Couples", "Lubricants & Care"
   - price     : number in KES (formatted automatically)
   - bestseller: true to also list it under "Bestsellers"
   - rating    : 1 to 5 (decimals ok), reviews: review count
   - image     : main photo. Use a full https:// URL, or a relative path
                 like "images/aurora.jpg" (the site adds your domain so
                 WhatsApp gets an absolute https:// link)
   - gallery   : extra photos shown in the product window
   - blurb     : one-line benefit shown on the card
   - description: full text shown in the product window
   - features  : short spec tags, e.g. "Waterproof"

   NOTE: the photos below are placeholder stock images. Replace them with
   your own before launch.
   ============================================================ */

const STORE_CONFIG = {
  brand: "Afterglow Intimates",
  whatsappNumber: "254735923928", // country code + number, no "+"
  currency: "KES"
};

const PRODUCTS = [
  {
    id: "aurora", title: "Aurora Silk Wand", category: "Vibrators", price: 6800,
    bestseller: true, rating: 4.9, reviews: 212,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=80",
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80"
    ],
    blurb: "Deep, rumbling comfort in a soft-touch wand.",
    description: "A generous, flexible-neck wand with ten calming vibration patterns. The velvet-smooth silicone head is gentle on skin and powerful where it counts. Arrives in plain, unmarked packaging.",
    features: ["Waterproof", "USB-Rechargeable", "Whisper-Quiet", "10 Patterns"]
  },
  {
    id: "petal", title: "Petal Mini Bullet", category: "Vibrators", price: 3200,
    bestseller: false, rating: 4.7, reviews: 148,
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80"],
    blurb: "Pocket-sized and travel-ready.",
    description: "Small enough to disappear in a handbag, strong enough to surprise you. Three intensities, a magnetic charger and a lockable travel mode.",
    features: ["Waterproof", "Travel Lock", "Whisper-Quiet"]
  },
  {
    id: "ember", title: "Ember Duo Massager", category: "Couples", price: 8500,
    bestseller: true, rating: 4.8, reviews: 96,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80"],
    blurb: "Designed to be shared, shaped to fit.",
    description: "A flexible wearable massager made for two. Adjustable fit, remote-friendly controls and a soft, skin-safe finish for relaxed, connected evenings.",
    features: ["Body-Safe Silicone", "USB-Rechargeable", "Waterproof", "Remote Control"]
  },
  {
    id: "dusk", title: "Dusk Couples Ring", category: "Couples", price: 2900,
    bestseller: false, rating: 4.5, reviews: 74,
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80"],
    blurb: "A stretchy, comfortable ring for shared moments.",
    description: "Stretchable medical-grade silicone with a quiet vibrating bullet. Comfortable for extended wear and easy to clean.",
    features: ["Medical-Grade Silicone", "Rechargeable", "Whisper-Quiet"]
  },
  {
    id: "silk-glide", title: "Silk Glide Water-Based Lubricant", category: "Lubricants & Care", price: 1800,
    bestseller: true, rating: 4.8, reviews: 305,
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4b8ccb0?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1617897903246-719242758050?w=800&q=80"],
    blurb: "Long-lasting, never sticky, gentle on skin.",
    description: "A pH-balanced, fragrance-free water-based formula that is safe with silicone and latex. 100ml pump bottle.",
    features: ["Fragrance-Free", "pH-Balanced", "Silicone-Safe", "100ml"]
  },
  {
    id: "bloom-oil", title: "Bloom Massage Oil", category: "Lubricants & Care", price: 2400,
    bestseller: false, rating: 4.6, reviews: 61,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1600428877878-1a0fd85beda8?w=800&q=80"],
    blurb: "Warm, soft botanical oil for slow evenings.",
    description: "A silky blend of sweet almond and jojoba oils with a light vanilla note. For external massage only. Not for use with latex.",
    features: ["Botanical", "External Use", "120ml"]
  },
  {
    id: "pure-wash", title: "Pure Toy Cleanser", category: "Lubricants & Care", price: 1500,
    bestseller: false, rating: 4.7, reviews: 88,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1585232351009-aa87416fca90?w=800&q=80"],
    blurb: "Gentle, quick-rinse care for your products.",
    description: "An alcohol-free foaming cleanser that removes residue without damaging silicone. Spray, wipe, rinse.",
    features: ["Alcohol-Free", "Silicone-Safe", "150ml"]
  },
  {
    id: "luna", title: "Luna Curve Massager", category: "Vibrators", price: 5400,
    bestseller: true, rating: 4.8, reviews: 133,
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&q=80"],
    blurb: "Ergonomic curves, easy to hold and control.",
    description: "A softly curved massager with a flexible tip and eight patterns. Silent motor, one-touch control and a quick charge.",
    features: ["Waterproof", "USB-Rechargeable", "Whisper-Quiet", "8 Patterns"]
  },
  {
    id: "velvet-kit", title: "Velvet Evening Gift Set", category: "Couples", price: 9800,
    bestseller: false, rating: 4.9, reviews: 52,
    image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=800&q=80",
    gallery: ["https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80"],
    blurb: "A thoughtful gift set, wrapped discreetly.",
    description: "Includes a mini massager, water-based lubricant, massage oil and a satin storage pouch. Packed in a plain box with no branding outside.",
    features: ["Gift Ready", "Discreet Box", "4 Pieces"]
  }
];
