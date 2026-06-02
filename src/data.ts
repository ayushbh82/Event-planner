export interface GalleryItem {
  id: string;
  title: string;
  category: 'Weddings' | 'Corporate' | 'Birthdays' | 'Anniversaries';
  description: string;
  image: string;
  location: string;
  capacity: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  event: string;
  rating: number;
  content: string;
  avatar: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'w1',
    title: 'The Royal Orchids Mandap',
    category: 'Weddings',
    description: 'An ethereal luxury glass-house celebration with exquisite floral cascades, hand-carved pillars, and traditional royal motifs.',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=80',
    location: 'Amara Palace, Jaipur',
    capacity: '450 Guests',
    highlights: ['Bespoke Mandap Design', 'Handmade Marigold Arches', 'Ambient Candle Walls']
  },
  {
    id: 'w2',
    title: 'Minimalist Riviera Vows',
    category: 'Weddings',
    description: 'A breathtaking outdoor garden altar framed by delicate baby\'s breath, white roses, and elegant linen drapery against a panoramic sunset backdrop.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
    location: 'Coastal Winds Estate, Goa',
    capacity: '150 Guests',
    highlights: ['Micro-wedding Styling', 'Harp Live Music Support', 'Sunset Cocktail Bar']
  },
  {
    id: 'w3',
    title: 'The Glass Pavilion Conservatory',
    category: 'Weddings',
    description: 'A spectacular greenhouse conservatory transformation featuring dangling crystal orbs, emerald ivy walls, and floating geometric candle fixtures.',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80',
    location: 'The Botanical Glasshouse, Ooty',
    capacity: '280 Guests',
    highlights: ['Lush Foliage Installations', 'Scented Jasmine Canopies', 'Orchestrated Fairy Lights']
  },
  {
    id: 'w4',
    title: 'Desert Oasis Sunlit vows',
    category: 'Weddings',
    description: 'An elegant destination wedding in the golden sands of Rajasthan, incorporating sunbleached terracotta tones, vintage brass lanterns, and high-contrast silk drapes.',
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1000&q=80',
    location: 'Desert Jewel Resorts, Jaisalmer',
    capacity: '200 Guests',
    highlights: ['Heritage Folk Orchestration', 'Sand dune Floral Arches', 'Bespoke Scented Incense Welcomes']
  },
  {
    id: 'c1',
    title: 'Apex Tech Annual Keynote',
    category: 'Corporate',
    description: 'A cutting-edge tech summit stage with curved high-definition LED displays, dark glass podiums, and comfortable futuristic amphitheater seating.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=80',
    location: 'Vanguard Convention Center, Mumbai',
    capacity: '800 Delegates',
    highlights: ['Multi-camera Broadcast Rig', 'Custom Stage Acoustic Tuning', 'Interactive Demo Lounges']
  },
  {
    id: 'c2',
    title: 'Synergy Global Gala Dinner',
    category: 'Corporate',
    description: 'A prestigious, black-tie banquet celebrating leadership milestones, featuring crystal-chandelier centerpieces and a custom kinetic light canvas.',
    image: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1000&q=80',
    location: 'The Ritz Regency, Bangalore',
    capacity: '300 Guests',
    highlights: ['Gourmet Michelin-inspired Menu', 'Jazz-synth Fusion Band', 'Award Ceremony Orchestration']
  },
  {
    id: 'c3',
    title: 'Glass Dome Networking Forum',
    category: 'Corporate',
    description: 'A high-concept networking mixer with mid-century modular furniture, self-serving gourmet food bars, and automated acoustic divider pods.',
    image: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=1000&q=80',
    location: 'Sky Dome Atrium, Gurgaon',
    capacity: '400 Executive Guests',
    highlights: ['Holographic Navigation Aids', 'Ambient Smart-Color Rails', 'Interactive Pitch Pods']
  },
  {
    id: 'b1',
    title: 'Whimsical Sunset Pastel Carnival',
    category: 'Birthdays',
    description: 'A dreamlike birthday blowout filled with custom-designed geometric backdrop walls, organic pastel balloons, and personalized dessert tables.',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80',
    location: 'Orchard Whispers lawn, Pune',
    capacity: '120 Guests',
    highlights: ['Custom Candy Cart', 'Magic Illumination Paths', 'Professional Photobooth Sandbox']
  },
  {
    id: 'b2',
    title: 'Neon Horizon Kids Arcade',
    category: 'Birthdays',
    description: 'A high-energy, immersive glow-in-the-dark children\'s playground featuring custom laser tag areas, neon balloon pillars, and digital avatar walls.',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1000&q=80',
    location: 'Cosmopolis Club Room, Noida',
    capacity: '60 Children',
    highlights: ['Glow-stick Station', 'Dynamic Stage Laser Mapping', 'Interactive DJ Booth']
  },
  {
    id: 'b3',
    title: 'Luxury Boheme Courtyard Feast',
    category: 'Birthdays',
    description: 'A milestones adult birthday aligned with low Moroccan tables, plush velvet floor cushions, woven pampas baskets, and an overhead fairy tent.',
    image: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1000&q=80',
    location: 'The Olive Grove, Chandigarh',
    capacity: '50 Guests',
    highlights: ['Live Sitar Ambience', 'Artisanal Grazing Boards', 'Mocktail Mixology Workshop']
  },
  {
    id: 'b4',
    title: 'Minimalist Forest Forest Dinner',
    category: 'Birthdays',
    description: 'A gorgeous, warm woodland setting illuminated with hundreds of dangling lantern cages, organic cedar table logs, and custom-foraged floristry.',
    image: 'https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&w=1000&q=80',
    location: 'Pine Meadows Estate, Dehradun',
    capacity: '90 Guests',
    highlights: ['Live Fire Pit Smores', 'Bespoke Personalized Wood Nameplates', 'Acoustic Folk Performance']
  },
  {
    id: 'a1',
    title: 'The Golden Canopy Dining',
    category: 'Anniversaries',
    description: 'An intimate, luxurious celebration of fifty golden years of marriage, styled with a canopy of floating warm fairy bulbs, silk chargers, and classical string quartets.',
    image: 'https://images.unsplash.com/photo-1505232458627-539c97b4c96c?auto=format&fit=crop&w=1000&q=80',
    location: 'Heritage Whispering Pines, Shimla',
    capacity: '80 Guests',
    highlights: ['Story Wall Projection', 'Custom Vintage Wine Pairing', 'Live Acoustic Violin']
  },
  {
    id: 'a2',
    title: 'Silver Fields Garden Banquet',
    category: 'Anniversaries',
    description: 'An elegant outdoor lunch celebration honoring twenty-five years together under custom silver sail shades, organic eucalyptus garlands, and rustic picnic tables.',
    image: 'https://images.unsplash.com/photo-1541123437800-1bb1317badc2?auto=format&fit=crop&w=1000&q=80',
    location: 'Verdant Groves Farm, Delhi NCR',
    capacity: '100 Guests',
    highlights: ['Farm-to-Table Organic Bar', 'Silver Leaf Table Styling', 'Family Retro Memory Cinema']
  },
  {
    id: 'a3',
    title: 'Candlelit Vineyard Chateau',
    category: 'Anniversaries',
    description: 'A cozy but highly opulent milestone renewal dinner among rolling grape barrels, framed by monumental golden chandeliers and dark wood family tables.',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=80',
    location: 'Sula Reserve Tasting Salon, Nashik',
    capacity: '40 VIP Guests',
    highlights: ['Exclusive Private Vintage Opening', 'Classical Harpist Performance', 'Gilded Calligraphy Menus']
  },
  {
    id: 'a4',
    title: 'Twilight Rooftop Lounge Soirée',
    category: 'Anniversaries',
    description: 'A modern, high-energy wedding anniversary party underneath a glass roof with premium cocktail lounges, customizable photo frames, and interactive projection mapping.',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1000&q=80',
    location: 'Vertigo Sky Lounge, Hyderabad',
    capacity: '150 Attendees',
    highlights: ['Interactive Neon Wall', 'Signature Sunset Libations', 'Live DJ Fusion Set']
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Aishwarya & Rohan Mehra',
    role: 'Newlyweds',
    event: 'Traditional Indian Wedding',
    rating: 5,
    content: 'Sunrise Event Planner made our dream wedding a reality! The glass royal orchid mandap left every attendee speechless. Every detailed request we requested was fulfilled, and the floor management team handled everything seamlessly from sangeet until the bidai.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=clamp&w=150&h=150&q=80'
  },
  {
    id: 't2',
    name: 'Vikramjit Roy',
    role: 'VP Corporate Relations, TechCorp',
    event: 'Annual Leadership Summit',
    rating: 5,
    content: 'Handling 800 international delegates is a daunting task, yet Sunrise executed it with corporate rigor and precision. The stage sound, acoustic planning, and responsive scheduling made sure absolute seamless keynotes. Strongly recommend for upscale corporate galas.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=clamp&w=150&h=150&q=80'
  },
  {
    id: 't3',
    name: 'Meenakshi & Dev Kashyap',
    role: 'Dev\'s parents',
    event: '1st Pastel Birthday Celebration',
    rating: 5,
    content: 'The whimsical pastel balloon arrays and the miniature customized dynamic cake stage was breathtaking! Kids had a wonderful time in the secure sandbox photobooth while we enjoyed gourmet high tea. Excellent, attentive service team!',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=clamp&w=150&h=150&q=80'
  }
];

export const coreValues = [
  {
    title: 'Tailored Aesthetic Vision',
    description: 'No two clients are identical. We create customized boards and design styles that match your exact personal taste and voice.',
    iconName: 'Sparkles'
  },
  {
    title: 'Rigorous On-site Orchestration',
    description: 'We control every single delivery tier: catering, security, acoustics, lights and layout—fully guaranteeing zero-delay schedules.',
    iconName: 'ShieldCheck'
  },
  {
    title: 'Premium Partner Network',
    description: 'Gain exclusive access to Michelin-level culinary chefs, premier luxury florists, and award-winning multimedia teams.',
    iconName: 'Award'
  }
];
