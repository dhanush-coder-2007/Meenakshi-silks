// Mock Data for Meenakshi Silks clothing brand

export const CATEGORIES = [
  {
    id: "sarees",
    name: "Sarees",
    description: "Elegant silk, linen, organza, and handloom sarees representing rich Indian heritage.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "kurtis",
    name: "Kurtis",
    description: "Premium casual and semi-formal kurtis featuring contemporary handblock prints.",
    image: "https://images.unsplash.com/photo-1608748010899-18f300247112?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "dresses",
    name: "Dresses",
    description: "Handloomed cotton and silk long dresses combining ethnic designs with modern silhouettes.",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "lehengas",
    name: "Lehengas",
    description: "Royal bridal and festive lehengas with intricate zari embroidery and handwork.",
    image: "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "tops",
    name: "Tops & Tunics",
    description: "Elegant silk crop tops and traditional short tunics perfect for fusion ensembles.",
    image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "ethnic",
    name: "Ethnic Wear",
    description: "Traditional jackets, draped skirts, and luxury coordinates tailored for festive events.",
    image: "https://images.unsplash.com/photo-1631857455684-a54a2f03665f?auto=format&fit=crop&w=600&q=80"
  }
];

export const PRODUCTS = [
  {
    id: "saree-kanjeevaram-1",
    name: "Swarna Mayuri Kanjeevaram Silk Saree",
    category: "sarees",
    subCategory: "Kanjeevaram",
    price: 32500,
    discountPrice: 28500,
    rating: 4.9,
    reviewCount: 48,
    isFeatured: true,
    isNew: true,
    description: "An exquisite handwoven pure mulberry silk Kanjeevaram saree in royal crimson red. Featuring a broad gold zari border depicting peacock motifs (Mayuri) and an elaborate pallu woven in pure silver and gold zari threads.",
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1610030470298-dfdf935cbb61?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      "Fabric": "100% Pure Mulberry Silk",
      "Zari Type": "Pure Gold & Silver Zari",
      "Weaving Technique": "Handwoven Double Warp (Korvai)",
      "Origin": "Kanchipuram, Tamil Nadu",
      "Care": "Dry Clean Only. Wrap in muslin cloth when storing.",
      "Blouse Piece": "Included (Unstitched, matching crimson red, 80cm)"
    },
    stock: 5,
    reviews: [
      {
        id: "r1",
        user: "Aishwarya R.",
        rating: 5,
        date: "2026-07-15",
        comment: "Absolutely stunning! The sheen of the silk and the weight of the zari are exceptional. Wore it for my sister's wedding and received endless compliments."
      },
      {
        id: "r2",
        user: "Priya M.",
        rating: 4.8,
        date: "2026-08-01",
        comment: "The crimson color is extremely rich. The handloom craftsmanship is evident in the neat borders. High-quality purchase!"
      }
    ]
  },
  {
    id: "saree-banarasi-2",
    name: "Varanasi Kadwa Brocade Banarasi Saree",
    category: "sarees",
    subCategory: "Banarasi",
    price: 45000,
    discountPrice: 39500,
    rating: 4.9,
    reviewCount: 32,
    isFeatured: true,
    isNew: false,
    description: "A heritage masterpiece handwoven in Varanasi using the classic Kadwa technique. Crafted from pure georgette silk with dense gold brocade jaal, royal emerald motifs, and an antique gold zari pallu.",
    images: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      "Fabric": "Pure Georgette Silk",
      "Zari Type": "Antique Gold Zari",
      "Weaving Technique": "Kadwa (Individual motif weaving)",
      "Origin": "Varanasi, Uttar Pradesh",
      "Care": "Dry Clean Only. Avoid spray deodorants directly on the zari.",
      "Blouse Piece": "Included (Unstitched, matching emerald green, 85cm)"
    },
    stock: 2,
    reviews: [
      {
        id: "r3",
        user: "Meera K.",
        rating: 5,
        date: "2026-06-20",
        comment: "A true heirloom piece. The georgette silk drapes like a dream and the gold jaal has a royal, muted luster rather than flashy shine."
      }
    ]
  },
  {
    id: "saree-linen-3",
    name: "Pastel Mint Handloom Linen Saree",
    category: "sarees",
    subCategory: "Linen",
    price: 8500,
    discountPrice: 6999,
    rating: 4.6,
    reviewCount: 22,
    isFeatured: false,
    isNew: true,
    description: "A modern summer classic, woven from fine handspun organic linen. In a calming pastel mint green, detailed with silver zari borders and playful tassels at the pallu's end.",
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      "Fabric": "100% Handspun Linen",
      "Zari Type": "Tested Silver Zari",
      "Weaving Technique": "Handloom Plain Weave",
      "Origin": "Bhagalpur, Bihar",
      "Care": "Gentle hand wash with mild shampoo or Dry Clean.",
      "Blouse Piece": "Included (Unstitched, contrasting silver grey, 80cm)"
    },
    stock: 12,
    reviews: [
      {
        id: "r4",
        user: "Sneha S.",
        rating: 4.5,
        date: "2026-08-10",
        comment: "Very lightweight and breathable, perfect for morning functions or office wear. Saree drape is easy."
      }
    ]
  },
  {
    id: "saree-organza-4",
    name: "Gulbahar Handpainted Organza Saree",
    category: "sarees",
    subCategory: "Organza",
    price: 15500,
    discountPrice: null,
    rating: 4.7,
    reviewCount: 15,
    isFeatured: false,
    isNew: true,
    description: "Sheer sophistication. Made from premium glass organza in ivory white, featuring delicate handpainted rose pink floral patterns and finished with a fine scalloped hand-embroidered border.",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      "Fabric": "Premium Silk Organza",
      "Zari Type": "None (Scallop embroidery)",
      "Weaving Technique": "Handpainted & Machine Embroidered Scallops",
      "Origin": "Jaipur, Rajasthan",
      "Care": "Dry Clean Only. Store flat, do not hang.",
      "Blouse Piece": "Included (Stitched designer blouse, size M/L adjustable)"
    },
    stock: 4,
    reviews: [
      {
        id: "r5",
        user: "Diya G.",
        rating: 5,
        date: "2026-08-18",
        comment: "So delicate and elegant! The handpainted flowers look like a watercolor painting. Highly recommend Meenakshi Silks."
      }
    ]
  },
  {
    id: "lehenga-velvet-1",
    name: "Maharani Royal Velvet Bridal Lehenga",
    category: "lehengas",
    subCategory: "Bridal",
    price: 88000,
    discountPrice: 79000,
    rating: 5.0,
    reviewCount: 12,
    isFeatured: true,
    isNew: true,
    description: "Make a royal entry on your wedding day. This custom-weight deep wine velvet lehenga features heavy zardosi hand embroidery, dabka work, and semi-precious stones. Includes two double-layered net dupattas in champagne gold and crimson red.",
    images: [
      "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      "Fabric": "Premium Micro-Velvet (Lehenga & Blouse), Premium Net (Dupattas)",
      "Embroidery": "Handcrafted Zardosi, Dabka, and Stone-work",
      "Sizing": "Semi-stitched (Waist expandable up to 42 inches)",
      "Set includes": "Lehenga Skirt, Unstitched Blouse Piece, 2 Dupattas",
      "Care": "Professional Dry Clean Only. Keep in cloth storage bags."
    },
    stock: 1,
    reviews: [
      {
        id: "r6",
        user: "Kriti S.",
        rating: 5,
        date: "2026-05-30",
        comment: "This lehenga is majestic! It feels heavy and luxurious, exactly like a royal family heirloom. The double dupattas complete the grand look. Meenakshi Silks customization team did a great job pre-fitting."
      }
    ]
  },
  {
    id: "lehenga-georgette-2",
    name: "Shabnam Mirror Work Georgette Lehenga",
    category: "lehengas",
    subCategory: "Festive",
    price: 24500,
    discountPrice: 19999,
    rating: 4.8,
    reviewCount: 19,
    isFeatured: false,
    isNew: false,
    description: "Dazzle in night festivities with our mirror-work lehenga. Tailored from fine georgette in sunset mustard, embroidered with thousands of tiny real mirrors and gold threads. Complemented with a matching georgette dupatta.",
    images: [
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      "Fabric": "Premium Faux Georgette, Santoon lining",
      "Embroidery": "Real Foil Mirror Work & Resham Embroidery",
      "Sizing": "Semi-stitched (Skirt length 42, waist up to 40)",
      "Care": "Dry Clean Only. Handle mirrors with care.",
      "Blouse Piece": "Unstitched matching embroidered georgette"
    },
    stock: 8,
    reviews: [
      {
        id: "r7",
        user: "Rhea P.",
        rating: 4.7,
        date: "2026-07-28",
        comment: "Perfect for sangeet! Under the lights, the mirrors shine beautifully. The mustard color is very vibrant."
      }
    ]
  },
  {
    id: "salwar-anarkali-1",
    name: "Gulnar Royal Silk Anarkali Suit",
    category: "salwars",
    subCategory: "Anarkali",
    price: 18500,
    discountPrice: 15500,
    rating: 4.8,
    reviewCount: 26,
    isFeatured: true,
    isNew: false,
    description: "A timeless 24-kali flared Anarkali suit in deep royal blue silk, adorned with intricate Gota Patti handwork around the neckline, sleeves, and hem. Pairs with matching silk churidar pants and a sheer organza dupatta with gold borders.",
    images: [
      "https://images.unsplash.com/photo-1631857455684-a54a2f03665f?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      "Fabric": "Raw Silk Kurta & Pants, Silk Organza Dupatta",
      "Work": "Gota Patti, Zardozi border panels",
      "Origin": "Lucknow, Uttar Pradesh",
      "Fit": "Semi-fitted (Includes margins for custom adjustments)",
      "Care": "Dry Clean Only. Keep in a dry, dark wardrobe."
    },
    stock: 6,
    reviews: [
      {
        id: "r8",
        user: "Simran J.",
        rating: 5,
        date: "2026-07-02",
        comment: "The flare is majestic! The raw silk holds the shape perfectly. Beautiful color contrast with the dupatta."
      }
    ]
  },
  {
    id: "kurti-handblock-1",
    name: "Kashmiri Kashida Embroidered Kurti",
    category: "kurtis",
    subCategory: "Embroidered",
    price: 5200,
    discountPrice: 4200,
    rating: 4.5,
    reviewCount: 35,
    isFeatured: false,
    isNew: false,
    description: "Add a touch of daily luxury with our comfort-fit kurti. Made of high-grade silk blend and hand-embroidered with classic Kashmiri Kashida chain-stitch floral patterns in a vibrant multi-color scheme on black background.",
    images: [
      "https://images.unsplash.com/photo-1608748010899-18f300247112?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      "Fabric": "Modal Silk Blend",
      "Embroidery": "Handmade Kashida Aari work",
      "Style": "A-line comfort fit",
      "Care": "Gentle handwash separately with liquid detergent.",
      "Length": "44 inches"
    },
    stock: 15,
    reviews: [
      {
        id: "r9",
        user: "Rupali D.",
        rating: 4,
        date: "2026-08-11",
        comment: "Excellent embroidery quality. The fabric feels very soft on the skin. Looks good with simple white palazzo."
      }
    ]
  },
  {
    id: "men-sherwani-1",
    name: "Royal Ivory Silk Wedding Sherwani",
    category: "men",
    subCategory: "Sherwani",
    price: 55000,
    discountPrice: 48000,
    rating: 4.8,
    reviewCount: 14,
    isFeatured: true,
    isNew: true,
    description: "Dress like royalty. A premium ivory silk sherwani featuring intricate gold zari hand embroidery, styled with a matching churidar, pocket square, and an elegant safa shawl.",
    images: [
      "https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      "Fabric": "Banarasi Art Silk",
      "Embroidery": "Handmade Zardozi work",
      "Sizing": "Standard fit (chest size 38-44)",
      "Origin": "Varanasi, Uttar Pradesh",
      "Care": "Dry Clean Only",
      "Set includes": "Sherwani jacket, Churidar pants, Shawl"
    },
    stock: 3,
    reviews: []
  },
  {
    id: "men-kurta-2",
    name: "Classic Mustard Silk Kurta Pyjama",
    category: "men",
    subCategory: "Kurta Pyjama",
    price: 9500,
    discountPrice: 7999,
    rating: 4.7,
    reviewCount: 21,
    isFeatured: false,
    isNew: false,
    description: "An elegant mustard-coloured pure silk kurta with subtle embroidery along the collar and placket. Pairs beautifully with cotton-silk white pyjama pants.",
    images: [
      "https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      "Fabric": "Raw Silk blend",
      "Style": "Regular fit Kurta",
      "Length": "Knee-length",
      "Origin": "Jaipur, Rajasthan",
      "Care": "Dry Clean Recommended"
    },
    stock: 9,
    reviews: []
  },
  {
    id: "kids-lehenga-1",
    name: "Lilac Floral Girls Lehenga Choli",
    category: "kids",
    subCategory: "Lehenga Choli",
    price: 7500,
    discountPrice: 5999,
    rating: 4.6,
    reviewCount: 18,
    isFeatured: true,
    isNew: true,
    description: "A gorgeous lilac shade festive Lehenga Choli for young girls. Made of comfortable soft net and cotton lining with designer floral print details.",
    images: [
      "https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      "Fabric": "Soft Net, Cotton lining",
      "Style": "Girls Lehenga set",
      "Age group": "4 to 10 years",
      "Care": "Gentle handwash separately"
    },
    stock: 5,
    reviews: []
  },
  {
    id: "women-top-1",
    name: "Aahana Brocade Silk Crop Top",
    category: "tops",
    subCategory: "Tops",
    price: 5200,
    discountPrice: 4500,
    rating: 4.8,
    reviewCount: 22,
    isFeatured: true,
    isNew: true,
    description: "A luxury crop top fashioned from gold Banarasi brocade silk. Designed with a clean halter neck and dynamic side zip detailing, perfect for wedding skirts or pairing with high-waisted linen trousers.",
    images: [
      "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      "Fabric": "Banarasi Brocade Silk",
      "Work": "Metallic Zari weaving",
      "Style": "Cropped Halter neck",
      "Care": "Dry Clean Recommended"
    },
    stock: 10,
    reviews: []
  },
  {
    id: "women-dress-1",
    name: "Prisha Handloom Cotton Tiered Dress",
    category: "dresses",
    subCategory: "Dresses",
    price: 9800,
    discountPrice: 8500,
    rating: 4.7,
    reviewCount: 16,
    isFeatured: true,
    isNew: false,
    description: "An effortless flared ethnic dress crafted from organic handspun cotton. Highlighted with cascading panels, silver foil detailing, and styled with a cotton slip lining.",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      "Fabric": "100% Khadi Cotton",
      "Style": "Flared tiered dress",
      "Length": "Ankle-length",
      "Care": "Gentle hand wash separately in cold water"
    },
    stock: 14,
    reviews: []
  },
  {
    id: "women-ethnic-1",
    name: "Gulbahar Embroidered Silk Coordinate Set",
    category: "ethnic",
    subCategory: "Ethnic Wear",
    price: 24500,
    discountPrice: null,
    rating: 4.9,
    reviewCount: 9,
    isFeatured: false,
    isNew: true,
    description: "Modern elegance. A pure silk coordinate set featuring a longline embroidered ethnic jacket, matched with wide-leg draped crepe silk trousers and a hand-detailed inner top.",
    images: [
      "https://images.unsplash.com/photo-1631857455684-a54a2f03665f?auto=format&fit=crop&w=800&q=80"
    ],
    specifications: {
      "Fabric": "Crepe & Mulberry Silk",
      "Embroidery": "Silk thread Zardozi and sequin embellishments",
      "Style": "3-piece set (Jacket, Top, Trouser)",
      "Care": "Dry Clean Only"
    },
    stock: 4,
    reviews: []
  }
];

// Mock Order Records for Admin Dashboard simulation
export const MOCK_ORDERS = [
  {
    id: "MS-2026-9041",
    customer: {
      name: "Radhika Iyer",
      email: "radhika.iyer@gmail.com",
      phone: "+91 98765 43210",
      address: "Flat 402, Royal Residency, Indiranagar, Bengaluru - 560038"
    },
    items: [
      {
        productId: "saree-kanjeevaram-1",
        name: "Swarna Mayuri Kanjeevaram Silk Saree",
        price: 28500,
        quantity: 1
      }
    ],
    totalAmount: 28500,
    paymentMethod: "UPI (Google Pay)",
    status: "Delivered",
    orderDate: "2026-08-18T14:32:00Z"
  },
  {
    id: "MS-2026-9042",
    customer: {
      name: "Meenakshi Sharma",
      email: "meena.sharma@yahoo.com",
      phone: "+91 91234 56789",
      address: "12, Shanti Kunj, Near Civil Lines, Jaipur - 302001"
    },
    items: [
      {
        productId: "kurti-handblock-1",
        name: "Kashmiri Kashida Embroidered Kurti",
        price: 4200,
        quantity: 2
      }
    ],
    totalAmount: 8400,
    paymentMethod: "Credit Card (Visa)",
    status: "Shipped",
    orderDate: "2026-08-20T09:15:00Z"
  },
  {
    id: "MS-2026-9043",
    customer: {
      name: "Tanya Sen",
      email: "tanya.sen@outlook.com",
      phone: "+91 99887 76655",
      address: "Penthouse C, Regency Vista, Salt Lake, Kolkata - 700091"
    },
    items: [
      {
        productId: "lehenga-velvet-1",
        name: "Maharani Royal Velvet Bridal Lehenga",
        price: 79000,
        quantity: 1
      }
    ],
    totalAmount: 79000,
    paymentMethod: "Net Banking (HDFC)",
    status: "Pending",
    orderDate: "2026-08-21T18:45:00Z"
  }
];

// Mock Analytics for Admin Dashboard
export const ANALYTICS_DATA = {
  summary: {
    totalRevenue: 345600,
    totalSalesCount: 145,
    averageOrderValue: 2383,
    activeSubscribers: 1204
  },
  monthlyRevenue: [
    { month: "Jan", sales: 180000, orders: 85 },
    { month: "Feb", sales: 210000, orders: 98 },
    { month: "Mar", sales: 195000, orders: 90 },
    { month: "Apr", sales: 240000, orders: 110 },
    { month: "May", sales: 290000, orders: 130 },
    { month: "Jun", sales: 310000, orders: 135 },
    { month: "Jul", sales: 360000, orders: 155 },
    { month: "Aug", sales: 345600, orders: 145 }
  ],
  categoryShares: [
    { name: "Sarees", percentage: 55, color: "#600010" },
    { name: "Lehengas", percentage: 25, color: "#d4af37" },
    { name: "Salwar Suits", percentage: 12, color: "#0b3c37" },
    { name: "Kurtis", percentage: 8, color: "#722f37" }
  ]
};
