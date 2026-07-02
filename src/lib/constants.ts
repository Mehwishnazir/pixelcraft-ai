export const APP_NAME = "PixelCraft AI";

export const PLANS = {
  free: {
    name: "Free",
    price: 0,
    yearlyPrice: 0,
    dailyLimit: 10,
    features: [
      "10 generations per day",
      "Background Remover access",
      "Standard quality",
      "Community support",
    ],
  },
  pro: {
    name: "Pro",
    price: 9.99,
    yearlyPrice: 99.99,
    dailyLimit: 100,
    features: [
      "100 generations per day",
      "All AI tools access",
      "HD quality output",
      "Priority processing",
      "Email support",
    ],
  },
  unlimited: {
    name: "Unlimited",
    price: 19.99,
    yearlyPrice: 199.99,
    dailyLimit: Infinity,
    features: [
      "Unlimited generations",
      "All AI tools access",
      "4K quality output",
      "Fastest processing",
      "Priority support",
      "API access (coming soon)",
    ],
  },
} as const;

export type PlanType = keyof typeof PLANS;

export const TOOLS = [
  {
    id: "image-generator",
    name: "AI Image Generator",
    description: "Create stunning images from text prompts using advanced AI",
    icon: "ImageIcon",
    href: "/tools/image-generator",
    available: false,
  },
  {
    id: "background-remover",
    name: "Background Remover",
    description: "Remove backgrounds from photos instantly with one click",
    icon: "Scissors",
    href: "/tools/background-remover",
    available: true,
  },
  {
    id: "upscaler",
    name: "AI Upscaler",
    description: "Enhance and upscale images to higher resolution",
    icon: "Maximize2",
    href: "/tools/upscaler",
    available: false,
  },
  {
    id: "art-generator",
    name: "AI Art Generator",
    description: "Transform ideas into beautiful digital artwork",
    icon: "Palette",
    href: "/tools/art-generator",
    available: false,
  },
  {
    id: "logo-maker",
    name: "Logo Maker",
    description: "Design professional logos for your brand in seconds",
    icon: "Hexagon",
    href: "/tools/logo-maker",
    available: false,
  },
  {
    id: "face-swap",
    name: "Face Swap",
    description: "Swap faces in photos with realistic AI results",
    icon: "Users",
    href: "/tools/face-swap",
    available: false,
  },
] as const;

export const STATS = [
  { label: "Images Created", value: "2M+" },
  { label: "Happy Users", value: "150K+" },
  { label: "Tools Available", value: "6" },
  { label: "Avg. Rating", value: "4.9★" },
];

export const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    role: "Content Creator",
    avatar: "PS",
    text: "Background Remover ne mera kaam itna easy kar diya! Social media posts ab minutes mein ready hote hain.",
    rating: 5,
  },
  {
    name: "Ahmed Khan",
    role: "E-commerce Seller",
    avatar: "AK",
    text: "Product photos ke liye perfect tool hai. Professional results bina Photoshop ke!",
    rating: 5,
  },
  {
    name: "Sarah Johnson",
    role: "Graphic Designer",
    avatar: "SJ",
    text: "The quality is incredible. PixelCraft AI has become an essential part of my workflow.",
    rating: 5,
  },
  {
    name: "Rahul Verma",
    role: "Startup Founder",
    avatar: "RV",
    text: "Pro plan bilkul worth it hai. Unlimited generations se humari team bahut productive ho gayi.",
    rating: 5,
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Lightning Fast",
    description: "Get results in seconds, not minutes. Our optimized AI pipeline delivers instant output.",
    icon: "Zap",
  },
  {
    title: "Privacy First",
    description: "Your images are processed securely and deleted after 24 hours. We never store your data.",
    icon: "Shield",
  },
  {
    title: "Affordable Plans",
    description: "Start free with 10 daily generations. Upgrade only when you need more power.",
    icon: "Wallet",
  },
  {
    title: "Easy to Use",
    description: "No technical skills needed. Upload, click, download — it's that simple!",
    icon: "Sparkles",
  },
];

export const COMING_SOON_MESSAGE = "Coming Soon";
