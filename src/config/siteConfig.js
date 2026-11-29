// ===== EDIT EVERYTHING HERE. No other file needs changing for basic business info. =====
const siteConfig = {
  name: 'Signature Makeover Studio',
  artist: 'Deepika Patel',
  tagline: 'Your Dream Bridal Look Starts Here',
  description: 'Professional Bridal Makeup Artist in Indore',
  siteUrl: 'https://your-site-name.netlify.app', // update after deploy
  phone: '+91 90000 00000',
  whatsapp: '919000000000', // country code + number, digits only
  email: 'hello@example.com',
  address: 'Shop No. 00, Your Street, Your City, State - 000000',
  mapsUrl: 'https://maps.google.com/?q=your+parlour+address',
  instagram: 'https://www.instagram.com/signature_makeover_studio_?gwpx=MW93Y21uZGI1cTc4aA%3D%3D',
  hours: [['Monday – Saturday', '10:00 AM – 8:00 PM'], ['Sunday', 'By appointment only']],
  heroImage: '/images/hero.jpeg', // e.g. '/images/hero.jpg' (put file in public/images)
  aboutImage: '/images/about.jpeg',
  about: { 
   intro: 'Welcome to Signature Makeover Studio, led by Deepika Patel, a professional bridal makeup artist based in Indore, Madhya Pradesh. We specialize in creating beautiful, elegant and personalized makeup looks for your special occasions.',

experience: 'Specializing in bridal, HD, engagement and party makeup, with personalized beauty services designed to make every client feel confident and beautiful.',

expertise: [
  'Bridal Makeup',
  'HD Bridal Makeup',
  'Airbrush Makeup',
  'Engagement & Reception Makeup',
  'Party Makeup',
  'Professional Hairstyling',
  'Saree Draping',
  'Haldi & Mehendi Makeup'
],

philosophy: 'Our goal is to enhance your natural beauty with personalized makeup looks, quality products and attention to every detail, so you look and feel your best on your special day.'
  },
  // price = editable placeholder. image: '/images/xyz.jpg' once you add photos to public/images
  services: [
    { title: 'Bridal Makeup', desc: 'Complete bridal look for your wedding day.' },
    { title: 'HD Bridal Makeup', desc: 'Camera-ready, flawless HD finish.' },
    { title: 'Airbrush Makeup', desc: 'Lightweight, long-lasting airbrushed skin.' },
    { title: 'Engagement Makeup', desc: 'Soft, glowing looks for your ring ceremony.' },
    { title: 'Reception Makeup', desc: 'Glamorous evening look for the reception.' },
    { title: 'Party Makeup', desc: 'Makeup for parties, events and festivals.' },
    { title: 'Pre-Wedding Makeup', desc: 'Looks designed for pre-wedding shoots.' },
    { title: 'Hairstyling', desc: 'Bridal buns, braids, curls and updos.' },
    { title: 'Saree Draping', desc: 'Neat, secure draping in your preferred style.' },
    { title: 'Haldi & Mehendi Makeup', desc: 'Fresh, light makeup for pre-wedding functions.' },
    { title: 'Hair Treatments', desc: 'Spa, smoothing and nourishing treatments.' },
    { title: 'Other Beauty Services', desc: 'Threading, waxing, facials and more.' },
  ].map((s, i) => ({
  price: 'Contact for Price',
  image: `/images/service-${i + 1}.jpeg`,
  ...s
})),
  packages: [
    { name: 'Basic Bridal Package', price: '₹ XXXX', items: ['Bridal makeup', 'Basic hairstyle', 'Saree draping'] },
    { name: 'HD Bridal Package', price: '₹ XXXX', items: ['HD bridal makeup', 'Hairstyling', 'Saree draping', 'Touch-up kit'], featured: true },
    { name: 'Premium Bridal Package', price: '₹ XXXX', items: ['Airbrush makeup', 'Premium hairstyling', 'Draping', 'Pre-wedding consultation', 'Touch-up kit'] },
    { name: 'Engagement Package', price: '₹ XXXX', items: ['Engagement makeup', 'Hairstyling', 'Draping'] },
    { name: 'Party Makeup Package', price: '₹ XXXX', items: ['Party makeup', 'Simple hairstyle'] },
  ],
  // SAMPLE content. Replace with real client reviews (with permission) before launch.
  testimonials: [
    { name: 'Sample Client 1', text: 'Replace with a real review from a client.', role: 'Bride' },
    { name: 'Sample Client 2', text: 'Replace with a real review from a client.', role: 'Engagement' },
    { name: 'Sample Client 3', text: 'Replace with a real review from a client.', role: 'Party' },
  ],
  galleryCategories: ['All', 'Traditional Bridal', 'Modern Bridal', 'Engagement', 'Party', 'Hairstyling'],
  // src: '/images/gallery-1.jpg'. Empty src shows a placeholder tile.
  gallery: [
    ['Traditional Bridal', 'Red bridal look'], ['Modern Bridal', 'Soft glam bride'], ['Engagement', 'Engagement glow'],
    ['Party', 'Evening party look'], ['Hairstyling', 'Bridal bun'], ['Traditional Bridal', 'South Indian bride'],
    ['Modern Bridal', 'Airbrush bride'], ['Hairstyling', 'Floral braid'], ['Party', 'Cocktail look'],
  ].map(([cat, title], i) => ({
  id: i + 1,
  cat,
  title,
  src: `/images/gallery-${i + 1}.jpeg`
})),
  whyUs: [
    ['Premium products', 'Skin-safe, long-lasting professional brands.'],
    ['Skin-first approach', 'Every look starts with a trial and skin prep.'],
    ['On-time service', 'We plan around your muhurat.'],
    ['Home visits', 'Available on request for your venue.'],
  ],
};
export default siteConfig;
