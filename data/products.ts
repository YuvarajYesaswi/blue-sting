export interface ProductStat {
  label: string;
  val: string;
}

export interface ProductSection {
  title: string;
  subtitle: string;
}

export interface Product {
  id: string;
  name: string;
  subName: string;
  price: string;
  description: string;
  folderPath: string;
  themeColor: string;
  gradient: string;
  features: string[];
  stats: ProductStat[];
  sections: {
    section1: ProductSection;
    section2: ProductSection;
    section3: ProductSection;
    section4: ProductSection;
  };
  details: {
    powerFormula: {
      title: string;
      description: string;
    };
    freshness: {
      title: string;
      description: string;
    };
  };
  buy: {
    price: string;
    unit: string;
    processingParams: string[];
    deliveryPromise: string;
    returnPolicy: string;
  };
}

export const products: Product[] = [
  {
    id: "electric-blue",
    name: "Blue Sting Original",
    subName: "Unleash the charge.",
    price: "₹50",
    description: "High Energy - Electrifying Taste - Instant Boost",
    folderPath: "/images",
    themeColor: "#00BFFF",
    gradient: "linear-gradient(135deg, #020024 0%, #001F3F 50%, #00BFFF 100%)",
    features: ["Instant Energy", "Electro Boost", "High Performance"],
    stats: [
      { label: "Energy", val: "100%" },
      { label: "Charge", val: "MAX" },
      { label: "Sugar Rush", val: "FAST" }
    ],
    sections: {
      section1: { title: "Blue Sting.", subtitle: "Unleash the charge." },
      section2: { title: "Lightning in a bottle.", subtitle: "A bold electric burst designed for speed, focus, and unstoppable energy." },
      section3: { title: "Instant performance.", subtitle: "Made for late nights, hard workouts, and intense gaming sessions." },
      section4: { title: "Fuel the extraordinary.", subtitle: "Push beyond limits." }
    },
    details: {
      powerFormula: {
        title: "The Power Formula",
        description: "Blue Sting delivers an electrifying blend of flavor and performance. Crafted for those who never slow down, every sip provides a cooling burst of energy inspired by speed, power, and futuristic intensity."
      },
      freshness: {
        title: "Cold Charged",
        description: "Engineered for maximum refreshment. Every can is sealed for freshness, preserving the intense fizz, cooling sensation, and premium energy profile."
      }
    },
    buy: {
      price: "₹50",
      unit: "per can",
      processingParams: ["Electro Charged", "Maximum Energy", "Ice Cold"],
      deliveryPromise: "Fast delivery available across metro cities.",
      returnPolicy: "Not satisfied? Easy replacement guaranteed."
    }
  },
  {
    id: "nano-banana",
    name: "Blue Sting Nano Banana",
    subName: "Energy × Banana Smoothness.",
    price: "₹50",
    description: "Smooth Energy - Bold Fusion - Tropical Boost",
    folderPath: "/images",
    themeColor: "#E0FF00",
    gradient: "linear-gradient(135deg, #020024 0%, #303300 50%, #E0FF00 100%)",
    features: ["Smooth Energy", "Nano Boost", "Endurance"],
    stats: [
      { label: "Energy", val: "90%" },
      { label: "Focus", val: "ULTRA" },
      { label: "Smoothness", val: "MAX" }
    ],
    sections: {
      section1: { title: "Nano Banana.", subtitle: "Energy meets smoothness." },
      section2: { title: "Tropical shockwave.", subtitle: "A futuristic blend of tropical banana and electrifying energy." },
      section3: { title: "Sustained focus.", subtitle: "Designed to keep you in the zone, longer." },
      section4: { title: "Defy gravity.", subtitle: "A flavor that elevates your senses." }
    },
    details: {
      powerFormula: {
        title: "The Nano Formula",
        description: "A revolutionary blend that perfectly balances the aggressive boost of an energy drink with the smooth, tropical finish of banana. Designed for endurance and long-lasting focus."
      },
      freshness: {
        title: "Tropical Sealed",
        description: "Sealed tight to keep the tropical aroma and smooth carbonation completely intact until the moment you pop the tab."
      }
    },
    buy: {
      price: "₹50",
      unit: "per can",
      processingParams: ["Smooth Charged", "Endurance Energy", "Chilled"],
      deliveryPromise: "Fast delivery available across metro cities.",
      returnPolicy: "Not satisfied? Easy replacement guaranteed."
    }
  },
  {
    id: "ice-rush",
    name: "Blue Sting Ice Rush",
    subName: "Cooling energy blast.",
    price: "₹55",
    description: "Frozen Energy - Minty Fresh - Zero Crash",
    folderPath: "/images",
    themeColor: "#C0C0C0",
    gradient: "linear-gradient(135deg, #001F3F 0%, #0052D4 50%, #C0C0C0 100%)",
    features: ["Zero Sugar", "Ice Blast", "Mental Clarity"],
    stats: [
      { label: "Energy", val: "100%" },
      { label: "Chill", val: "FROZEN" },
      { label: "Clarity", val: "SHARP" }
    ],
    sections: {
      section1: { title: "Ice Rush.", subtitle: "Cooling energy blast." },
      section2: { title: "Sub-zero charge.", subtitle: "A silver bullet of icy refreshment that wakes up every nerve." },
      section3: { title: "Laser focus.", subtitle: "Clear your mind with an intensely crisp finish." },
      section4: { title: "Stay frosty.", subtitle: "Under pressure." }
    },
    details: {
      powerFormula: {
        title: "The Ice Formula",
        description: "A meticulously engineered sugar-free blend featuring cooling mint and citrus notes. It delivers a sharp, clean rush of energy without the crash."
      },
      freshness: {
        title: "Cryo Sealed",
        description: "Bottled at sub-zero temperatures. The icy carbonation is locked in, ready to unleash a freezing blast of refreshment."
      }
    },
    buy: {
      price: "₹55",
      unit: "per can",
      processingParams: ["Cryo Charged", "Clean Energy", "Frosty"],
      deliveryPromise: "Fast delivery available across metro cities.",
      returnPolicy: "Not satisfied? Easy replacement guaranteed."
    }
  }
];
