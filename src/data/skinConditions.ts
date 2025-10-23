import { SkinCondition } from "@/types/skincare";

export const skinConditions: SkinCondition[] = [
  {
    id: "acne",
    title: "Acne",
    description: "Inflammatory skin condition characterized by pimples, blackheads, and cysts. Caused by clogged pores, bacteria, and excess oil production.",
    icon: "Droplets",
    products: [
      {
        name: "CeraVe Acne Foaming Cream Cleanser",
        description: "Benzoyl peroxide cleanser that clears acne and prevents new breakouts",
        link: "https://www.amazon.com/s?k=cerave+acne+foaming+cleanser",
        source: "Amazon"
      },
      {
        name: "La Roche-Posay Effaclar Duo",
        description: "Dual-action acne treatment with benzoyl peroxide and micro-exfoliating LHA",
        link: "https://www.amazon.com/s?k=la+roche+posay+effaclar+duo",
        source: "Amazon"
      },
      {
        name: "Paula's Choice 2% BHA Liquid Exfoliant",
        description: "Salicylic acid treatment that unclogs pores and reduces breakouts",
        link: "https://www.amazon.com/s?k=paulas+choice+bha+exfoliant",
        source: "Amazon"
      }
    ],
    homeRemedies: [
      "Apply tea tree oil diluted with carrier oil as a spot treatment",
      "Use honey masks for their antibacterial properties",
      "Apply aloe vera gel to reduce inflammation",
      "Green tea compress to reduce sebum production",
      "Ice cubes to reduce swelling and redness"
    ]
  },
  {
    id: "dry-skin",
    title: "Dry Skin",
    description: "Lack of moisture in the skin causing flaking, itching, and tightness. Can be due to environmental factors, aging, or skin conditions.",
    icon: "Wind",
    products: [
      {
        name: "CeraVe Moisturizing Cream",
        description: "Rich cream with ceramides and hyaluronic acid for long-lasting hydration",
        link: "https://www.amazon.com/s?k=cerave+moisturizing+cream",
        source: "Amazon"
      },
      {
        name: "Neutrogena Hydro Boost Water Gel",
        description: "Hyaluronic acid gel that locks in moisture without feeling heavy",
        link: "https://www.amazon.com/s?k=neutrogena+hydro+boost",
        source: "Amazon"
      },
      {
        name: "Eucerin Advanced Repair Lotion",
        description: "Intensive lotion that repairs very dry skin with ceramides",
        link: "https://www.amazon.com/s?k=eucerin+advanced+repair",
        source: "Amazon"
      }
    ],
    homeRemedies: [
      "Apply coconut oil before bedtime as an overnight moisturizer",
      "Use honey and yogurt masks for deep hydration",
      "Oatmeal baths to soothe and moisturize skin",
      "Avocado masks for rich moisturization",
      "Drink plenty of water and use a humidifier"
    ]
  },
  {
    id: "pimples",
    title: "Pimples",
    description: "Small pustules that form when pores become clogged with oil, dead skin cells, and bacteria. Part of acne but can occur individually.",
    icon: "CircleDot",
    products: [
      {
        name: "Mario Badescu Drying Lotion",
        description: "Overnight spot treatment that dries out pimples quickly",
        link: "https://www.amazon.com/s?k=mario+badescu+drying+lotion",
        source: "Amazon"
      },
      {
        name: "Differin Gel",
        description: "Adapalene gel that prevents and treats pimples",
        link: "https://www.amazon.com/s?k=differin+gel",
        source: "Amazon"
      },
      {
        name: "Mighty Patch Original",
        description: "Hydrocolloid patches that absorb pimple fluids overnight",
        link: "https://www.amazon.com/s?k=mighty+patch",
        source: "Amazon"
      }
    ],
    homeRemedies: [
      "Apply crushed aspirin paste to reduce inflammation",
      "Use witch hazel as a natural astringent",
      "Ice the pimple to reduce swelling",
      "Apply diluted apple cider vinegar as a toner",
      "Use turmeric and sandalwood paste as spot treatment"
    ]
  },
  {
    id: "dark-spots",
    title: "Dark Spots",
    description: "Hyperpigmentation caused by sun damage, acne scars, or aging. Appears as darker patches on the skin.",
    icon: "Circle",
    products: [
      {
        name: "The Ordinary Niacinamide 10% + Zinc 1%",
        description: "Serum that reduces dark spots and balances oil production",
        link: "https://www.amazon.com/s?k=the+ordinary+niacinamide",
        source: "Amazon"
      },
      {
        name: "Murad Rapid Age Spot Correcting Serum",
        description: "Hydroquinone-free serum that fades dark spots",
        link: "https://www.amazon.com/s?k=murad+age+spot+serum",
        source: "Amazon"
      },
      {
        name: "La Roche-Posay Mela-D Pigment Control",
        description: "Glycolic acid treatment that reduces hyperpigmentation",
        link: "https://www.amazon.com/s?k=la+roche+posay+mela+d",
        source: "Amazon"
      }
    ],
    homeRemedies: [
      "Apply lemon juice diluted with water (use only at night)",
      "Use potato slices to lighten dark spots naturally",
      "Aloe vera gel applied daily to fade pigmentation",
      "Vitamin E oil massage on affected areas",
      "Tomato pulp mask to reduce melanin production"
    ]
  },
  {
    id: "tan-removal",
    title: "Tan Removal",
    description: "Darkening of skin due to sun exposure. Occurs when melanin production increases as a protective response to UV rays.",
    icon: "Sun",
    products: [
      {
        name: "Neutrogena Bright Boost Gel Cream",
        description: "Neoglucosamine cream that brightens and evens skin tone",
        link: "https://www.amazon.com/s?k=neutrogena+bright+boost",
        source: "Amazon"
      },
      {
        name: "Kiehl's Clearly Corrective Dark Spot Solution",
        description: "Vitamin C serum that reduces tan and brightens skin",
        link: "https://www.amazon.com/s?k=kiehls+dark+spot+solution",
        source: "Amazon"
      },
      {
        name: "Olay Luminous Tone Perfecting Cream",
        description: "Niacinamide cream that fades tan and evens complexion",
        link: "https://www.amazon.com/s?k=olay+luminous+cream",
        source: "Amazon"
      }
    ],
    homeRemedies: [
      "Apply yogurt and turmeric paste for natural bleaching",
      "Papaya pulp mask to remove tan and exfoliate",
      "Cucumber and lemon juice face pack",
      "Gram flour (besan) with milk scrub",
      "Sandalwood and rosewater paste applied daily"
    ]
  },
  {
    id: "wrinkles",
    title: "Wrinkles",
    description: "Fine lines and creases that form in the skin due to aging, sun damage, and loss of collagen and elastin.",
    icon: "ScanLine",
    products: [
      {
        name: "RoC Retinol Correxion Deep Wrinkle Night Cream",
        description: "Retinol cream that reduces deep wrinkles and fine lines",
        link: "https://www.amazon.com/s?k=roc+retinol+wrinkle+cream",
        source: "Amazon"
      },
      {
        name: "Olay Regenerist Micro-Sculpting Cream",
        description: "Anti-aging cream with amino-peptides and vitamin B3",
        link: "https://www.amazon.com/s?k=olay+regenerist+cream",
        source: "Amazon"
      },
      {
        name: "Neutrogena Rapid Wrinkle Repair",
        description: "Retinol SA formula that accelerates wrinkle reduction",
        link: "https://www.amazon.com/s?k=neutrogena+rapid+wrinkle",
        source: "Amazon"
      }
    ],
    homeRemedies: [
      "Apply coconut oil or olive oil massage daily",
      "Egg white mask to tighten skin temporarily",
      "Banana and honey mask for moisturization",
      "Massage with vitamin E oil before bed",
      "Facial exercises and face yoga to tone muscles"
    ]
  },
  {
    id: "uneven-skin-tone",
    title: "Uneven Skin Tone",
    description: "Inconsistent skin color with patches of darker or lighter areas due to hyperpigmentation, sun damage, or scarring.",
    icon: "Palette",
    products: [
      {
        name: "Sunday Riley Good Genes",
        description: "Lactic acid treatment that exfoliates and evens skin tone",
        link: "https://www.amazon.com/s?k=sunday+riley+good+genes",
        source: "Amazon"
      },
      {
        name: "Clinique Even Better Clinical Dark Spot Corrector",
        description: "Vitamin C serum that targets uneven tone and dark spots",
        link: "https://www.amazon.com/s?k=clinique+even+better",
        source: "Amazon"
      },
      {
        name: "Glow Recipe Watermelon Glow Niacinamide Dew Drops",
        description: "Niacinamide serum that brightens and evens complexion",
        link: "https://www.amazon.com/s?k=glow+recipe+niacinamide",
        source: "Amazon"
      }
    ],
    homeRemedies: [
      "Regular exfoliation with sugar and honey scrub",
      "Orange peel powder with milk face pack",
      "Licorice extract applied to dark areas",
      "Papaya enzyme mask for gentle brightening",
      "Daily application of rosewater toner"
    ]
  },
  {
    id: "sunburn",
    title: "Sunburn",
    description: "Painful reddening and inflammation of skin caused by overexposure to UV rays. Can lead to peeling and long-term damage.",
    icon: "Flame",
    products: [
      {
        name: "Sun Bum Cool Down Aloe Gel",
        description: "Vitamin E enriched aloe gel that soothes sunburned skin",
        link: "https://www.amazon.com/s?k=sun+bum+aloe+gel",
        source: "Amazon"
      },
      {
        name: "Neutrogena Hydro Boost Gel-Cream",
        description: "Hyaluronic acid cream that hydrates sun-damaged skin",
        link: "https://www.amazon.com/s?k=neutrogena+hydro+boost+sunburn",
        source: "Amazon"
      },
      {
        name: "Eucerin Advanced Repair Lotion",
        description: "Ceramide-rich lotion that repairs sunburn damage",
        link: "https://www.amazon.com/s?k=eucerin+repair+sunburn",
        source: "Amazon"
      }
    ],
    homeRemedies: [
      "Apply cold aloe vera gel directly from the plant",
      "Cool milk compresses to reduce inflammation",
      "Oatmeal baths to soothe irritated skin",
      "Cucumber slices on affected areas",
      "Stay hydrated and apply cold yogurt masks"
    ]
  },
  {
    id: "open-pores",
    title: "Open Pores",
    description: "Enlarged pores that are more visible, often on the nose and cheeks. Caused by excess oil, aging, and loss of skin elasticity.",
    icon: "Grid3x3",
    products: [
      {
        name: "Paula's Choice Skin Perfecting 2% BHA Liquid",
        description: "Salicylic acid exfoliant that minimizes pore appearance",
        link: "https://www.amazon.com/s?k=paulas+choice+bha",
        source: "Amazon"
      },
      {
        name: "The Ordinary Niacinamide 10% + Zinc 1%",
        description: "Pore-minimizing serum that regulates sebum",
        link: "https://www.amazon.com/s?k=the+ordinary+niacinamide+pores",
        source: "Amazon"
      },
      {
        name: "Neutrogena Pore Refining Toner",
        description: "Alpha and beta hydroxy acid toner that tightens pores",
        link: "https://www.amazon.com/s?k=neutrogena+pore+toner",
        source: "Amazon"
      }
    ],
    homeRemedies: [
      "Ice cubes rubbed on skin to tighten pores temporarily",
      "Egg white mask to minimize pore appearance",
      "Apple cider vinegar toner diluted with water",
      "Baking soda and water paste as gentle exfoliant",
      "Tomato pulp applied to absorb excess oil"
    ]
  }
];
