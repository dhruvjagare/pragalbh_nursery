export type PlantCategory =
  | 'Indoor Plants'
  | 'Outdoor Plants'
  | 'Flowering Plants'
  | 'Foliage Plants'
  | 'Trees'
  | 'Succulents'
  | 'Terrariums';

export interface PlantProduct {
  id: string;
  slug: string;
  name: string;
  botanicalName: string;
  category: PlantCategory;
  shortDescription: string;
  description: string;
  price: number;
  availability: 'In Stock' | 'Seasonal / On Enquiry' | 'Limited Stock';
  isGiftable?: boolean;
  potIncluded?: string;
  images: string[];
  care: {
    watering: string;
    sunlight: string;
    soil: string;
    difficulty: 'Easy' | 'Moderate' | 'Low Maintenance';
    growthInfo: string;
    instructions: string[];
  };
}

export interface ProjectImage {
  src: string;
  caption: string;
  stage?: 'Before' | 'After' | 'Completed';
}

export interface BeforeAfterPair {
  label: string;
  beforeImage: string;
  afterImage: string;
  beforeCaption: string;
  afterCaption: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  location: string;
  serviceType: string;
  category:
    | 'Landscaping'
    | 'Maintenance'
    | 'Terrace Garden'
    | 'Forest & Institutional'
    | 'Residential'
    | 'Commercial & Resort';
  summary: string;
  description: string;
  scopeHighlights: string[];
  coverImage: string;
  beforeAfterPairs: BeforeAfterPair[];
  gallery: ProjectImage[];
}

export interface ServiceDetailItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Core Services' | 'Specialized Concepts';
  tagline: string;
  description: string;
  coverImage: string;
  gallery?: string[];
  stagesOrFeatures: {
    title: string;
    points: string[];
  }[];
}

export interface CartItem {
  plant: PlantProduct;
  quantity: number;
}
