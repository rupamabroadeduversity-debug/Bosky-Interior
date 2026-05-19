import {
  ArrowUpRight,
  BadgeIndianRupee,
  Building2,
  Clock3,
  HandCoins,
  Home,
  LayoutGrid,
  PanelsTopLeft,
  ShieldCheck,
  Sparkles,
  Sofa,
  Warehouse,
} from 'lucide-react';

export const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Studio', href: '#about' },
  { name: 'Projects', href: '#portfolio' },
  { name: 'Process', href: '#process' },
  { name: 'FAQ', href: '#faq' },
];

export const services = [
  {
    id: 1,
    title: 'Flat Interior Design',
    description:
      'Complete interior planning for 2 BHK, 3 BHK, and 4 BHK homes with modular storage, lighting, ceiling design, and room-by-room detailing.',
    icon: Home,
  },
  {
    id: 2,
    title: 'Modular Kitchens',
    description:
      'Space-smart kitchens with durable finishes, appliance integration, workflow planning, and a clean premium look built for daily life.',
    icon: PanelsTopLeft,
  },
  {
    id: 3,
    title: 'Wardrobes & Furniture',
    description:
      'Tailored wardrobes, TV units, crockery units, study corners, and made-for-you furniture solutions that maximize usable space.',
    icon: Sofa,
  },
  {
    id: 4,
    title: 'Commercial Interiors',
    description:
      'Office, showroom, and business-space interiors designed to look credible, feel practical, and support smoother customer experience.',
    icon: Building2,
  },
  {
    id: 5,
    title: 'Turnkey Execution',
    description:
      'From concept and 3D planning to manufacturing, site coordination, finishing, and handover under one execution-driven workflow.',
    icon: Warehouse,
  },
  {
    id: 6,
    title: 'Consultation & Budget Planning',
    description:
      'Free consultation sessions that align your layout, scope, timeline, and budget before you commit to the right interior package.',
    icon: HandCoins,
  },
];

export const studioHighlights = [
  {
    title: 'Founded In 2012',
    description:
      'A long-running Kolkata interior brand with local recall, repeat visibility, and a consultation-led sales approach.',
    icon: Clock3,
  },
  {
    title: 'Execution Confidence',
    description:
      'Public trust messaging consistently highlights on-time delivery, durable materials, and German machine-made finish.',
    icon: ShieldCheck,
  },
  {
    title: 'Better Value Signaling',
    description:
      'Offers like 0% EMI and package-led 2 BHK / 3 BHK pricing help position Bosky as premium but still accessible.',
    icon: BadgeIndianRupee,
  },
];

export const trustSignals = [
  '15 Years Warranty',
  '0% EMI Options',
  'On-Time Delivery',
  'German Machine Made Finish',
];

export const publications = [
  'ANI News',
  'Business Standard',
  'ET Now',
  'ThePrint',
  'Zee News',
  'Mid-day',
];

export const partners = [
  'Hettich',
  'Blum',
  'Hafele',
  'Greenply',
  'Merino',
  'Jaquar',
];

export const packages = [
  {
    title: '2 BHK Interiors',
    range: 'Rs. 4.99L to Rs. 18.99L',
    note: 'Essential, Eleganza, and Opulence-style positioning for compact to premium family homes.',
  },
  {
    title: '3 BHK Interiors',
    range: 'Rs. 6.99L to Rs. 24.99L',
    note: 'A stronger fit for Bosky’s consultation funnel where layout planning and storage storytelling matter.',
  },
  {
    title: '4 BHK & Premium Homes',
    range: 'Rs. 7.99L to Rs. 25.99L',
    note: 'Designed for clients who need portfolio confidence, premium finishes, and complete-room coordination.',
  },
];

export const portfolio = [
  {
    id: 1,
    title: 'Warm Minimal 3 BHK',
    category: 'New Town Residential',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    detail: 'Open living-dining flow, ceiling lighting rhythm, and high-storage joinery.',
  },
  {
    id: 2,
    title: 'Luxury Compact Kitchen',
    category: 'Modular Kitchen',
    image:
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
    detail: 'Wood-led material palette balanced with machine-finish cabinetry and practical ergonomics.',
  },
  {
    id: 3,
    title: 'Bedroom Storage Suite',
    category: 'Wardrobe + Furniture',
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    detail: 'Calm textures, wardrobe integration, vanity detailing, and premium neutral layering.',
  },
  {
    id: 4,
    title: 'Showroom Experience Design',
    category: 'Commercial Interior',
    image:
      'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
    detail: 'A layout language focused on customer movement, lighting focus, and product presentation.',
  },
];

export const processSteps = [
  {
    step: '01',
    title: 'Book Free Consultation',
    description:
      'Start with a call, WhatsApp, or showroom inquiry so the team can understand your layout, needs, and target budget.',
    icon: Sparkles,
  },
  {
    step: '02',
    title: 'Share Your Vision',
    description:
      'Discuss room priorities, style references, family routines, and practical constraints before design direction is locked.',
    icon: LayoutGrid,
  },
  {
    step: '03',
    title: 'Design, Quote, And Scope',
    description:
      'Bosky can position the project through package-fit recommendations, estimated cost logic, and execution planning.',
    icon: ArrowUpRight,
  },
  {
    step: '04',
    title: 'Execution And Handover',
    description:
      'Manufacturing, coordination, installation, and finishing move toward a delivery-led final handover experience.',
    icon: ShieldCheck,
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'A New Town Homeowner',
    role: '3 BHK Interior Client',
    content:
      'What stood out was how clearly the team explained the scope before talking finishes. It felt premium, but also practical and budget-aware.',
    rating: 5,
  },
  {
    id: 2,
    name: 'A South Kolkata Family',
    role: 'Full Home Interior Client',
    content:
      'We wanted storage, better flow, and a home that looked polished without feeling cold. The consultation-first approach made the whole process easier.',
    rating: 5,
  },
  {
    id: 3,
    name: 'A Retail Business Owner',
    role: 'Commercial Interior Client',
    content:
      'The strongest part was the mix of design confidence and execution logic. The space looked sharper, and the plan felt grounded from day one.',
    rating: 5,
  },
];

export const faqs = [
  {
    question: 'What kind of projects does Bosky Interior handle?',
    answer:
      'Bosky positions itself around residential interiors, modular kitchens, wardrobes, furniture, false ceilings, and selected commercial spaces such as showrooms and offices.',
  },
  {
    question: 'Can I book a consultation before deciding the full scope?',
    answer:
      'Yes. The primary conversion path is a free consultation, which helps define style, room priorities, budget, and the right package direction before commitment.',
  },
  {
    question: 'Do you offer options for different budgets?',
    answer:
      'Yes. Bosky publicly markets multiple package levels and budget ranges, especially for 2 BHK and 3 BHK interiors, along with EMI-friendly positioning.',
  },
  {
    question: 'Why should the portfolio be front and center in this mockup?',
    answer:
      'For a premium interior brand, clients need to see finished spaces, category depth, and proof of execution quickly. Strong portfolio structure improves both trust and conversion quality.',
  },
  {
    question: 'How should a lead ideally contact Bosky?',
    answer:
      'The clearest options are WhatsApp, direct calling, or booking a free consultation from the homepage. This mockup is designed to make that decision easy in multiple places.',
  },
];

export const businessDetails = {
  name: 'Bosky Interior',
  tagline: 'Premium Home Interiors In Kolkata',
  phone: '+91 98300 06424',
  whatsapp: '919830006424',
  email: 'enquiry@boskyinterior.com',
  website: 'https://boskyinterior.com',
  address: 'Axis Mall, Shop 237-238, 2nd Floor, Action Area I',
  city: 'New Town, Kolkata - 700055',
  fullAddress:
    'Axis Mall, Shop 237-238, 2nd Floor, Action Area I, New Town, Kolkata - 700055',
  hours: 'Mon - Sat: 10:00 AM - 7:00 PM',
  founder: 'Partha Pratim Kundu',
  mapEmbed: 'https://www.google.com/maps?q=Axis%20Mall%20Newtown%20Kolkata&output=embed',
  stats: [
    { label: 'Founded', value: '2012' },
    { label: 'Showroom Hubs', value: '3' },
    { label: 'Lead Hook', value: 'Free Consultation' },
  ],
};
