export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  images: string[];
  category: string;
  inStock: boolean;
  prime: boolean;
  description: string;
  specs: {
    [key: string]: string;
  };
  features: string[];
  returnRate: number; // percentage
  durabilityScore: number; // 1-10
  reviewInsights?: {
    pros: string[];
    cons: string[];
    commonReturnReasons: string[];
  };
}

export const products: Product[] = [
  {
    id: "1",
    name: "Dell XPS 15 Laptop - 15.6\" OLED Display, Intel Core i7-13700H, 32GB RAM, 1TB SSD",
    brand: "Dell",
    price: 1899.99,
    originalPrice: 2299.99,
    rating: 4.6,
    reviewCount: 3847,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&h=600&fit=crop"
    ],
    category: "Laptops",
    inStock: true,
    prime: true,
    description: "Experience stunning visuals and powerful performance with the Dell XPS 15. Featuring a gorgeous OLED display and latest Intel processor, perfect for creators and professionals.",
    specs: {
      "Processor": "Intel Core i7-13700H (14 cores, up to 5.0GHz)",
      "RAM": "32GB DDR5",
      "Storage": "1TB PCIe NVMe SSD",
      "Display": "15.6\" OLED 3.5K (3456 x 2160) Touch Display",
      "Graphics": "NVIDIA GeForce RTX 4050 6GB GDDR6",
      "Battery": "86Wh, up to 10 hours",
      "Weight": "4.31 lbs (1.96 kg)",
      "Operating System": "Windows 11 Pro",
      "Ports": "2x Thunderbolt 4, 1x USB-C 3.2, SD card reader, 3.5mm jack",
      "Wireless": "Wi-Fi 6E, Bluetooth 5.2"
    },
    features: [
      "Premium aluminum chassis with carbon fiber palm rest",
      "99% DCI-P3 color gamut for professional color accuracy",
      "Killer Wi-Fi 6E for superior connectivity",
      "Studio-quality audio with quad speakers",
      "Windows Hello facial recognition",
      "Precision touchpad with gesture support"
    ],
    returnRate: 3.2,
    durabilityScore: 8.5,
    reviewInsights: {
      pros: ["Stunning OLED display quality", "Excellent build quality", "Great for creative work"],
      cons: ["Can get warm under heavy load", "Battery life varies with OLED usage", "Premium price point"],
      commonReturnReasons: ["Fan noise during intensive tasks", "Heavier than expected"]
    }
  },
  {
    id: "2",
    name: "MacBook Pro 16\" - Apple M3 Pro Chip, 36GB Unified Memory, 512GB SSD - Space Black",
    brand: "Apple",
    price: 2499.00,
    rating: 4.9,
    reviewCount: 5621,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1484788984921-03950022c9ef?w=800&h=600&fit=crop"
    ],
    category: "Laptops",
    inStock: true,
    prime: true,
    description: "The most powerful MacBook Pro ever. With the revolutionary M3 Pro chip, stunning Liquid Retina XDR display, and all-day battery life.",
    specs: {
      "Processor": "Apple M3 Pro chip (12-core CPU, 18-core GPU)",
      "RAM": "36GB Unified Memory",
      "Storage": "512GB SSD",
      "Display": "16.2\" Liquid Retina XDR (3456 x 2234)",
      "Graphics": "Integrated 18-core GPU",
      "Battery": "100Wh, up to 22 hours",
      "Weight": "4.7 lbs (2.14 kg)",
      "Operating System": "macOS Sonoma",
      "Ports": "3x Thunderbolt 4, HDMI, SDXC card slot, MagSafe 3, 3.5mm jack",
      "Wireless": "Wi-Fi 6E, Bluetooth 5.3"
    },
    features: [
      "Liquid Retina XDR display with 1000 nits sustained brightness",
      "1080p FaceTime HD camera with advanced image signal processor",
      "Six-speaker sound system with Spatial Audio",
      "Studio-quality three-mic array",
      "Magic Keyboard with Touch ID",
      "Force Touch trackpad"
    ],
    returnRate: 1.8,
    durabilityScore: 9.5,
    reviewInsights: {
      pros: ["Exceptional battery life", "Best-in-class display", "Silent operation", "Premium ecosystem integration"],
      cons: ["Limited to macOS", "Expensive", "Limited port selection"],
      commonReturnReasons: ["Switching back to Windows", "Price concerns"]
    }
  },
  {
    id: "3",
    name: "ASUS ROG Strix G16 Gaming Laptop - 16\" QHD 240Hz, Intel Core i9-13980HX, 32GB DDR5, 1TB SSD, RTX 4070",
    brand: "ASUS",
    price: 1799.99,
    originalPrice: 2199.99,
    rating: 4.7,
    reviewCount: 2134,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=800&h=600&fit=crop"
    ],
    category: "Laptops",
    inStock: true,
    prime: true,
    description: "Unleash your gaming potential with the ROG Strix G16. Featuring a blazing-fast 240Hz display and powerful RTX 4070 graphics for immersive gaming experiences.",
    specs: {
      "Processor": "Intel Core i9-13980HX (24 cores, up to 5.6GHz)",
      "RAM": "32GB DDR5-4800MHz",
      "Storage": "1TB PCIe 4.0 NVMe SSD",
      "Display": "16\" QHD (2560 x 1600) 240Hz, 3ms, 100% DCI-P3",
      "Graphics": "NVIDIA GeForce RTX 4070 8GB GDDR6",
      "Battery": "90Wh, up to 8 hours",
      "Weight": "5.51 lbs (2.5 kg)",
      "Operating System": "Windows 11 Home",
      "Ports": "1x Thunderbolt 4, 2x USB 3.2 Gen 2 Type-A, 1x USB 3.2 Type-C, HDMI 2.1, RJ45, 3.5mm jack",
      "Wireless": "Wi-Fi 6E, Bluetooth 5.3"
    },
    features: [
      "ROG Intelligent Cooling with liquid metal thermal compound",
      "RGB backlit keyboard with per-key customization",
      "Dolby Atmos audio with Smart Amp Technology",
      "MUX Switch with Advanced Optimus for better performance",
      "Aura Sync RGB lighting",
      "90Wh battery for extended gaming sessions"
    ],
    returnRate: 4.5,
    durabilityScore: 7.8,
    reviewInsights: {
      pros: ["Excellent gaming performance", "High refresh rate display", "RGB lighting customization", "Good cooling system"],
      cons: ["Heavy and bulky", "Loud fans", "Shorter battery life", "Gamer aesthetic not for everyone"],
      commonReturnReasons: ["Too heavy for portability", "Fan noise in quiet environments", "Battery doesn't last long"]
    }
  },
  {
    id: "4",
    name: "HP Envy 13 - 13.3\" 2.5K Touch Display, Intel Core i5-1335U, 16GB RAM, 512GB SSD - Natural Silver",
    brand: "HP",
    price: 899.99,
    originalPrice: 1099.99,
    rating: 4.4,
    reviewCount: 1876,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1602080858428-57174f9431cf?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&h=600&fit=crop"
    ],
    category: "Laptops",
    inStock: true,
    prime: true,
    description: "Sleek, powerful, and portable. The HP Envy 13 delivers premium performance in an ultra-thin design, perfect for professionals on the go.",
    specs: {
      "Processor": "Intel Core i5-1335U (10 cores, up to 4.6GHz)",
      "RAM": "16GB LPDDR4x-4266MHz",
      "Storage": "512GB PCIe NVMe SSD",
      "Display": "13.3\" 2.5K (2560 x 1600) IPS Touch Display",
      "Graphics": "Intel Iris Xe Graphics",
      "Battery": "66Wh, up to 14 hours",
      "Weight": "2.88 lbs (1.3 kg)",
      "Operating System": "Windows 11 Home",
      "Ports": "2x Thunderbolt 4, 1x USB Type-A, 3.5mm jack",
      "Wireless": "Wi-Fi 6E, Bluetooth 5.3"
    },
    features: [
      "Ultra-portable aluminum chassis",
      "Bang & Olufsen quad speakers",
      "HP QuickDrop for seamless file transfer",
      "5MP webcam with camera shutter",
      "Fingerprint reader for Windows Hello",
      "Fast charging: 50% in 30 minutes"
    ],
    returnRate: 5.7,
    durabilityScore: 7.2,
    reviewInsights: {
      pros: ["Very lightweight", "Good value for money", "Fast charging", "Nice display"],
      cons: ["Average battery life", "Build quality feels plasticky", "Limited upgrade options"],
      commonReturnReasons: ["Wanted more premium feel", "Battery life expectations not met"]
    }
  },
  {
    id: "5",
    name: "Lenovo ThinkPad X1 Carbon Gen 11 - 14\" WUXGA, Intel Core i7-1365U, 32GB RAM, 1TB SSD - Black",
    brand: "Lenovo",
    price: 1649.99,
    originalPrice: 1999.99,
    rating: 4.8,
    reviewCount: 4321,
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&h=600&fit=crop"
    ],
    category: "Laptops",
    inStock: true,
    prime: true,
    description: "The ultimate business laptop. Military-grade durability meets cutting-edge performance in the legendary ThinkPad X1 Carbon, now lighter and more powerful than ever.",
    specs: {
      "Processor": "Intel Core i7-1365U (10 cores, up to 5.2GHz)",
      "RAM": "32GB LPDDR5-6400MHz",
      "Storage": "1TB PCIe Gen 4 SSD",
      "Display": "14\" WUXGA (1920 x 1200) IPS Anti-glare",
      "Graphics": "Intel Iris Xe Graphics",
      "Battery": "57Wh, up to 16 hours",
      "Weight": "2.48 lbs (1.12 kg)",
      "Operating System": "Windows 11 Pro",
      "Ports": "2x Thunderbolt 4, 2x USB-A 3.2, HDMI 2.0, 3.5mm jack",
      "Wireless": "Wi-Fi 6E, Bluetooth 5.3, Optional 5G"
    },
    features: [
      "MIL-STD-810H military-grade durability",
      "Carbon fiber and magnesium construction",
      "TrackPoint pointing stick and glass touchpad",
      "Dolby Atmos Speaker System",
      "IR camera with Windows Hello and privacy shutter",
      "Rapid Charge: 80% in 60 minutes"
    ],
    returnRate: 2.1,
    durabilityScore: 9.2,
    reviewInsights: {
      pros: ["Military-grade durability", "Exceptional keyboard", "Long battery life", "Professional design", "Reliable performance"],
      cons: ["Conservative design", "Higher price", "Heavier than ultrabooks"],
      commonReturnReasons: ["Too business-focused for personal use", "Prefer lighter options"]
    }
  },
  {
    id: "6",
    name: "Microsoft Surface Laptop 5 - 13.5\" PixelSense Touch, Intel Core i7-1255U, 16GB RAM, 512GB SSD - Platinum",
    brand: "Microsoft",
    price: 1299.99,
    rating: 4.5,
    reviewCount: 2987,
    image: "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?w=500&h=500&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1629131726692-1accd0c53ce0?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1516389573391-5620a0263801?w=800&h=600&fit=crop"
    ],
    category: "Laptops",
    inStock: true,
    prime: false,
    description: "Sleek, elegant, and powerful. The Surface Laptop 5 combines premium design with exceptional performance for the modern professional.",
    specs: {
      "Processor": "Intel Core i7-1255U (10 cores, up to 4.7GHz)",
      "RAM": "16GB LPDDR5x",
      "Storage": "512GB PCIe SSD",
      "Display": "13.5\" PixelSense (2256 x 1504) 10-point multi-touch",
      "Graphics": "Intel Iris Xe Graphics",
      "Battery": "Up to 18 hours",
      "Weight": "2.8 lbs (1.27 kg)",
      "Operating System": "Windows 11 Home",
      "Ports": "1x Thunderbolt 4, 1x USB-A, 3.5mm jack, Surface Connect",
      "Wireless": "Wi-Fi 6, Bluetooth 5.1"
    },
    features: [
      "Alcantara fabric-covered keyboard deck",
      "PixelSense touchscreen with vivid colors",
      "Omnisonic speakers with Dolby Atmos",
      "720p HD f2.0 camera with Windows Hello",
      "Premium metal construction",
      "All-day battery life"
    ],
    returnRate: 4.2,
    durabilityScore: 7.6,
    reviewInsights: {
      pros: ["Beautiful design", "Great touchscreen", "Premium Alcantara keyboard", "Good battery life"],
      cons: ["Limited ports", "Not user-upgradeable", "Premium pricing", "Repair costs high"],
      commonReturnReasons: ["Need more ports", "Prefer traditional laptops", "Concerned about repairability"]
    }
  }
];
