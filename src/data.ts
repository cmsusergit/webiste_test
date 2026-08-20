export interface Product {
  id: string
  name: string
  brand: string
  category: string
  description: string
  longDescription: string
  image: string
  packSizes: string[]
  specs: Record<string, string>
  featured: boolean
  cookingUses?: string[]
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  company: string
  location: string
}

export interface Stat {
  value: string
  label: string
}

export interface QualityStep {
  step: string
  title: string
  description: string
  image: string
}

// ─── Brand & Media Assets (toordal.com) ───────────────────────────────────────

export const brandAssets = {
  logo: 'https://toordal.com/wp-content/themes/laxmi/images/Logo-part-1.png',
  tagline: 'https://toordal.com/wp-content/themes/laxmi/images/tagline.png',
  dailyFeastLogo: 'https://toordal.com/wp-content/uploads/2017/03/daily-feast-blue_500-2.png',
  laxmiBook: 'https://toordal.com/wp-content/uploads/2017/01/The-Laxmi-Book.png',
  heroBanner: 'https://toordal.com/wp-content/uploads/2015/05/hero_inner_pages-min-min.jpg',
  nutritiousIcon: 'https://toordal.com/wp-content/uploads/2017/01/icon-nutritious.png',
  versatileIcon: 'https://toordal.com/wp-content/uploads/2017/01/icon-versatile.png',
  sustainableIcon: 'https://toordal.com/wp-content/uploads/2017/01/icon-sustainable.png',
  affordableIcon: 'https://toordal.com/wp-content/uploads/2017/01/icon-affordable.png',
}

export const processingStages = [
  {
    stage: 'PLANTING',
    title: 'Planting & Crop Selection',
    image: 'https://toordal.com/wp-content/uploads/2017/01/PLANTING-A.png',
    description: 'The first stage is the plantation of green toor by farmers in selected prime agricultural belts of Gujarat and India.',
  },
  {
    stage: 'HARVESTING',
    title: 'Sun-Drying & Harvesting',
    image: 'https://toordal.com/wp-content/uploads/2017/01/HARVESTING-A.png',
    description: 'Green toor crop is hand picked by farmers and natural sun-dried before collection and transportation.',
  },
  {
    stage: 'PROCESSING',
    title: 'Pre-Cleaning & De-Husking',
    image: 'https://toordal.com/wp-content/uploads/2017/01/PROCESSING-A.png',
    description: 'Raw toor is pre-cleaned to remove impurities, stones, and dust using automated de-stoners and Sortex optical sorters.',
  },
  {
    stage: 'PACKAGING',
    title: 'Automated BOPP Packaging',
    image: 'https://toordal.com/wp-content/uploads/2017/01/PACKAGING-A.png',
    description: 'Finished polished product is packed according to customer needs in 1kg, 5kg and 25kg BOPP food-grade bags.',
  },
]

export const certifications = [
  {
    name: 'AGMARK Quality Certification',
    image: 'https://toordal.com/wp-content/uploads/2017/01/Agmark.png',
    description: 'Quality Affiliation from Government of India — certified for purity, grain size, and moisture control.',
  },
  {
    name: 'APEDA Export Certification',
    image: 'https://toordal.com/wp-content/uploads/2017/01/APEDA.png',
    description: 'Agricultural & Processed Food Products Export Development Authority registered exporter.',
  },
  {
    name: 'FIEO Membership',
    image: 'https://toordal.com/wp-content/uploads/2017/01/FIEO.png',
    description: 'Federation of Indian Export Organisations accredited global supplier.',
  },
  {
    name: 'GCCI Corporate Member',
    image: 'https://toordal.com/wp-content/uploads/2017/01/GCCI.png',
    description: 'Gujarat Chamber of Commerce and Industry trusted industrial partner.',
  },
]

// ─── Products ─────────────────────────────────────────────────────────────────

export const products: Product[] = [
  // ── Toor Dal ──────────────────────────────────────────────────────────────
  {
    id: 'ldf-super-premium-toor-dal-oily',
    name: 'Daily Feast Super Premium Toor Dal Oily',
    brand: 'Laxmi',
    category: 'Toor Dal',
    description: 'Premium oily Toor Dal with a longer shelf life and rich, authentic taste.',
    longDescription: 'Laxmi Daily Feast Super Premium Toor Dal Oily is carefully selected and processed to deliver a premium quality product. A light coating of oil acts as a natural preservative, extending shelf life without compromising taste. Rinse properly before cooking. Widely consumed across Gujarat and used in traditional dishes like Gujarati Dal, Sambhar, Puran Poli and Dal Fry.',
    image: 'https://images.unsplash.com/photo-1612708056732-9e5bc0016178?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg', '25kg'],
    specs: {
      Origin: 'India',
      Type: 'Split Pigeon Pea (Oily)',
      Processing: 'De-husked, Split & Oil-polished',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Gujarati Dal', 'Sambhar', 'Puran Poli', 'Dal Fry'],
    featured: true,
  },
  {
    id: 'ldf-unpolished-toor-dal',
    name: 'Daily Feast Unpolished Toor Dal',
    brand: 'Laxmi',
    category: 'Toor Dal',
    description: 'Natural, unpolished Toor Dal with intact fibre and no oil or water added.',
    longDescription: 'Laxmi Daily Feast Unpolished Toor Dal is processed without the addition of oil or water, keeping the natural fibre of the pulse intact. This retains the nutritional characteristics of the grain. It cooks relatively quickly and is suitable for people of all age groups looking for a wholesome, natural dal option.',
    image: 'https://images.unsplash.com/photo-1590517136325-5ddc364fc36f?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Split Pigeon Pea (Unpolished)',
      Processing: 'De-husked & Split — No oil or water added',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '9 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Dal Fry', 'Gujarati Dal', 'Sambhar'],
    featured: true,
  },
  {
    id: 'prorich-toor-dal-oily',
    name: 'Prorich Toor Dal Oily',
    brand: 'Laxmi',
    category: 'Toor Dal',
    description: 'Protein-rich oily Toor Dal for everyday household cooking.',
    longDescription: 'Laxmi Prorich Toor Dal Oily combines the goodness of protein, important minerals and carbohydrates in every grain. Carefully processed and lightly oiled for preservation, this variant delivers authentic taste and is a staple in daily Indian household cooking.',
    image: 'https://images.unsplash.com/photo-1663190950411-3388e33f9bb0?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg', '25kg'],
    specs: {
      Origin: 'India',
      Type: 'Split Pigeon Pea (Oily)',
      Processing: 'De-husked, Split & Oil-polished',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Dal Fry', 'Sambhar', 'Gujarati Dal', 'Rice & Roti'],
    featured: false,
  },
  {
    id: 'prorich-toor-dal-plain',
    name: 'Prorich Toor Dal Plain',
    brand: 'Laxmi',
    category: 'Toor Dal',
    description: 'Plain, non-oily Toor Dal — clean and versatile for all dal preparations.',
    longDescription: 'Laxmi Prorich Toor Dal Plain is processed without oil application, making it a clean, natural choice for everyday cooking. Its mild, versatile flavour makes it suitable for Puran Poli, Sambhar and Dal Fry, and it pairs equally well with rice and roti.',
    image: 'https://images.unsplash.com/photo-1612708024740-468e1e27b4e7?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg', '25kg'],
    specs: {
      Origin: 'India',
      Type: 'Split Pigeon Pea (Plain)',
      Processing: 'De-husked & Split — No oil',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '9 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Puran Poli', 'Sambhar', 'Dal Fry', 'Rice & Roti'],
    featured: false,
  },
  {
    id: 'ldf-toor-whole',
    name: 'Daily Feast Toor Whole',
    brand: 'Laxmi',
    category: 'Toor Dal',
    description: 'Whole pigeon pea (Arhar) rich in protein, folic acid and essential vitamins.',
    longDescription: 'Also known as Arhar or Pigeon Pea, Laxmi Daily Feast Toor Whole (Tuver na Thotha in Gujarati) is a whole, unprocessed pulse rich in protein, folic acid and essential vitamins and minerals. It is used in Gujarati kitchens for a variety of traditional preparations including Toor Dal soup.',
    image: 'https://images.unsplash.com/photo-1653748878655-dc1dcfb76a44?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Whole Pigeon Pea (Arhar)',
      Processing: 'Cleaned & Graded',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Toor Dal Soup', 'Gujarati Sabzi', 'Traditional preparations'],
    featured: false,
  },

  // ── Moong ──────────────────────────────────────────────────────────────────
  {
    id: 'ldf-moong-whole',
    name: 'Daily Feast Moong Whole',
    brand: 'Laxmi',
    category: 'Moong',
    description: 'Whole green gram — light, nutritious and easy to digest.',
    longDescription: 'Laxmi Daily Feast Moong Whole is carefully cleaned and graded whole green gram. Rich in protein and easy to digest, it is used in sprouting, soups, curries and a wide variety of Indian preparations. A wholesome pulse for all age groups.',
    image: 'https://images.unsplash.com/photo-1632858925721-63f01603b21a?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Whole Green Gram',
      Processing: 'Cleaned & Graded',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Moong Sabzi', 'Sprouting', 'Soups', 'Khichdi'],
    featured: true,
  },
  {
    id: 'ldf-moong-split-fada',
    name: 'Daily Feast Moong Split / Fada',
    brand: 'Laxmi',
    category: 'Moong',
    description: 'Split moong (with skin) — faster cooking with full nutritional value.',
    longDescription: 'Laxmi Daily Feast Moong Split / Fada is split moong with the husk on, delivering excellent nutritional value and a slightly earthy flavour. Quick to cook and versatile, it is used in traditional Gujarati Fada Khichdi and various other preparations.',
    image: 'https://images.unsplash.com/photo-1637355553100-5f0e1a71195d?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Split Green Gram with Husk',
      Processing: 'Split — Husk Retained',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Fada Khichdi', 'Dal', 'Soup'],
    featured: false,
  },
  {
    id: 'ldf-moong-dal',
    name: 'Daily Feast Moong Dal',
    brand: 'Laxmi',
    category: 'Moong',
    description: 'De-husked, split moong dal — light, nutritious and quick to cook.',
    longDescription: 'Laxmi Daily Feast Moong Dal is de-husked and split, prized for its delicate flavour and quick cooking time. Light on the stomach and rich in nutrition, it is ideal for daily meals, moong dal soup and health-focused diets for all age groups.',
    image: 'https://images.unsplash.com/photo-1614494837966-f43d6c869d72?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg', '25kg'],
    specs: {
      Origin: 'India',
      Type: 'Split Yellow Moong Dal',
      Processing: 'De-husked & Split',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Moong Dal', 'Khichdi', 'Dal Soup', 'Halwa'],
    featured: false,
  },
  {
    id: 'ldf-unpolished-moong-dal',
    name: 'Daily Feast Unpolished Moong Dal',
    brand: 'Laxmi',
    category: 'Moong',
    description: 'Natural, unpolished moong dal retaining full nutritional goodness.',
    longDescription: 'Laxmi Daily Feast Unpolished Moong Dal is processed without polishing agents, retaining the natural bran layer and maximum nutrition. A wholesome choice for health-conscious consumers seeking a minimally processed pulse.',
    image: 'https://images.unsplash.com/photo-1612708056732-9e5bc0016178?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Split Unpolished Moong Dal',
      Processing: 'De-husked & Split — No polishing',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '9 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Moong Dal', 'Khichdi', 'Health meals'],
    featured: false,
  },

  // ── Chana ──────────────────────────────────────────────────────────────────
  {
    id: 'ldf-brown-chana-small',
    name: 'Daily Feast Brown Chana Small',
    brand: 'Laxmi',
    category: 'Chana',
    description: 'Small brown chickpeas — flavourful and ideal for traditional chana preparations.',
    longDescription: 'Laxmi Daily Feast Brown Chana Small are small-sized brown chickpeas carefully cleaned and graded for consistency. Rich in protein and dietary fibre, these are used in traditional Chana Masala, Chole and various Gujarati preparations.',
    image: 'https://images.unsplash.com/photo-1590517136325-5ddc364fc36f?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Brown Chickpea (Small)',
      Processing: 'Cleaned & Graded',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Chana Masala', 'Chole', 'Salads', 'Snacks'],
    featured: false,
  },
  {
    id: 'ldf-kabuli-chana',
    name: 'Daily Feast Kabuli Chana',
    brand: 'Laxmi',
    category: 'Chana',
    description: 'Large white kabuli chickpeas — the classic ingredient for Chole and Chana Masala.',
    longDescription: 'Laxmi Daily Feast Kabuli Chana are large, cream-coloured chickpeas, carefully selected for uniform size and quality. Their nutty flavour and creamy texture make them the ingredient of choice for Chole, Punjabi Chana Masala, hummus and salads.',
    image: 'https://images.unsplash.com/photo-1612708024740-468e1e27b4e7?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Kabuli Chickpea',
      Processing: 'Cleaned & Graded',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Chole', 'Chana Masala', 'Hummus', 'Salads'],
    featured: true,
  },
  {
    id: 'ldf-chana-dal',
    name: 'Daily Feast Chana Dal',
    brand: 'Laxmi',
    category: 'Chana',
    description: 'Split Bengal gram — rich, wholesome and versatile for curries, snacks and sweets.',
    longDescription: 'Laxmi Daily Feast Chana Dal is split Bengal gram carefully de-husked and graded for uniform size. Its earthy, rich flavour makes it perfect for a wide range of recipes — from hearty dals and curries to crunchy snacks and traditional sweets like Puran Poli.',
    image: 'https://images.unsplash.com/photo-1653748878655-dc1dcfb76a44?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg', '25kg'],
    specs: {
      Origin: 'India',
      Type: 'Split Bengal Gram',
      Processing: 'De-husked & Split',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Chana Dal', 'Puran Poli', 'Snacks', 'Halwa'],
    featured: false,
  },

  // ── Urad ──────────────────────────────────────────────────────────────────
  {
    id: 'ldf-urad-black-whole',
    name: 'Daily Feast Urad Black Whole',
    brand: 'Laxmi',
    category: 'Urad',
    description: 'Whole black gram — the key ingredient for Dal Makhani and other classics.',
    longDescription: 'Laxmi Daily Feast Urad Black Whole is whole urad with the skin on, delivering the deep flavour and creaminess essential to Dal Makhani. Carefully cleaned and graded, it is a premium choice for restaurant-quality results at home.',
    image: 'https://images.unsplash.com/photo-1637355553100-5f0e1a71195d?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Whole Black Gram',
      Processing: 'Cleaned & Graded',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Dal Makhani', 'Whole Urad Dal'],
    featured: false,
  },
  {
    id: 'ldf-urad-split-chilka',
    name: 'Daily Feast Urad Split Chilka',
    brand: 'Laxmi',
    category: 'Urad',
    description: 'Split urad with husk — nutritious and full-flavoured.',
    longDescription: 'Laxmi Daily Feast Urad Split Chilka is split black gram with the husk retained, combining good nutrition with a wholesome flavour. Used in traditional Indian preparations and papadums.',
    image: 'https://images.unsplash.com/photo-1614494837966-f43d6c869d72?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Split Black Gram with Husk',
      Processing: 'Split — Husk Retained',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Urad Dal', 'Papadums', 'Vadas'],
    featured: false,
  },
  {
    id: 'ldf-urad-dal',
    name: 'Daily Feast Urad Dal',
    brand: 'Laxmi',
    category: 'Urad',
    description: 'De-husked, split urad dal — perfect for idli, dosa and traditional recipes.',
    longDescription: "Laxmi Daily Feast Urad Dal is de-husked and split black gram, the backbone of many beloved Indian preparations. Our Urad Dal is carefully selected and processed to ensure consistent quality every batch — essential for perfect idli, dosa, dal makhani and more.",
    image: 'https://images.unsplash.com/photo-1612708024740-468e1e27b4e7?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg', '25kg'],
    specs: {
      Origin: 'India',
      Type: 'Split Black Gram (De-husked)',
      Processing: 'De-husked & Split',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Idli', 'Dosa', 'Vada', 'Dal Makhani'],
    featured: true,
  },

  // ── Masoor ────────────────────────────────────────────────────────────────
  {
    id: 'ldf-masoor-dal',
    name: 'Daily Feast Masoor Dal',
    brand: 'Laxmi',
    category: 'Masoor',
    description: 'Red split lentils — quick-cooking and naturally rich in flavour.',
    longDescription: 'Laxmi Daily Feast Masoor Dal is split red lentils celebrated for their quick cooking time and rich, earthy taste. Carefully processed and graded to deliver a consistently premium product for homes and catering businesses alike.',
    image: 'https://images.unsplash.com/photo-1663190950411-3388e33f9bb0?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg', '25kg'],
    specs: {
      Origin: 'India',
      Type: 'Split Red Lentil',
      Processing: 'De-husked & Split',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Masoor Dal', 'Soups', 'Curries'],
    featured: true,
  },
  {
    id: 'ldf-masoor-whole',
    name: 'Daily Feast Masoor Whole',
    brand: 'Laxmi',
    category: 'Masoor',
    description: 'Whole brown lentils — hearty and ideal for soups and sprouts.',
    longDescription: 'Laxmi Daily Feast Masoor Whole are whole brown lentils, cleaned and graded for consistent quality. Their firm texture and earthy flavour are ideal for soups, salads and sprouting.',
    image: 'https://images.unsplash.com/photo-1612708056732-9e5bc0016178?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Whole Brown Lentil',
      Processing: 'Cleaned & Graded',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Whole Masoor Dal', 'Soups', 'Sprouting'],
    featured: false,
  },

  // ── Val ───────────────────────────────────────────────────────────────────
  {
    id: 'ldf-rangooni-val',
    name: 'Daily Feast Rangooni Val',
    brand: 'Laxmi',
    category: 'Val',
    description: 'Rangooni Val — a Gujarati kitchen staple with a distinctive taste.',
    longDescription: 'Laxmi Daily Feast Rangooni Val is a popular Gujarati pulse known for its distinctive flavour and nutritional profile. Carefully cleaned and graded, it is used in traditional Gujarati sabzi and dal preparations.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Rangooni Val (Field Bean)',
      Processing: 'Cleaned & Graded',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Val Sabzi', 'Gujarati Val Dal'],
    featured: false,
  },
  {
    id: 'ldf-deshi-val',
    name: 'Daily Feast Deshi Val',
    brand: 'Laxmi',
    category: 'Val',
    description: 'Deshi Val — traditional field beans with authentic Gujarati flavour.',
    longDescription: 'Laxmi Daily Feast Deshi Val are traditionally grown field beans, a beloved ingredient in Gujarati households. Our careful cleaning and grading ensures a consistent, premium quality product for all traditional preparations.',
    image: 'https://images.unsplash.com/photo-1632858925721-63f01603b21a?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Deshi Val (Field Bean)',
      Processing: 'Cleaned & Graded',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Val Sabzi', 'Gujarati preparations'],
    featured: false,
  },

  // ── Rajma ─────────────────────────────────────────────────────────────────
  {
    id: 'ldf-rajma-red-small',
    name: 'Daily Feast Rajma Red Small',
    brand: 'Laxmi',
    category: 'Rajma',
    description: 'Small red kidney beans — essential for authentic Rajma Chawal.',
    longDescription: 'Laxmi Daily Feast Rajma Red Small are small-sized red kidney beans carefully cleaned and graded for uniform quality. Their rich, creamy texture when cooked makes them the definitive ingredient for classic Rajma Chawal and North Indian kidney bean curries.',
    image: 'https://images.unsplash.com/photo-1637355553100-5f0e1a71195d?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Red Kidney Bean (Small)',
      Processing: 'Cleaned & Graded',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Rajma Chawal', 'Rajma Curry', 'Salads'],
    featured: false,
  },

  // ── Peas ──────────────────────────────────────────────────────────────────
  {
    id: 'ldf-green-peas',
    name: 'Daily Feast Green Peas',
    brand: 'Laxmi',
    category: 'Peas',
    description: 'Dried green peas — versatile and delicious for soups and curries.',
    longDescription: 'Laxmi Daily Feast Green Peas are dried whole green peas cleaned and graded to a consistent quality standard. Versatile and flavourful, they are used in soups, curries, and traditional Indian snacks like Matar Chaat.',
    image: 'https://images.unsplash.com/photo-1590517136325-5ddc364fc36f?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Dried Green Pea',
      Processing: 'Cleaned & Graded',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Matar Curry', 'Soups', 'Chaat', 'Snacks'],
    featured: false,
  },
  {
    id: 'ldf-white-peas',
    name: 'Daily Feast White Peas',
    brand: 'Laxmi',
    category: 'Peas',
    description: 'Dried white peas — the classic base for Ragda and street-food favourites.',
    longDescription: 'Laxmi Daily Feast White Peas are dried whole white peas, a staple ingredient in Indian street food. Their creamy texture when cooked makes them the essential base for Ragda Pattice, Sev Puri and other popular chaat preparations.',
    image: 'https://images.unsplash.com/photo-1612708056732-9e5bc0016178?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Dried White Pea',
      Processing: 'Cleaned & Graded',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Ragda', 'Ragda Pattice', 'Chole', 'Chaat'],
    featured: false,
  },

  // ── Chola ─────────────────────────────────────────────────────────────────
  {
    id: 'ldf-white-chola',
    name: 'Daily Feast White Chola',
    brand: 'Laxmi',
    category: 'Chola',
    description: 'White chola — a popular Gujarati pulse for traditional sabzi.',
    longDescription: 'Laxmi Daily Feast White Chola are cleaned and graded white chola, a traditional Gujarati pulse used in a variety of everyday preparations. Their firm texture and mild flavour work well in both dry and gravy-based dishes.',
    image: 'https://images.unsplash.com/photo-1614494837966-f43d6c869d72?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'White Chola',
      Processing: 'Cleaned & Graded',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Chola Sabzi', 'Traditional Gujarati dishes'],
    featured: false,
  },

  // ── Choli ─────────────────────────────────────────────────────────────────
  {
    id: 'ldf-red-choli',
    name: 'Daily Feast Red Choli',
    brand: 'Laxmi',
    category: 'Choli',
    description: 'Red choli (cowpea) — nutritious and widely used in Gujarati cooking.',
    longDescription: 'Laxmi Daily Feast Red Choli (Cowpea) is a nutritious, versatile pulse popular in Gujarati and South Indian cooking. Carefully cleaned and graded for consistent quality, it is used in hearty curries, rice preparations and mixed-pulse dishes.',
    image: 'https://images.unsplash.com/photo-1653748878655-dc1dcfb76a44?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Red Cowpea (Choli)',
      Processing: 'Cleaned & Graded',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Choli Sabzi', 'Curries', 'Rice preparations'],
    featured: false,
  },

  // ── Muth ──────────────────────────────────────────────────────────────────
  {
    id: 'ldf-muth-whole',
    name: 'Daily Feast Muth Whole',
    brand: 'Laxmi',
    category: 'Muth',
    description: 'Whole moth bean — nutrient-dense and ideal for sprouting and curries.',
    longDescription: 'Laxmi Daily Feast Muth Whole (Moth Bean) is a drought-resistant, highly nutritious pulse popular across Rajasthan and Gujarat. Its firm texture makes it ideal for misal, sprouting and traditional pulse preparations.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Whole Moth Bean',
      Processing: 'Cleaned & Graded',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Muth Curry', 'Sprouting', 'Misal'],
    featured: false,
  },

  // ── Mix Pulses ────────────────────────────────────────────────────────────
  {
    id: 'ldf-mix-dal',
    name: 'Daily Feast Mix Dal',
    brand: 'Laxmi',
    category: 'Mix Pulses',
    description: 'A carefully curated blend of premium split dals for wholesome Panchratan Dal.',
    longDescription: 'Laxmi Daily Feast Mix Dal is a thoughtfully blended combination of premium split dals — ideal for preparing Panchratan Dal and other mixed-dal recipes. Each variety is individually processed and quality-checked before blending.',
    image: 'https://images.unsplash.com/photo-1663190950411-3388e33f9bb0?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Mixed Split Dals',
      Processing: 'Individually processed & Blended',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Panchratan Dal', 'Mixed Dal'],
    featured: true,
  },
  {
    id: 'ldf-mix-whole-pulses',
    name: 'Daily Feast Mix Whole Pulses',
    brand: 'Laxmi',
    category: 'Mix Pulses',
    description: 'A blend of whole pulses for diverse, nutritious everyday cooking.',
    longDescription: 'Laxmi Daily Feast Mix Whole Pulses combines a selection of whole pulses, each carefully cleaned and graded before blending. A convenient, nutritious option for households seeking variety in their everyday pulse intake.',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&h=420&fit=crop&auto=format',
    packSizes: ['1kg', '5kg'],
    specs: {
      Origin: 'India',
      Type: 'Mixed Whole Pulses',
      Processing: 'Individually cleaned & Blended',
      Packaging: 'Food-grade BOPP Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Mixed Dal', 'Sprouts', 'Traditional preparations'],
    featured: false,
  },

  // ── Super Foods ───────────────────────────────────────────────────────────
  {
    id: 'ldf-ragi',
    name: 'Daily Feast Ragi / Finger Millet',
    brand: 'Laxmi',
    category: 'Super Foods',
    description: 'Ancient finger millet — a calcium-rich super grain for everyday nutrition.',
    longDescription: 'Laxmi Daily Feast Ragi (Finger Millet) is one of the most nutritious grains available. Rich in calcium, iron and dietary fibre, it is used in rotis, porridges, dosas and health-food preparations. An ancient grain for modern wellness.',
    image: 'https://images.unsplash.com/photo-1716816211590-c15a328a5ff0?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg'],
    specs: {
      Origin: 'India',
      Type: 'Finger Millet (Ragi)',
      Processing: 'Cleaned & Graded',
      Packaging: 'Food-grade Bags',
      'Shelf Life': '9 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Ragi Roti', 'Porridge', 'Dosa', 'Ladoo'],
    featured: false,
  },
  {
    id: 'ldf-quinoa',
    name: 'Daily Feast Quinoa',
    brand: 'Laxmi',
    category: 'Super Foods',
    description: 'Premium quinoa — a complete protein grain for health-focused diets.',
    longDescription: 'Laxmi Daily Feast Quinoa is a complete protein source containing all nine essential amino acids. Versatile and quick to cook, it can be used as a rice substitute, in salads, porridges and fusion preparations for health-conscious consumers.',
    image: 'https://images.unsplash.com/photo-1781418958627-79394b524017?w=600&h=420&fit=crop&auto=format',
    packSizes: ['500g', '1kg'],
    specs: {
      Origin: 'India / Imported',
      Type: 'Quinoa',
      Processing: 'Cleaned & Graded',
      Packaging: 'Food-grade Bags',
      'Shelf Life': '12 Months',
      Storage: 'Cool, dry place away from moisture',
    },
    cookingUses: ['Salads', 'Rice substitute', 'Porridge', 'Health meals'],
    featured: false,
  },
]

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote: 'Laxmi Toor Dal has been our family\'s choice for over 20 years. The quality is consistently excellent — clean, well-graded and true to taste every single time.',
    name: 'Rameshbhai Patel',
    company: 'Patel Wholesale Distributors',
    location: 'Anand, Gujarat',
  },
  {
    id: '2',
    quote: 'We stock Laxmi Dals across all our branches. Our customers specifically ask for the Laxmi brand because of the consistent quality and clean packaging.',
    name: 'Priyaben Shah',
    company: 'Shah Provision Stores',
    location: 'Vadodara, Gujarat',
  },
  {
    id: '3',
    quote: 'For bulk procurement, Laxmi Protein Products offers competitive pricing without any compromise on quality. Delivery is reliable and the team is always responsive.',
    name: 'Manishbhai Desai',
    company: 'Desai Food Industries',
    location: 'Surat, Gujarat',
  },
  {
    id: '4',
    quote: 'Our catering kitchen demands consistent quality batch after batch. Laxmi Dals deliver exactly that — every packet meets the same standard, which is rare at this scale.',
    name: 'Chef Rajesh Nair',
    company: 'Nair Hospitality Group',
    location: 'Pune, Maharashtra',
  },
]

// ─── Company stats ────────────────────────────────────────────────────────────

export const stats: Stat[] = [
  { value: '65+', label: 'Years of Heritage' },
  { value: '13+', label: 'Product Categories' },
  { value: '50+', label: 'Product Variants' },
  { value: '10+', label: 'Markets Served' },
]

// ─── Quality / Process steps (9-stage Farm-to-Pack) ──────────────────────────

export const qualitySteps: QualityStep[] = [
  {
    step: '01',
    title: 'Planting',
    description: 'Pulses are grown by trusted farmers using quality seed varieties, with agricultural practices that support consistent raw-material quality.',
    image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=600&q=80',
  },
  {
    step: '02',
    title: 'Harvesting',
    description: 'Harvested at the right stage of maturity to ensure optimal size, colour and nutritional profile before delivery to our facility.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
  },
  {
    step: '03',
    title: 'Pre-Cleaning',
    description: 'Multi-stage pre-cleaning removes stones, dust, pods, plastic and all foreign material using modern de-stoners and aspirators.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
  },
  {
    step: '04',
    title: 'Drying & Cooling',
    description: 'Controlled drying reduces moisture to safe storage levels, followed by a cooling stage to preserve the integrity of the grain.',
    image: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=600&q=80',
  },
  {
    step: '05',
    title: 'De-husking',
    description: 'The outer husk is removed using modern milling machinery, minimising grain breakage and preserving the nutritional core.',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=600&q=80',
  },
  {
    step: '06',
    title: 'Splitting & Grading',
    description: 'Grains are split into two uniform halves and electronically graded by size and density for visual and cooking consistency.',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
  },
  {
    step: '07',
    title: 'Sorting',
    description: 'Sortex colour-sorting technology with 2048 sensor cameras removes discoloured grains, green grains and any remaining foreign matter.',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80',
  },
  {
    step: '08',
    title: 'Polishing',
    description: 'Finished dals are polished to varying levels depending on the product variant and customer requirements — from unpolished to oily finish.',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80',
  },
  {
    step: '09',
    title: 'Hygienic Packaging',
    description: 'Packed using automatic weighing and filling equipment into food-grade BOPP bags in a hygienic environment, ready for dispatch.',
    image: 'https://images.unsplash.com/photo-1586528116493-a029325540fa?auto=format&fit=crop&w=600&q=80',
  },
]

// ─── Gallery ──────────────────────────────────────────────────────────────────

export const galleryImages = [
  {
    id: '1',
    src: 'https://toordal.com/wp-content/uploads/2017/08/oily-min.jpg',
    alt: 'Laxmi Daily Feast Super Premium Oily Toor Dal',
    category: 'Products',
    caption: 'Laxmi Daily Feast Super Premium Oily Toor Dal — Vasad processing heritage since 1959',
  },
  {
    id: '2',
    src: 'https://toordal.com/wp-content/uploads/2017/08/plain-min.jpg',
    alt: 'Laxmi Unpolished Toor Dal',
    category: 'Products',
    caption: 'Unpolished Toor Dal — natural fibre retained without added oil or water',
  },
  {
    id: '3',
    src: 'https://toordal.com/wp-content/uploads/2017/03/chanadal-min.jpg',
    alt: 'Laxmi Chana Dal',
    category: 'Products',
    caption: 'Split Bengal Gram — carefully de-husked and graded for uniform size',
  },
  {
    id: '4',
    src: 'https://toordal.com/wp-content/uploads/2017/01/moongdal-300x198.jpg',
    alt: 'Laxmi Moong Dal',
    category: 'Products',
    caption: 'De-husked split Moong Dal — quick cooking, light and nutritious',
  },
  {
    id: '5',
    src: 'https://toordal.com/wp-content/uploads/2017/03/urad-dal-300x198.jpg',
    alt: 'Laxmi Urad Dal',
    category: 'Products',
    caption: 'Split Black Gram — backbone of authentic Idli, Dosa and Dal Makhani',
  },
  {
    id: '6',
    src: 'https://toordal.com/wp-content/uploads/2017/01/Rajma-2-min-300x198.jpg',
    alt: 'Laxmi Red Small Rajma',
    category: 'Products',
    caption: 'Selected Red Kidney Beans — perfect for traditional Rajma Chawal',
  },
  {
    id: '7',
    src: 'https://toordal.com/wp-content/uploads/2017/01/11-300x300.jpeg',
    alt: 'Vibrant Gujarat Global Trade Show 2017',
    category: 'Mill',
    caption: 'Laxmi Dals showcase at Vibrant Gujarat Global Trade Show',
  },
  {
    id: '8',
    src: 'https://toordal.com/wp-content/uploads/2017/01/Laxmi-Image-300x198.jpg',
    alt: 'Glamme Award Las Vegas USA',
    category: 'Mill',
    caption: 'Power Rising Brand of the Year Award at Glamme Awards, Las Vegas USA',
  },
  {
    id: '9',
    src: 'https://toordal.com/wp-content/uploads/2017/03/hoarding-1.jpg',
    alt: 'Laxmi Dals Brand Billboard Media',
    category: 'Packaging',
    caption: 'Dana Dana Swaad Ka Khazana — nationwide brand presence',
  },
]
