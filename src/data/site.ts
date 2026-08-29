import {
  Search, Target, MousePointerClick, TrendingUp, BarChart3, Users,
  Settings, Zap, LineChart, ShieldCheck, Eye, Cpu, Lightbulb,
  Home as HomeIcon, ShoppingBag, Stethoscope, Cloud, Factory,
  GraduationCap, Truck, Hotel, Car, Scale, Wallet, Store, Rocket,
  Phone, MessageCircle, ArrowRight, CheckCircle2, Activity,
  Gauge, FileSearch, Map as MapIcon, Workflow, Network,
  Building, Briefcase, Megaphone, Link2, Globe, Anchor,
  ExternalLink, Award, Bookmark, LinkIcon, Star, TrendingDown,
  Mail, AlertCircle, ThumbsUp, FileText, Server, Database,
  Layers, PenTool, Lock, RefreshCw, Search as SearchIcon,
  MapPin, Navigation, Compass, CheckSquare, MessageSquare,
  Image, Calendar, Hash, UserCheck, PhoneCall, Directions,
} from 'lucide-react';

export const SITE = {
  name: 'Growth Service GMB',
  domain: 'gmb.growthservice.in',
  parentCompany: 'Growth Service Digital Solution Pvt. Ltd.',
  parentWebsite: 'https://growthservice.in/',
  phone: '6207300553',
  phoneIntl: '+916207300553',
  whatsapp: '7654928455',
  whatsappLink: 'https://wa.me/917654928455',
  address: {
    line1: 'LG-44, JTM Mall, Jagatpura',
    city: 'Jaipur',
    state: 'Rajasthan',
    pincode: '303017',
    full: 'LG-44, JTM Mall, Jagatpura, Jaipur, Rajasthan – 303017',
  },
  email: 'gmb@growthservice.in',
  tagline: 'Google Business Profile SEO & Local SEO Experts',
  niches: ['GMB Optimization', 'Local SEO', 'Google Maps SEO', 'Citation Building', 'Review Management', 'Local Rankings'],
};

export interface ServiceItem {
  slug: string;
  title: string;
  shortTitle: string;
  icon: typeof Search;
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  benefits: string[];
  included: string[];
  faqs: { q: string; a: string }[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'google-business-profile-setup',
    title: 'Google Business Profile Setup & Optimization',
    shortTitle: 'GMB Setup',
    icon: MapPin,
    description: 'Complete Google Business Profile setup, verification, and optimization to rank in the Google Local Pack and Maps.',
    longDescription: 'Your Google Business Profile (formerly Google My Business) is the single most important factor for local SEO. We set up, verify, and fully optimize your profile to maximize visibility in Google Search, Google Maps, and the Local Pack — the top 3 local results that capture 44% of all clicks.',
    problem: 'Your business is not showing up in Google Maps or the Local Pack when customers search for your services nearby. Your Google Business Profile is either unverified, incomplete, or poorly optimized — costing you local customers every day.',
    solution: 'We set up and fully optimize your Google Business Profile — from verification and category selection to keyword-rich descriptions, service areas, photos, posts, and Q&A — so you rank in the Local Pack and Google Maps for your target keywords.',
    benefits: [
      'Appear in the Google Local Pack (top 3 results)',
      'Show up on Google Maps for nearby searches',
      'Increase foot traffic and phone calls',
      'Build trust with customer reviews and photos',
      'Stand out from competitors in local searches',
    ],
    included: [
      'Google Business Profile creation and verification',
      'Category selection and optimization',
      'Keyword-rich business description',
      'Service and product listing setup',
      'Service area configuration',
      'Business hours and contact info setup',
      'Profile photo and logo upload',
      'Google Posts creation (weekly)',
      'Q&A section setup and management',
      'Booking and appointment integration',
    ],
    faqs: [
      { q: 'What is a Google Business Profile?', a: 'Google Business Profile (formerly Google My Business or GMB) is a free tool from Google that lets you manage how your business appears in Google Search and Google Maps. An optimized profile is essential for ranking in local search results and the Local Pack.' },
      { q: 'How long does GMB setup take?', a: 'Setup takes 1-3 business days. Verification (via postcard, phone, or video) can take 1-14 days depending on Google\'s process. Once verified, we optimize your profile within 2-3 days.' },
      { q: 'Do I need a physical storefront?', a: 'No. Service-area businesses (plumbers, electricians, consultants) can list their service area without a storefront. We configure your profile correctly whether you have a physical location or serve customers at their locations.' },
    ],
  },
  {
    slug: 'local-seo-services',
    title: 'Local SEO Services',
    shortTitle: 'Local SEO',
    icon: Search,
    description: 'Comprehensive local SEO to rank your business for "near me" searches and dominate your local market on Google.',
    longDescription: 'Local SEO is how businesses rank for location-based searches like "restaurant near me" or "plumber in Jaipur." We optimize your website, Google Business Profile, citations, and reviews to dominate local search results — driving foot traffic, phone calls, and bookings from nearby customers.',
    problem: 'Your business is invisible in local search results. When potential customers search for your services "near me" or in your city, your competitors show up instead of you. You are losing local customers to businesses with better local SEO.',
    solution: 'We implement a comprehensive local SEO strategy — optimizing your Google Business Profile, building local citations, managing reviews, and optimizing your website for local keywords — so you rank at the top of local search results and Google Maps.',
    benefits: [
      'Rank for "near me" and city-based searches',
      'Dominate the Google Local Pack',
      'Drive foot traffic, calls, and bookings',
      'Build local brand authority and trust',
      'Outrank local competitors consistently',
    ],
    included: [
      'Local keyword research and strategy',
      'Google Business Profile optimization',
      'Local citation building (50+ directories)',
      'NAP consistency audit and correction',
      'On-page local SEO optimization',
      'Local schema markup implementation',
      'Review generation and management strategy',
      'Local content strategy and creation',
      'Local rank tracking and reporting',
      'Competitor local SEO analysis',
    ],
    faqs: [
      { q: 'What is local SEO?', a: 'Local SEO is the process of optimizing your online presence to rank for location-based searches. It involves your Google Business Profile, local citations, reviews, on-page SEO, and local content — all designed to help nearby customers find you on Google.' },
      { q: 'How is local SEO different from regular SEO?', a: 'Local SEO focuses on ranking for location-specific searches ("dentist near me", "plumber in Jaipur") and appearing in Google Maps and the Local Pack. Regular SEO targets broader, non-location keywords. Local SEO is essential for businesses serving a geographic area.' },
      { q: 'How long does local SEO take?', a: 'Most businesses see local ranking improvements within 4-8 weeks. Significant results — dominating the Local Pack — typically take 3-6 months depending on competition in your area and your current online presence.' },
    ],
  },
  {
    slug: 'google-maps-seo',
    title: 'Google Maps SEO',
    shortTitle: 'Maps SEO',
    icon: Navigation,
    description: 'Rank your business at the top of Google Maps results so customers find you first when searching for nearby services.',
    longDescription: 'Google Maps is where local customers search for nearby businesses. Ranking at the top of Google Maps results drives calls, directions, and visits directly to your business. We optimize your Google Business Profile, reviews, and local signals to rank you at the top of Google Maps for your target keywords.',
    problem: 'Your business ranks low or does not appear on Google Maps. When customers search for your services nearby, they find your competitors instead. You are losing customers who are ready to buy right now.',
    solution: 'We optimize your Google Maps ranking factors — Google Business Profile completeness, review quantity and quality, photo optimization, post frequency, citation consistency, and local relevance signals — to push you to the top of Google Maps results.',
    benefits: [
      'Top rankings on Google Maps',
      'More calls, directions, and website visits',
      'Increased visibility for "near me" searches',
      'Higher click-through rates from Maps users',
      'Competitive advantage in your service area',
    ],
    included: [
      'Google Maps ranking analysis',
      'Google Business Profile optimization',
      'Review generation strategy',
      'Photo and video optimization',
      'Google Posts scheduling',
      'Local citation building',
      'Geo-tagged photo optimization',
      'Local link building',
      'Maps ranking tracking and reporting',
      'Competitor Maps ranking analysis',
    ],
    faqs: [
      { q: 'How does Google rank businesses on Maps?', a: 'Google ranks Maps results based on three main factors: relevance (how well your profile matches the search), distance (how close you are to the searcher), and prominence (how well-known your business is online — reviews, citations, links, and SEO authority).' },
      { q: 'Can I rank on Google Maps without a storefront?', a: 'Yes. Service-area businesses can rank on Google Maps by setting up a service area in their Google Business Profile. We optimize your profile to rank for your service area, not just your physical address.' },
    ],
  },
  {
    slug: 'local-citation-building',
    title: 'Local Citation Building',
    shortTitle: 'Citations',
    icon: Bookmark,
    description: 'Build consistent NAP citations across 50+ local directories, review sites, and platforms to boost local search rankings.',
    longDescription: 'Local citations are mentions of your business name, address, and phone number (NAP) on directories, review sites, and local platforms. Consistent citations across high-authority directories are a key local SEO ranking factor — they signal to Google that your business is legitimate and well-established in your area.',
    problem: 'Your business has inconsistent or missing citations across local directories. Your NAP information is different on various sites, confusing Google and hurting your local rankings. You are missing citations on key directories that your competitors have.',
    solution: 'We build consistent NAP citations across 50+ high-authority local directories, review sites, and platforms — ensuring your business information is accurate everywhere, boosting your local search rankings and online visibility.',
    benefits: [
      'Consistent NAP across all directories',
      'Improved local search rankings',
      'Increased online visibility and trust',
      'More referral traffic from directories',
      'Stronger local SEO foundation',
    ],
    included: [
      'NAP audit and consistency correction',
      'Submission to 50+ local directories',
      'Industry-specific directory submissions',
      'Google Business Profile optimization',
      'Bing Places for Business setup',
      'Apple Maps listing setup',
      'JustDial, Sulekha, IndiaMART listings',
      'Yelp, Yellow Pages, Foursquare listings',
      'Full citation report with live URLs',
      'Ongoing citation monitoring',
    ],
    faqs: [
      { q: 'What is a local citation?', a: 'A local citation is any online mention of your business name, address, and phone number (NAP). Citations on authoritative directories help your business rank in local search results and Google Maps.' },
      { q: 'Why does NAP consistency matter?', a: 'Google uses NAP consistency as a trust signal. If your business name, address, or phone number is inconsistent across directories, Google may not trust the information — which hurts your local rankings. We ensure your NAP is consistent everywhere.' },
    ],
  },
  {
    slug: 'review-management',
    title: 'Review Management & Generation',
    shortTitle: 'Reviews',
    icon: Star,
    description: 'Generate more Google reviews, manage your online reputation, and turn customer feedback into a local SEO advantage.',
    longDescription: 'Google reviews are one of the top local SEO ranking factors. Businesses with more positive reviews rank higher in local search and Google Maps. We help you generate more reviews, respond to all feedback professionally, and turn your review profile into a competitive advantage that drives local customers.',
    problem: 'Your business has few or no Google reviews. Your competitors have hundreds of positive reviews and rank above you. You do not have a system to ask customers for reviews, and negative reviews go unresponded — damaging your online reputation.',
    solution: 'We implement a review generation system — automated review requests, response management, and reputation monitoring — to build a strong review profile that boosts local rankings and converts more customers.',
    benefits: [
      'More 5-star Google reviews',
      'Higher local search rankings',
      'Improved click-through and conversion rates',
      'Professional response to all reviews',
      'Stronger online reputation and trust',
    ],
    included: [
      'Review generation strategy and system',
      'Automated review request setup',
      'Review response management',
      'Negative review handling and responses',
      'Review monitoring and alerts',
      'Review widget for your website',
      'Google review link optimization',
      'Review competitor analysis',
      'Monthly review growth reports',
      'Reputation management dashboard',
    ],
    faqs: [
      { q: 'How many reviews do I need to rank locally?', a: 'There is no fixed number, but businesses in the Local Pack typically have 50+ reviews with an average rating of 4.0+. The quantity, recency, and keyword-richness of reviews all impact local rankings. We help you build reviews consistently.' },
      { q: 'Can I ask customers for reviews?', a: 'Yes, asking customers for reviews is allowed and encouraged by Google. You cannot offer incentives or pay for reviews. We set up ethical, automated review request systems that comply with Google\'s review policies.' },
    ],
  },
  {
    slug: 'local-rank-tracking',
    title: 'Local Rank Tracking & Reporting',
    shortTitle: 'Rank Tracking',
    icon: BarChart3,
    description: 'Track your local search rankings across Google Search, Maps, and the Local Pack with detailed monthly reports.',
    longDescription: 'You cannot improve what you do not measure. We track your local search rankings across Google Search, Google Maps, and the Local Pack for your target keywords — providing detailed monthly reports that show your progress, competitor comparisons, and actionable insights to improve your local visibility.',
    problem: 'You do not know where your business ranks in local search results. You have no way to track your local SEO progress or compare your rankings to competitors. You are investing in local SEO blindly without data.',
    solution: 'We set up comprehensive local rank tracking — monitoring your positions in Google Search, Maps, and the Local Pack — and deliver detailed monthly reports with rankings, trends, competitor comparisons, and actionable recommendations.',
    benefits: [
      'Track rankings in Google Search, Maps & Local Pack',
      'Monitor competitor rankings side-by-side',
      'Data-driven local SEO decisions',
      'Transparent monthly progress reports',
      'Identify keyword opportunities and gaps',
    ],
    included: [
      'Local keyword rank tracking setup',
      'Google Maps ranking tracking',
      'Local Pack position monitoring',
      'Competitor rank tracking (up to 5)',
      'Monthly ranking reports with trends',
      'Google Business Profile insights tracking',
      'Review and rating monitoring',
      'Citation consistency monitoring',
      'Local visibility score dashboard',
      'Actionable recommendations monthly',
    ],
    faqs: [
      { q: 'What is local rank tracking?', a: 'Local rank tracking monitors where your business appears in Google Search, Google Maps, and the Local Pack for your target keywords. It shows your position over time and compares you to local competitors.' },
      { q: 'How often are rankings updated?', a: 'We track rankings weekly and deliver comprehensive monthly reports. You always know exactly where you stand in local search and how your rankings are trending over time.' },
    ],
  },
  {
    slug: 'local-content-seo',
    title: 'Local Content & Landing Pages',
    shortTitle: 'Local Content',
    icon: FileText,
    description: 'SEO-optimized local landing pages and content that rank for city-based keywords and convert local visitors into customers.',
    longDescription: 'Local content is how you rank for city-based keywords like "best dentist in Jaipur" or "plumber near me." We create SEO-optimized local landing pages, blog posts, and service pages that target local keywords, answer local search intent, and convert visitors into calls, bookings, and foot traffic.',
    problem: 'Your website does not rank for local keywords. You have no city-specific landing pages, and your content does not mention your service area. When customers search for your services in your city, your website does not appear.',
    solution: 'We create SEO-optimized local landing pages and content — targeting city-based keywords, incorporating local landmarks and neighborhoods, and answering local search intent — to rank your website for local searches and convert visitors into customers.',
    benefits: [
      'Rank for city-based and "near me" keywords',
      'Convert local visitors into calls and bookings',
      'Build local topical authority',
      'Support Google Business Profile rankings',
      'Dominate local search results pages',
    ],
    included: [
      'Local keyword research and mapping',
      'City-specific landing page creation',
      'Service-area page optimization',
      'Local blog content creation',
      'Local FAQ and schema markup',
      'Neighborhood and landmark content',
      'Local testimonial and case study pages',
      'Internal linking optimization',
      'Content performance tracking',
      'Monthly content recommendations',
    ],
    faqs: [
      { q: 'How many local landing pages do I need?', a: 'Typically one landing page per service per city. If you offer 3 services in 5 cities, you need 15 local landing pages. We help you plan and create the right pages for maximum local coverage.' },
      { q: 'What makes local content effective?', a: 'Local content works when it targets city-based keywords, mentions local landmarks and neighborhoods, answers local search intent, and includes local schema markup. We create content that ranks and converts.' },
    ],
  },
  {
    slug: 'gmb-suspension-recovery',
    title: 'GMB Suspension Recovery',
    shortTitle: 'Suspension Recovery',
    icon: ShieldCheck,
    description: 'Recover your suspended Google Business Profile and get back on Google Search and Maps with our expert reinstatement service.',
    longDescription: 'A Google Business Profile suspension can devastate your local business — removing you from Google Search and Maps overnight. If your profile has been suspended, we help you identify the cause, fix the issue, and submit a reinstatement request to get your profile back online as quickly as possible.',
    problem: 'Your Google Business Profile has been suspended. You have disappeared from Google Search and Maps, and your local business has stopped. You do not know why it was suspended or how to get it back.',
    solution: 'We diagnose the cause of your suspension, fix the underlying issue, and submit a professional reinstatement request to Google — getting your profile back online and protecting your local business.',
    benefits: [
      'Fast profile reinstatement',
      'Identify and fix suspension causes',
      'Protect your local search visibility',
      'Prevent future suspensions',
      'Expert guidance through the process',
    ],
    included: [
      'Suspension cause diagnosis',
      'Profile audit and correction',
      'Reinstatement request drafting',
      'Google support escalation',
      'Policy compliance review',
      'Profile re-optimization after recovery',
      'Preventive measures setup',
      'Ongoing profile monitoring',
      'Documentation and record-keeping',
      'Priority support during recovery',
    ],
    faqs: [
      { q: 'Why was my Google Business Profile suspended?', a: 'Common causes include: multiple profiles for the same business, keyword stuffing in the business name, a virtual office address, listing a business that does not exist, or violating Google\'s review or content policies. We diagnose your specific cause.' },
      { q: 'How long does reinstatement take?', a: 'Reinstatement can take anywhere from 2 days to 4 weeks depending on the cause and Google\'s review process. We expedite the process by submitting a complete, professional reinstatement request and following up with Google support.' },
    ],
  },
  {
    slug: 'multi-location-seo',
    title: 'Multi-Location SEO',
    shortTitle: 'Multi-Location',
    icon: Building,
    description: 'Manage and rank multiple business locations on Google with individual profiles, local pages, and location-based optimization.',
    longDescription: 'If your business has multiple locations, each one needs its own Google Business Profile, local landing page, and local SEO strategy. We manage multi-location SEO at scale — creating and optimizing individual profiles, building citations for each location, and ranking each location in its local market.',
    problem: 'You have multiple business locations but only one Google Business Profile. Or you have profiles for each location but they are not optimized or ranking. You are losing local customers at locations that do not appear in local search.',
    solution: 'We create and optimize individual Google Business Profiles for each location, build location-specific citations, create local landing pages, and implement a multi-location SEO strategy that ranks every location in its local market.',
    benefits: [
      'Rank every location in its local market',
      'Individual Google Business Profiles for each location',
      'Location-specific landing pages',
      'Consistent branding across all locations',
      'Centralized management and reporting',
    ],
    included: [
      'Multi-location Google Business Profile setup',
      'Individual profile optimization per location',
      'Location-specific landing page creation',
      'Local citation building per location',
      'Review management per location',
      'Multi-location rank tracking',
      'Centralized reporting dashboard',
      'Location schema markup',
      'Google Business Profile bulk management',
      'Monthly multi-location performance reports',
    ],
    faqs: [
      { q: 'Can I have multiple Google Business Profiles?', a: 'Yes, if you have genuine physical locations in different areas. Each location gets its own profile with its own address, phone number, and hours. Virtual offices or PO boxes do not qualify. We ensure full compliance with Google\'s multi-location guidelines.' },
      { q: 'How do you manage multiple locations efficiently?', a: 'We use centralized management tools and bulk upload features to manage all your profiles from one dashboard. Each location gets individual optimization while maintaining consistent branding across all profiles.' },
    ],
  },
];

export interface LocationItem {
  slug: string;
  city: string;
  state: string;
  country: string;
  priority: 'jaipur' | 'india' | 'nepal';
  description: string;
}

export const LOCATIONS: LocationItem[] = [
  { slug: 'jaipur', city: 'Jaipur', state: 'Rajasthan', country: 'India', priority: 'jaipur', description: 'Our home city and primary market. We provide Google Business Profile SEO and local SEO services to businesses across Jaipur from our JTM Mall office in Jagatpura.' },
  { slug: 'delhi', city: 'Delhi', state: 'Delhi', country: 'India', priority: 'india', description: 'Serving businesses in Delhi NCR with Google Business Profile optimization and local SEO services for local and national brands.' },
  { slug: 'mumbai', city: 'Mumbai', state: 'Maharashtra', country: 'India', priority: 'india', description: 'Helping Mumbai businesses rank on Google Maps and the Local Pack with expert local SEO services in India\'s financial capital.' },
  { slug: 'pune', city: 'Pune', state: 'Maharashtra', country: 'India', priority: 'india', description: 'Local SEO and GMB optimization services for Pune\'s growing business ecosystem, from startups to enterprise companies.' },
  { slug: 'bengaluru', city: 'Bengaluru', state: 'Karnataka', country: 'India', priority: 'india', description: 'Supporting Bengaluru tech and startup ecosystem with data-driven local SEO and Google Business Profile services.' },
  { slug: 'hyderabad', city: 'Hyderabad', state: 'Telangana', country: 'India', priority: 'india', description: 'Google Business Profile and local SEO services for Hyderabad businesses across tech, pharma, and retail sectors.' },
  { slug: 'chennai', city: 'Chennai', state: 'Tamil Nadu', country: 'India', priority: 'india', description: 'Helping Chennai businesses dominate local search and Google Maps with expert GMB optimization services.' },
  { slug: 'kolkata', city: 'Kolkata', state: 'West Bengal', country: 'India', priority: 'india', description: 'Local SEO and Google Maps ranking services for Kolkata businesses across manufacturing, retail, and services.' },
  { slug: 'ahmedabad', city: 'Ahmedabad', state: 'Gujarat', country: 'India', priority: 'india', description: 'Serving Ahmedabad businesses with local SEO and GMB optimization services tailored to Gujarat\'s commercial capital.' },
  { slug: 'surat', city: 'Surat', state: 'Gujarat', country: 'India', priority: 'india', description: 'Local SEO services for Surat diamond, textile, and emerging tech businesses to rank on Google Maps.' },
  { slug: 'vadodara', city: 'Vadodara', state: 'Gujarat', country: 'India', priority: 'india', description: 'Helping Vadodara businesses grow with local SEO and Google Business Profile optimization that drives local traffic.' },
  { slug: 'rajkot', city: 'Rajkot', state: 'Gujarat', country: 'India', priority: 'india', description: 'Local SEO and GMB services for Rajkot manufacturing and trading businesses to rank in local search.' },
  { slug: 'gandhinagar', city: 'Gandhinagar', state: 'Gujarat', country: 'India', priority: 'india', description: 'Supporting Gandhinagar businesses with comprehensive local SEO and Google Maps optimization strategies.' },
  { slug: 'gurgaon', city: 'Gurgaon', state: 'Haryana', country: 'India', priority: 'india', description: 'Google Business Profile and local SEO services for Gurgaon corporate and startup businesses.' },
  { slug: 'noida', city: 'Noida', state: 'Uttar Pradesh', country: 'India', priority: 'india', description: 'Helping Noida tech and services businesses rank on Google Maps and the Local Pack.' },
  { slug: 'faridabad', city: 'Faridabad', state: 'Haryana', country: 'India', priority: 'india', description: 'Local SEO and GMB optimization services for Faridabad industrial and commercial businesses.' },
  { slug: 'ghaziabad', city: 'Ghaziabad', state: 'Uttar Pradesh', country: 'India', priority: 'india', description: 'Google Business Profile and local SEO services for Ghaziabad businesses across all sectors.' },
  { slug: 'chandigarh', city: 'Chandigarh', state: 'Chandigarh', country: 'India', priority: 'india', description: 'Local SEO services for Chandigarh businesses across the Tricity area including Mohali and Panchkula.' },
  { slug: 'mohali', city: 'Mohali', state: 'Punjab', country: 'India', priority: 'india', description: 'Google Maps SEO and local SEO services for Mohali businesses and IT companies.' },
  { slug: 'indore', city: 'Indore', state: 'Madhya Pradesh', country: 'India', priority: 'india', description: 'Serving Indore businesses with data-driven local SEO and Google Business Profile optimization.' },
  { slug: 'lucknow', city: 'Lucknow', state: 'Uttar Pradesh', country: 'India', priority: 'india', description: 'Local SEO and GMB services for Lucknow businesses across retail, services, and healthcare.' },
  { slug: 'nagpur', city: 'Nagpur', state: 'Maharashtra', country: 'India', priority: 'india', description: 'Helping Nagpur businesses rank on Google Maps and the Local Pack with expert local SEO.' },
  { slug: 'bhopal', city: 'Bhopal', state: 'Madhya Pradesh', country: 'India', priority: 'india', description: 'Local SEO services for Bhopal businesses across government, education, and private sectors.' },
  { slug: 'patna', city: 'Patna', state: 'Bihar', country: 'India', priority: 'india', description: 'Serving Patna businesses with comprehensive Google Business Profile and local SEO services.' },
  { slug: 'kochi', city: 'Kochi', state: 'Kerala', country: 'India', priority: 'india', description: 'Local SEO and GMB optimization services for Kochi businesses across tourism, tech, and trade.' },
  { slug: 'coimbatore', city: 'Coimbatore', state: 'Tamil Nadu', country: 'India', priority: 'india', description: 'Google Maps SEO and local SEO services for Coimbatore manufacturing and textile businesses.' },
  { slug: 'madurai', city: 'Madurai', state: 'Tamil Nadu', country: 'India', priority: 'india', description: 'Local SEO and GMB optimization for Madurai businesses to rank in local search results.' },
  { slug: 'trivandrum', city: 'Thiruvananthapuram', state: 'Kerala', country: 'India', priority: 'india', description: 'Google Business Profile and local SEO services for Trivandrum tech and tourism businesses.' },
  { slug: 'kozhikode', city: 'Kozhikode', state: 'Kerala', country: 'India', priority: 'india', description: 'Local SEO services for Kozhikode businesses to dominate Google Maps in their area.' },
  { slug: 'mangalore', city: 'Mangaluru', state: 'Karnataka', country: 'India', priority: 'india', description: 'GMB optimization and local SEO services for Mangalore port and commercial businesses.' },
  { slug: 'mysore', city: 'Mysuru', state: 'Karnataka', country: 'India', priority: 'india', description: 'Google Business Profile and local SEO services for Mysore tourism and retail businesses.' },
  { slug: 'hubli', city: 'Hubli', state: 'Karnataka', country: 'India', priority: 'india', description: 'Local SEO and GMB services for Hubli-Dharwad trading and manufacturing businesses.' },
  { slug: 'visakhapatnam', city: 'Visakhapatnam', state: 'Andhra Pradesh', country: 'India', priority: 'india', description: 'Google Maps SEO and local SEO services for Visakhapatnam port and industrial businesses.' },
  { slug: 'vijayawada', city: 'Vijayawada', state: 'Andhra Pradesh', country: 'India', priority: 'india', description: 'Local SEO and GMB optimization for Vijayawada trading and commercial businesses.' },
  { slug: 'tirupati', city: 'Tirupati', state: 'Andhra Pradesh', country: 'India', priority: 'india', description: 'Google Business Profile and local SEO services for Tirupati tourism and temple-related businesses.' },
  { slug: 'warangal', city: 'Warangal', state: 'Telangana', country: 'India', priority: 'india', description: 'Local SEO and GMB services for Warangal educational and commercial businesses.' },
  { slug: 'nashik', city: 'Nashik', state: 'Maharashtra', country: 'India', priority: 'india', description: 'Google Maps SEO and local SEO services for Nashik wine, agriculture, and manufacturing businesses.' },
  { slug: 'aurangabad', city: 'Chhatrapati Sambhajinagar', state: 'Maharashtra', country: 'India', priority: 'india', description: 'Local SEO and GMB optimization for Aurangabad tourism and industrial businesses.' },
  { slug: 'amritsar', city: 'Amritsar', state: 'Punjab', country: 'India', priority: 'india', description: 'Google Business Profile and local SEO services for Amritsar tourism and retail businesses.' },
  { slug: 'jalandhar', city: 'Jalandhar', state: 'Punjab', country: 'India', priority: 'india', description: 'Local SEO and GMB services for Jalandhar sports goods and manufacturing businesses.' },
  { slug: 'ludhiana', city: 'Ludhiana', state: 'Punjab', country: 'India', priority: 'india', description: 'Google Maps SEO and local SEO services for Ludhiana industrial and hosiery businesses.' },
  { slug: 'bikaner', city: 'Bikaner', state: 'Rajasthan', country: 'India', priority: 'india', description: 'Local SEO and GMB optimization for Bikaner trading and tourism businesses.' },
  { slug: 'jodhpur', city: 'Jodhpur', state: 'Rajasthan', country: 'India', priority: 'india', description: 'Google Business Profile and local SEO services for Jodhpur tourism and handicraft businesses.' },
  { slug: 'udaipur', city: 'Udaipur', state: 'Rajasthan', country: 'India', priority: 'india', description: 'Local SEO and GMB services for Udaipur tourism and hospitality businesses to rank on Google Maps.' },
  { slug: 'ajmer', city: 'Ajmer', state: 'Rajasthan', country: 'India', priority: 'india', description: 'Google Maps SEO and local SEO services for Ajmer education and pilgrimage tourism businesses.' },
  { slug: 'kota', city: 'Kota', state: 'Rajasthan', country: 'India', priority: 'india', description: 'Local SEO and GMB optimization for Kota education and coaching institute businesses.' },
  { slug: 'raipur', city: 'Raipur', state: 'Chhattisgarh', country: 'India', priority: 'india', description: 'Google Business Profile and local SEO services for Raipur steel and trading businesses.' },
  { slug: 'bhubaneswar', city: 'Bhubaneswar', state: 'Odisha', country: 'India', priority: 'india', description: 'Local SEO and GMB services for Bhubaneswar tech and education businesses.' },
  { slug: 'cuttack', city: 'Cuttack', state: 'Odisha', country: 'India', priority: 'india', description: 'Google Maps SEO and local SEO services for Cuttack commercial and trading businesses.' },
  { slug: 'ranchi', city: 'Ranchi', state: 'Jharkhand', country: 'India', priority: 'india', description: 'Local SEO and GMB optimization for Ranchi mining and commercial businesses.' },
  { slug: 'jamshedpur', city: 'Jamshedpur', state: 'Jharkhand', country: 'India', priority: 'india', description: 'Google Business Profile and local SEO services for Jamshedpur industrial businesses.' },
  { slug: 'dehradun', city: 'Dehradun', state: 'Uttarakhand', country: 'India', priority: 'india', description: 'Local SEO and GMB services for Dehradun education and tourism businesses.' },
  { slug: 'haridwar', city: 'Haridwar', state: 'Uttarakhand', country: 'India', priority: 'india', description: 'Google Maps SEO and local SEO services for Haridwar pilgrimage and tourism businesses.' },
  { slug: 'shimla', city: 'Shimla', state: 'Himachal Pradesh', country: 'India', priority: 'india', description: 'Local SEO and GMB optimization for Shimla tourism and hospitality businesses.' },
  { slug: 'panaji', city: 'Panaji', state: 'Goa', country: 'India', priority: 'india', description: 'Google Business Profile and local SEO services for Panaji tourism and hospitality businesses.' },
  { slug: 'guwahati', city: 'Guwahati', state: 'Assam', country: 'India', priority: 'india', description: 'Local SEO and GMB services for Guwahati commercial and tea industry businesses.' },
  { slug: 'shillong', city: 'Shillong', state: 'Meghalaya', country: 'India', priority: 'india', description: 'Google Maps SEO and local SEO services for Shillong tourism and education businesses.' },
  // Nepal cities
  { slug: 'kathmandu', city: 'Kathmandu', state: 'Bagmati', country: 'Nepal', priority: 'nepal', description: 'Google Business Profile and local SEO services for Kathmandu businesses — rank on Google Maps and dominate local search in Nepal\'s capital.' },
  { slug: 'pokhara', city: 'Pokhara', state: 'Gandaki', country: 'Nepal', priority: 'nepal', description: 'Local SEO and GMB optimization for Pokhara tourism, hospitality, and adventure businesses to rank on Google Maps.' },
  { slug: 'lalitpur', city: 'Lalitpur', state: 'Bagmati', country: 'Nepal', priority: 'nepal', description: 'Google Business Profile and local SEO services for Lalitpur businesses across tourism, tech, and retail.' },
  { slug: 'bharatpur', city: 'Bharatpur', state: 'Bagmati', country: 'Nepal', priority: 'nepal', description: 'Local SEO and GMB optimization for Bharatpur agriculture and commercial businesses.' },
  { slug: 'biratnagar', city: 'Biratnagar', state: 'Koshi', country: 'Nepal', priority: 'nepal', description: 'Google Maps SEO and local SEO services for Biratnagar industrial and trading businesses.' },
  { slug: 'birgunj', city: 'Birgunj', state: 'Narayani', country: 'Nepal', priority: 'nepal', description: 'Local SEO and GMB services for Birgunj border trading and commercial businesses.' },
  { slug: 'dharan', city: 'Dharan', state: 'Koshi', country: 'Nepal', priority: 'nepal', description: 'Google Business Profile and local SEO services for Dharan education and commercial businesses.' },
  { slug: 'butwal', city: 'Butwal', state: 'Lumbini', country: 'Nepal', priority: 'nepal', description: 'Local SEO and GMB optimization for Butwal trading and industrial businesses.' },
  { slug: 'nepalgunj', city: 'Nepalgunj', state: 'Bheri', country: 'Nepal', priority: 'nepal', description: 'Google Maps SEO and local SEO services for Nepalgunj border trading businesses.' },
  { slug: 'itahari', city: 'Itahari', state: 'Koshi', country: 'Nepal', priority: 'nepal', description: 'Local SEO and GMB services for Itahari commercial and agriculture businesses.' },
  { slug: 'hetauda', city: 'Hetauda', state: 'Bagmati', country: 'Nepal', priority: 'nepal', description: 'Google Business Profile and local SEO services for Hetauda industrial and commercial businesses.' },
  { slug: 'janakpur', city: 'Janakpur', state: 'Janakpur', country: 'Nepal', priority: 'nepal', description: 'Local SEO and GMB optimization for Janakpur tourism and pilgrimage businesses.' },
  { slug: 'chitwan', city: 'Chitwan', state: 'Narayani', country: 'Nepal', priority: 'nepal', description: 'Google Maps SEO and local SEO services for Chitwan tourism and wildlife safari businesses.' },
  { slug: 'bhaktapur', city: 'Bhaktapur', state: 'Bagmati', country: 'Nepal', priority: 'nepal', description: 'Local SEO and GMB services for Bhaktapur tourism, pottery, and cultural heritage businesses.' },
  { slug: 'lumbini', city: 'Lumbini', state: 'Lumbini', country: 'Nepal', priority: 'nepal', description: 'Google Business Profile and local SEO services for Lumbini pilgrimage tourism businesses.' },
];

export interface IndustryItem {
  slug: string;
  name: string;
  icon: typeof HomeIcon;
  description: string;
}

export const INDUSTRIES: IndustryItem[] = [
  { slug: 'restaurants-local-seo', name: 'Restaurants & Cafes', icon: Store, description: 'Local SEO for restaurants, cafes, and food businesses to rank on Google Maps for "restaurants near me" searches.' },
  { slug: 'healthcare-local-seo', name: 'Healthcare & Clinics', icon: Stethoscope, description: 'Local SEO for doctors, clinics, dentists, and hospitals to rank for "doctor near me" and "clinic near me" searches.' },
  { slug: 'real-estate-local-seo', name: 'Real Estate', icon: HomeIcon, description: 'Local SEO for real estate agents and property dealers to rank for local property searches and "real estate agent near me".' },
  { slug: 'retail-local-seo', name: 'Retail & Shops', icon: ShoppingBag, description: 'Local SEO for retail stores and shops to rank on Google Maps and drive foot traffic from nearby searches.' },
  { slug: 'home-services-local-seo', name: 'Home Services', icon: Settings, description: 'Local SEO for plumbers, electricians, carpenters, and home service businesses to rank for "plumber near me" searches.' },
  { slug: 'legal-local-seo', name: 'Legal & Law Firms', icon: Scale, description: 'Local SEO for lawyers and law firms to rank for "lawyer near me" and local legal service searches.' },
  { slug: 'beauty-local-seo', name: 'Beauty & Salon', icon: Star, description: 'Local SEO for salons, spas, and beauty parlors to rank on Google Maps for "salon near me" searches.' },
  { slug: 'fitness-local-seo', name: 'Fitness & Gym', icon: Activity, description: 'Local SEO for gyms, fitness centers, and yoga studios to rank for "gym near me" and local fitness searches.' },
  { slug: 'automotive-local-seo', name: 'Automotive', icon: Car, description: 'Local SEO for car repair, auto service, and vehicle dealerships to rank for "car repair near me" searches.' },
  { slug: 'education-local-seo', name: 'Education & Coaching', icon: GraduationCap, description: 'Local SEO for schools, coaching centers, and educational institutes to rank for local education searches.' },
  { slug: 'hospitality-local-seo', name: 'Hotels & Hospitality', icon: Hotel, description: 'Local SEO for hotels, resorts, and guest houses to rank on Google Maps for "hotel near me" searches.' },
  { slug: 'finance-local-seo', name: 'Finance & Insurance', icon: Wallet, description: 'Local SEO for financial advisors, insurance agents, and finance businesses to rank in local search.' },
  { slug: 'logistics-local-seo', name: 'Logistics & Transport', icon: Truck, description: 'Local SEO for logistics, transport, and courier businesses to rank for local delivery and transport searches.' },
  { slug: 'professional-local-seo', name: 'Professional Services', icon: Briefcase, description: 'Local SEO for consultants, accountants, architects, and professional service businesses to rank in local search.' },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQS: FaqItem[] = [
  { q: 'What is Google Business Profile SEO?', a: 'Google Business Profile SEO (formerly Google My Business SEO or GMB SEO) is the process of optimizing your Google Business Profile to rank higher in Google Search, Google Maps, and the Local Pack. It involves profile optimization, review management, local citations, and local content — all designed to help nearby customers find your business.' },
  { q: 'Why do I need local SEO?', a: 'Local SEO is essential for any business serving a geographic area. 46% of all Google searches are local, and 76% of people who search for a local business visit a related business within a day. Without local SEO, you are invisible to nearby customers who are ready to buy right now.' },
  { q: 'How much does local SEO cost?', a: 'Local SEO services start from Rs. 15,000/month for a single location, which includes Google Business Profile optimization, citation building, review management, and local rank tracking. Multi-location businesses and competitive markets may require higher investment. We provide a detailed quote after analyzing your business and local competition.' },
  { q: 'How long does local SEO take?', a: 'Most businesses see local ranking improvements within 4-8 weeks. Significant results — appearing in the Local Pack — typically take 3-6 months depending on competition in your area, your current online presence, and the number of reviews you have.' },
  { q: 'What is the Google Local Pack?', a: 'The Local Pack is the top 3 local business results that appear at the top of Google search results for local queries. These 3 results capture 44% of all clicks for local searches. Ranking in the Local Pack is the #1 goal of local SEO and Google Business Profile optimization.' },
  { q: 'Do you provide local SEO services in Jaipur?', a: 'Yes, we are based in Jaipur at LG-44, JTM Mall, Jagatpura. We provide Google Business Profile SEO and local SEO services to businesses across Jaipur and all of India.' },
  { q: 'Do you serve businesses in Nepal?', a: 'Yes, we provide Google Business Profile SEO and local SEO services to businesses in Nepal, including Kathmandu, Pokhara, Lalitpur, Bharatpur, and other major Nepal cities. We help Nepal businesses rank on Google Maps and dominate local search.' },
  { q: 'Can you help with Google reviews?', a: 'Yes. Google reviews are one of the top local SEO ranking factors. We set up review generation systems, manage responses to all reviews, handle negative reviews professionally, and help you build a review profile that boosts local rankings and converts more customers.' },
  { q: 'What if my Google Business Profile is suspended?', a: 'We offer GMB suspension recovery services. We diagnose the cause of your suspension, fix the underlying issue, and submit a professional reinstatement request to Google to get your profile back online as quickly as possible.' },
  { q: 'Can you manage multiple business locations?', a: 'Yes. We offer multi-location SEO services — creating and optimizing individual Google Business Profiles for each location, building location-specific citations, creating local landing pages, and ranking each location in its local market with centralized reporting.' },
];

export interface CaseStudy {
  slug: string;
  industry: string;
  title: string;
  challenge: string;
  initial: string;
  strategy: string;
  technical: string[];
  content: string;
  authority: string;
  results: { label: string; value: string }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'restaurant-local-seo-jaipur',
    industry: 'Restaurant / Hospitality',
    title: 'Restaurant Local SEO: From Invisible to #1 on Google Maps',
    challenge: 'A Jaipur restaurant with excellent food and service was invisible on Google Maps. When people searched "restaurants near me" or "best restaurant in Jaipur," they found competitors instead. They had no Google Business Profile and only 3 Google reviews.',
    initial: 'No Google Business Profile, 3 Google reviews, not ranking for any local keywords, and relying entirely on walk-in traffic.',
    strategy: 'We set up and fully optimized their Google Business Profile, built 50+ local citations, implemented a review generation system, and created local content targeting Jaipur food and restaurant keywords.',
    technical: [
      'Google Business Profile setup and full optimization',
      '50+ local citations built across directories',
      'Review generation system — 120+ reviews in 4 months',
      'Weekly Google Posts with food photos and offers',
    ],
    content: 'Created 15 local landing pages targeting Jaipur restaurant, dining, and food-related keywords.',
    authority: 'Built citations on JustDial, Zomato, Swiggy, TripAdvisor, and 45+ other local directories.',
    results: [
      { label: 'Google Maps Ranking', value: 'Not found → #1' },
      { label: 'Google Reviews', value: '3 → 180+' },
      { label: 'Map Views', value: '+850%' },
      { label: 'Foot Traffic', value: '+210%' },
    ],
  },
  {
    slug: 'clinic-local-seo-growth',
    industry: 'Healthcare / Clinic',
    title: 'Dental Clinic Local SEO: 3x New Patients from Google Maps',
    challenge: 'A dental clinic in Delhi was not appearing in Google Maps or the Local Pack for "dentist near me" searches. They had a Google Business Profile but it was poorly optimized with only 12 reviews.',
    initial: 'Google Business Profile unoptimized, 12 reviews, ranking on page 3+ for local keywords, and getting 5-8 new patients per month from Google.',
    strategy: 'We optimized their Google Business Profile, built local citations, implemented a review generation system, created local landing pages for each dental service, and tracked local rankings.',
    technical: [
      'Google Business Profile optimization (categories, services, photos)',
      '60+ local citations with consistent NAP',
      'Review generation — 85+ new 5-star reviews in 5 months',
      'Local schema markup on service pages',
    ],
    content: 'Created 12 service-specific local landing pages targeting "dentist in Delhi" and related keywords.',
    authority: 'Built citations on Practo, JustDial, Lybrate, and 55+ healthcare and local directories.',
    results: [
      { label: 'Local Pack Ranking', value: 'Page 3 → #2' },
      { label: 'Google Reviews', value: '12 → 97' },
      { label: 'New Patients/Month', value: '5 → 24' },
      { label: 'Call Clicks', value: '+340%' },
    ],
  },
  {
    slug: 'multi-location-seo-campaign',
    industry: 'Multi-Location Retail',
    title: 'Multi-Location SEO: 5 Locations Ranked on Google Maps',
    challenge: 'A retail chain with 5 stores across Rajasthan had only one Google Business Profile and was not ranking on Google Maps for any location. Each store was invisible in its local market.',
    initial: '1 unoptimized Google Business Profile, 15 total reviews across all stores, and not ranking on Google Maps for any location.',
    strategy: 'We created individual Google Business Profiles for each location, built location-specific citations, created local landing pages for each store, and implemented a multi-location review and posting strategy.',
    technical: [
      '5 individual Google Business Profiles created and optimized',
      '250+ local citations (50+ per location)',
      'Location-specific review generation — 200+ total reviews',
      'Weekly Google Posts for each location',
    ],
    content: 'Created 5 location-specific landing pages with local keywords, maps, and store information.',
    authority: 'Built citations across JustDial, Sulekha, IndiaMART, Google Maps, Bing Places, and Apple Maps for each location.',
    results: [
      { label: 'Locations on Google Maps', value: '1 → 5' },
      { label: 'Total Reviews', value: '15 → 220+' },
      { label: 'Map Views', value: '+720%' },
      { label: 'Store Visits', value: '+180%' },
    ],
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
}

export const BLOG_POSTS: BlogPost[] = [
  { slug: 'google-business-profile-complete-guide', title: 'Google Business Profile Optimization: The Complete 2026 Guide', category: 'GMB Optimization', excerpt: 'Everything you need to know about Google Business Profile optimization — from setup to ranking in the Local Pack and Google Maps.', date: '2026-08-25', readTime: '15 min' },
  { slug: 'local-seo-ranking-factors', title: 'Top 10 Local SEO Ranking Factors That Actually Matter in 2026', category: 'Local SEO', excerpt: 'The local SEO ranking factors that move the needle — Google Business Profile, reviews, citations, and local content.', date: '2026-08-20', readTime: '12 min' },
  { slug: 'google-maps-seo-guide', title: 'Google Maps SEO: How to Rank at the Top of Google Maps', category: 'Google Maps SEO', excerpt: 'A complete guide to ranking your business at the top of Google Maps for "near me" searches in your area.', date: '2026-08-15', readTime: '10 min' },
  { slug: 'local-citation-building-guide', title: 'Local Citation Building: The Ultimate Guide for Local SEO', category: 'Local SEO', excerpt: 'How to build consistent NAP citations across 50+ directories to boost your local search rankings.', date: '2026-08-10', readTime: '14 min' },
  { slug: 'google-reviews-seo-guide', title: 'Google Reviews and SEO: How Reviews Impact Local Rankings', category: 'Review Management', excerpt: 'How Google reviews impact local search rankings and how to generate more 5-star reviews for your business.', date: '2026-08-05', readTime: '11 min' },
  { slug: 'local-pack-ranking-guide', title: 'How to Rank in the Google Local Pack: A Step-by-Step Guide', category: 'GMB Optimization', excerpt: 'The Local Pack captures 44% of local search clicks. Here is exactly how to rank your business in the top 3.', date: '2026-07-28', readTime: '13 min' },
  { slug: 'gmb-suspension-recovery-guide', title: 'Google Business Profile Suspended? Here is How to Recover', category: 'GMB Optimization', excerpt: 'A complete guide to diagnosing and recovering from a Google Business Profile suspension — get back on Google Maps fast.', date: '2026-07-20', readTime: '9 min' },
  { slug: 'multi-location-seo-guide', title: 'Multi-Location SEO: How to Rank Multiple Business Locations on Google', category: 'Local SEO', excerpt: 'How to manage and rank multiple business locations on Google Maps and local search with a scalable strategy.', date: '2026-07-15', readTime: '12 min' },
  { slug: 'local-landing-pages-guide', title: 'Local Landing Pages: How to Create Pages That Rank and Convert', category: 'Local SEO', excerpt: 'How to create SEO-optimized local landing pages that rank for city-based keywords and convert local visitors.', date: '2026-07-08', readTime: '8 min' },
  { slug: 'near-me-search-guide', title: 'Ranking for "Near Me" Searches: A Local SEO Strategy Guide', category: 'Local SEO', excerpt: 'How to rank your business for "near me" searches — the fastest-growing category of local search queries.', date: '2026-07-01', readTime: '10 min' },
];

export const BLOG_CATEGORIES = [
  'GMB Optimization', 'Local SEO', 'Google Maps SEO', 'Review Management', 'Case Studies',
];

export const JAIPUR_AREAS = [
  'Jagatpura', 'Malviya Nagar', 'Mansarovar', 'Vaishali Nagar', 'C-Scheme',
  'Raja Park', 'Tonk Road', 'Pratap Nagar', 'Sitapura', 'Ajmer Road',
];

export const WHY_CHOOSE_US = [
  { icon: MapPin, title: 'Local SEO Specialists', description: 'We specialize exclusively in Google Business Profile SEO and local SEO. This is all we do — and we do it better than any generalist agency.' },
  { icon: BarChart3, title: 'Data-Driven Results', description: 'We track your local rankings across Google Search, Maps, and the Local Pack — with monthly reports that show exactly how your investment is performing.' },
  { icon: Star, title: 'Review Generation Experts', description: 'Reviews are the #1 local ranking factor. We build review generation systems that consistently grow your Google reviews and boost local rankings.' },
  { icon: ShieldCheck, title: 'Google Policy Compliant', description: 'We follow Google\'s guidelines strictly. No black-hat tactics, no fake reviews, no policy violations that risk your profile being suspended.' },
  { icon: Building, title: 'Multi-Location Experience', description: 'From single-location shops to multi-location chains, we scale our local SEO to match your business — ranking every location in its market.' },
  { icon: TrendingUp, title: 'Proven Local Results', description: 'Our clients have achieved #1 Google Maps rankings, 200+ Google reviews, and 300-800% increases in map views and local traffic.' },
];

export const PROCESS_STEPS = [
  { icon: FileSearch, title: 'Local SEO Audit', description: 'We audit your Google Business Profile, local citations, reviews, and website to identify what is holding back your local rankings.' },
  { icon: MapPin, title: 'GMB Optimization', description: 'We fully optimize your Google Business Profile — categories, description, services, photos, posts, and Q&A — for maximum local visibility.' },
  { icon: Bookmark, title: 'Citation Building', description: 'We build consistent NAP citations across 50+ local directories and platforms to strengthen your local search presence.' },
  { icon: Star, title: 'Review Generation', description: 'We implement a review generation system and manage responses to build a review profile that boosts rankings and trust.' },
  { icon: FileText, title: 'Local Content', description: 'We create local landing pages and content targeting city-based keywords to rank your website for local searches.' },
  { icon: BarChart3, title: 'Tracking & Reporting', description: 'We track your local rankings and provide detailed monthly reports with progress, competitor comparisons, and recommendations.' },
];

export const TRUST_INDICATORS = [
  { icon: MapPin, label: 'GMB Optimization' },
  { icon: Search, label: 'Local SEO' },
  { icon: Navigation, label: 'Google Maps SEO' },
  { icon: Bookmark, label: 'Citation Building' },
  { icon: Star, label: 'Review Management' },
  { icon: BarChart3, label: 'Rank Tracking' },
];

export const AUDIT_FEATURES = [
  'Google Business Profile audit', 'Local citation audit', 'NAP consistency check', 'Review profile analysis',
  'Local keyword ranking check', 'Competitor local SEO analysis', 'Google Maps ranking check', 'On-page local SEO audit', 'Action plan report',
];

export { Phone, MessageCircle, ArrowRight, CheckCircle2, Activity, ShieldCheck, Zap, Lightbulb, Building };
