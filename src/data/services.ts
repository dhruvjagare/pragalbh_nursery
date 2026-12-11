import { DOC_IMAGES } from '@/assets/documentImages';
import { NURSERY_GALLERY } from '@/assets/nurseryGalleryImages';
import { ServiceDetailItem } from '@/types';

export const SERVICES: ServiceDetailItem[] = [
  {
    id: 'landscaping',
    slug: 'landscaping',
    title: 'Landscaping',
    shortTitle: 'Landscaping',
    category: 'Core Services',
    tagline: 'From vital Soilscape foundations to verdant formal & informal landscapes.',
    description:
      'Pragalbh Nursery Garden & Farm Developers plans, designs, and develops land areas into formal and informal hard and soft landscapes. Beginning at the vital grass-root stage—Soilscape—our qualified senior horticulturists, skilled senior gardeners, and Malis transform terrace gardens, private farms, society gardens, housing colonies, bungalow schemes, private lands, and orchards.',
    coverImage: DOC_IMAGES.otherLandscapes[1],
    gallery: [
      DOC_IMAGES.otherLandscapes[1],
      NURSERY_GALLERY.commercialAvenueBorder,
      NURSERY_GALLERY.campusLawnAerial,
      NURSERY_GALLERY.soilscapeBedPrep,
      DOC_IMAGES.girirajDream.after,
      DOC_IMAGES.chetanDesai.after,
    ],
    stagesOrFeatures: [
      {
        title: '1. Conceptual Design',
        points: [
          'Meeting with the landscape architect to understand requirements and establish landscape character.',
          'Analyse existing site conditions and environmental factors.',
          'Prepare concept drawings and sketches for review and approval.',
        ],
      },
      {
        title: '2. Design Development',
        points: [
          'Landscape layouts with related schematic sections.',
          'Charting out trees, shrubs, and plants appropriate for the project for review and discussion.',
        ],
      },
      {
        title: '3. Construction Documentation',
        points: [
          'Dimensional site plan locating existing structures, exterior landscapes, access roads, and utility structures.',
          'Submission of Layout Plan, Concept Plan, Grading Plan, Lighting Plan, and Irrigation Plan.',
        ],
      },
      {
        title: '4. Execution & 5. Post Project',
        points: [
          'Full coordination, site supervision, drawing integrity review, and timely project completion.',
          'Post-project maintenance up to 3 months, technical & cultural operations, and Annual Maintenance Contract (AMC).',
        ],
      },
    ],
  },
  {
    id: 'garden-consultancy-maintenance',
    slug: 'garden-consultancy-maintenance',
    title: 'Garden Consultancy & Maintenance',
    shortTitle: 'Consultancy & Maintenance',
    category: 'Core Services',
    tagline: 'Structured Annual Maintenance Contracts, site assessments, and caretaker training.',
    description:
      'We provide consultancy services to individual gardens, farms, and plantations, while our Garden Maintenance Contract extends to hands-on recommendations and full horticultural executions—keeping lawns, trees, and ornamental beds healthy year-round.',
    coverImage: DOC_IMAGES.madhavbaug[0],
    gallery: [
      DOC_IMAGES.madhavbaug[0],
      NURSERY_GALLERY.maintenanceCare.hedgeTrimming1,
      NURSERY_GALLERY.maintenanceCare.hedgeTrimming2,
      NURSERY_GALLERY.maintenanceCare.borderWatering,
      NURSERY_GALLERY.maintenanceCare.topiaryPlanting,
      NURSERY_GALLERY.maintenanceCare.completedCurvedHedges,
      DOC_IMAGES.uranForest.lawnMowing,
      DOC_IMAGES.airoliForest[3],
    ],
    stagesOrFeatures: [
      {
        title: 'Assessments, Briefing & Caretaker Training',
        points: [
          'Briefing: Caretakers are briefed on exact processes to carry out between visits.',
          'Training: Practical demonstrations until the caretaker can manage independently.',
          'Assessments & Recap: Periodic inspection of soil, water, climate, and topography, recapped every visit.',
        ],
      },
      {
        title: 'Treatment, Nutrition & Horticultural Care',
        points: [
          'Treatment: Recovery restoration for damaged plants and periodic organic disinfectant pest protection.',
          'Manure & Fertilizer Applications: Natural manure, nutritional elements, and species-specific supplement schedules.',
          'Transplantation, Pruning & Mowing, and Topography Alterations (alignment or ploughing for plant health).',
        ],
      },
    ],
  },
  {
    id: 'farm-management',
    slug: 'farm-management',
    title: 'Farm Management',
    shortTitle: 'Farm Management',
    category: 'Core Services',
    tagline: 'Sustainable yield enhancement, commercial crop planning, and self-sustaining operations.',
    description:
      'Farm Management by Pragalbh Nursery Garden & Farm Developers focuses on sustainability by increasing existing yield, introducing high-income commercial crops, and planning cost-cutting cultural practices so your farm becomes self-sustainable.',
    coverImage: DOC_IMAGES.otherLandscapes[0],
    gallery: [DOC_IMAGES.otherLandscapes[0], DOC_IMAGES.ramratna.lawnAfter],
    stagesOrFeatures: [
      {
        title: 'Research & Survey',
        points: [
          'Complete farm inspection and analysis of farm history, yield, and productivity.',
          'Detailed survey of soil condition, topography, climatic conditions, and water sources.',
        ],
      },
      {
        title: 'Farm Operations & Self Sustenance',
        points: [
          'Onboarding with existing caretakers and workers, crop nutrition & plant protection plans.',
          'Training caretakers on tillage and regular practices for long-term farm value and self-sustainability.',
        ],
      },
      {
        title: 'Cultural Operations',
        points: [
          'Introducing proper farm/garden tools, cutting, trimming, pollarding, thinning, gap fillings, and weeding schedules.',
          'Familiarizing teams with pomology, olericulture, floriculture, foliar sprays, and high-income crops.',
        ],
      },
    ],
  },
  {
    id: 'micro-irrigation',
    slug: 'micro-irrigation',
    title: 'Micro-Irrigation',
    shortTitle: 'Micro-Irrigation',
    category: 'Core Services',
    tagline: 'Water-efficient irrigation engineering backed by land survey, testing & operator training.',
    description:
      'We believe Micro-Irrigation is the most efficient method of watering gardens, nurseries, and farms. We provide end-to-end technical services including land survey, water & soil testing, climatological data design, quality patented components, installation, maintenance, and operator training.',
    coverImage: DOC_IMAGES.airoliForest[0],
    stagesOrFeatures: [
      {
        title: 'Foggers, Micro Sprinklers & Drip Systems',
        points: [
          'Foggers & Micro Sprinklers (1 to 1.5 m radius): Ideal for nurseries, green/poly houses, and home gardens to raise humidity and lower temperature.',
          'Drip Irrigation System: Saves water, labour, and time while boosting yield and produce quality for fruit crops, vegetables, and floriculture.',
          'Sprinkler Irrigation System: Uniform, portable application for shallow-rooted crops with high mechanical durability.',
        ],
      },
      {
        title: 'Pop-Up & Irriguns Turf Systems',
        points: [
          'Pop-Up System (1.5 to 1.9 m radius, manual or automated): Enhances landscape aesthetics for lawns, resorts, residential complexes, and playgrounds.',
          'Irriguns System (90 to 120 ft radius with angular adjustment): Economical die-cast aluminium coverage for large gardens, sports grounds, and public parks.',
        ],
      },
    ],
  },
  {
    id: 'water-bodies',
    slug: 'water-bodies',
    title: 'Water Bodies',
    shortTitle: 'Water Bodies',
    category: 'Core Services',
    tagline: 'Dynamic fountains and tranquil waterfalls crafted as living landscape art.',
    description:
      'Water bodies act as dynamic pieces of living art. Whether it is a gentle indoor fountain with interchanging water patterns or a natural stone waterfall in a private garden, the reflective coolness and soothing sound of water bring calm and restoration to any space.',
    coverImage: DOC_IMAGES.madhavbaug[0],
    gallery: [DOC_IMAGES.madhavbaug[0], DOC_IMAGES.chetanDesai.after],
    stagesOrFeatures: [
      {
        title: 'Water Features We Design & Execute',
        points: [
          'Fountains: Indoor and outdoor tiered, architectural, and courtyard water fountains.',
          'Waterfalls: Natural boulder and stone-lined garden waterfalls integrated with planting.',
        ],
      },
    ],
  },
  {
    id: 'vertical-gardens',
    slug: 'vertical-gardens',
    title: 'Vertical Gardens',
    shortTitle: 'Vertical Gardens',
    category: 'Specialized Concepts',
    tagline: 'Living green walls that cool facades and maximize greenery in compact footprints.',
    description:
      'Our exterior and courtyard vertical gardens transform bare boundary walls, driveways, and building facades into thriving vertical ecosystems using contrasting variegated foliage, ferns, and trailing creepers.',
    coverImage: DOC_IMAGES.verticalGarden[0],
    gallery: [DOC_IMAGES.verticalGarden[0], DOC_IMAGES.verticalGarden[1], DOC_IMAGES.girirajJewels.after],
    stagesOrFeatures: [
      {
        title: 'Applications & Features',
        points: [
          'Residential driveways, building podiums, terrace walls, and utility enclosures.',
          'Multi-species foliage palettes selected for sun/shade orientation and lush coverage.',
        ],
      },
    ],
  },
  {
    id: 'terrace-gardens',
    slug: 'terrace-gardens',
    title: 'Terrace Gardens',
    shortTitle: 'Terrace Gardens',
    category: 'Specialized Concepts',
    tagline: 'Elevated sky lawns, container decks, and green-building rooftop retreats.',
    description:
      'From residential apartment balconies to sprawling green-building rooftops, we engineer waterproofing-safe terrace gardens complete with drainage layers, lightweight planters, pergolas, lawn turf, and flowering shrubs.',
    coverImage: NURSERY_GALLERY.gazeboTerraceGarden[0],
    gallery: [
      NURSERY_GALLERY.gazeboTerraceGarden[0],
      NURSERY_GALLERY.gazeboTerraceGarden[1],
      NURSERY_GALLERY.gazeboTerraceGarden[2],
      NURSERY_GALLERY.gazeboTerraceGarden[3],
      NURSERY_GALLERY.podiumCourts[0],
      NURSERY_GALLERY.podiumCourts[1],
      NURSERY_GALLERY.podiumCourts[2],
      DOC_IMAGES.girirajDream.after,
      DOC_IMAGES.girirajJewels.after,
      DOC_IMAGES.anwarAhmed.after,
      DOC_IMAGES.terracePlanters[1],
    ],
    stagesOrFeatures: [
      {
        title: 'Terrace Solutions',
        points: [
          'Full rooftop turf & pergola garden builds (Green Building compliant).',
          'Bespoke fibreglass & ceramic container layouts for balconies and decks.',
        ],
      },
    ],
  },
  {
    id: 'indoor-plant-arrangements',
    slug: 'indoor-plant-arrangements',
    title: 'Indoor Plant Arrangements',
    shortTitle: 'Indoor Plants',
    category: 'Specialized Concepts',
    tagline: 'Curated indoor foliage in brass, ceramic, and wooden stand styling for interiors.',
    description:
      'We curate low-light tolerant indoor foliage—such as Pothos, Sansevieria, Aglaonema, and variegated creepers—paired with handcrafted wooden multi-tier stands and metallic or ceramic planters tailored to offices, lobbies, and homes.',
    coverImage: DOC_IMAGES.indoorArrangements[0],
    gallery: [
      ...DOC_IMAGES.indoorArrangements,
      ...NURSERY_GALLERY.shadedCorridorPlanting,
    ],
    stagesOrFeatures: [
      {
        title: 'Interior Styling & Care',
        points: [
          'Handcrafted single and two-tier wooden stands with brass and ceramic pots.',
          'Air-purifying indoor plant selection matched to room light levels.',
        ],
      },
    ],
  },
  {
    id: 'rock-gardens',
    slug: 'rock-gardens',
    title: 'Rock Gardens',
    shortTitle: 'Rock Gardens',
    category: 'Specialized Concepts',
    tagline: 'Sculptural stone arrangements with white marble chips, boulders, and drought-hardy flora.',
    description:
      'Our Rock Garden concepts weave natural boulders, contrasting white and red stone gravels, stepping slabs, Mondo grass, Cycas palms, and clipped topiaries into striking low-water architectural garden beds.',
    coverImage: DOC_IMAGES.rockGarden[1],
    gallery: [...DOC_IMAGES.rockGarden, NURSERY_GALLERY.rockeryShadeLawn],
    stagesOrFeatures: [
      {
        title: 'Design Elements',
        points: [
          'Curvilinear edging separating coloured stone chips, pebbles, and soil pockets.',
          'Natural boulder placement paired with Cycas, Plumeria, and evergreen topiaries.',
        ],
      },
    ],
  },
  {
    id: 'butterfly-gardens',
    slug: 'butterfly-gardens',
    title: 'Butterfly Gardens',
    shortTitle: 'Butterfly Gardens',
    category: 'Specialized Concepts',
    tagline: 'Biodiverse nectar-rich plantings designed to invite butterflies and pollinators.',
    description:
      'Our Butterfly Gardens combine layered host and nectar-bearing flowering species—such as Stachytarpheta (Porterweed), Pentas, Ixora, and vibrant foliage bands—to create living pollinator corridors in campuses, parks, and residential estates.',
    coverImage: DOC_IMAGES.butterflyGarden,
    gallery: [DOC_IMAGES.butterflyGarden],
    stagesOrFeatures: [
      {
        title: 'Ecological Benefits',
        points: [
          'Curated nectar and larval host plants supporting local butterfly species.',
          'Colour-banded layered borders providing year-round visual vibrancy.',
        ],
      },
    ],
  },
  {
    id: 'miyawaki-gardens',
    slug: 'miyawaki-gardens',
    title: 'Miyawaki Gardens',
    shortTitle: 'Miyawaki Gardens',
    category: 'Specialized Concepts',
    tagline: 'High-density native micro-forests engineered for rapid ecological canopy growth.',
    description:
      'Using the dense, multi-strata native plantation approach, our Miyawaki Gardens establish self-sustaining urban mini-forests with tagged indigenous saplings planted closely to accelerate canopy growth, shade, and biodiversity.',
    coverImage: DOC_IMAGES.miyawakiGarden,
    gallery: [DOC_IMAGES.miyawakiGarden],
    stagesOrFeatures: [
      {
        title: 'Miyawaki Methodology',
        points: [
          'Soil conditioning and high-density multi-layer native species plantation.',
          'Species tagging and early-stage establishment care for rapid forest canopy.',
        ],
      },
    ],
  },
  {
    id: 'green-gifting',
    slug: 'green-gifting',
    title: 'Green Gifting',
    shortTitle: 'Green Gifting',
    category: 'Specialized Concepts',
    tagline: 'The "Gift of Earth" — living plant gifts for weddings, birthdays, anniversaries & corporates.',
    description:
      'Breaking away from short-lived bouquets and chocolates, our Green Gifting Concept lets you celebrate Birthdays, Weddings, Anniversaries, and Corporate occasions with a living plant in refined ceramic planters—a lasting token remembered every day.',
    coverImage: DOC_IMAGES.greenGifting[3],
    gallery: DOC_IMAGES.greenGifting,
    stagesOrFeatures: [
      {
        title: 'Gift of Earth Occasions',
        points: [
          'Weddings, Anniversaries, Birthdays, Housewarmings, and Corporate Events.',
          'Curated hardy indoor plants in decorative ceramic pots & LECA hydro-clay toppings.',
        ],
      },
    ],
  },
  {
    id: 'terrarium-concepts',
    slug: 'terrarium-concepts',
    title: 'Terrarium Concepts',
    shortTitle: 'Terrarium Concepts',
    category: 'Specialized Concepts',
    tagline: 'Handcrafted miniature glass ecosystems with succulents, Fittonia, driftwood & pebbles.',
    description:
      'Each Pragalbh Nursery terrarium is a self-contained miniature landscape sculpted inside clear glass globes and bowls—layered with LECA clay balls, lava gravel, river pebbles, natural driftwood, Haworthia succulents, nerve plants (Fittonia), and charming miniature accents.',
    coverImage: DOC_IMAGES.terrariums[4],
    gallery: DOC_IMAGES.terrariums,
    stagesOrFeatures: [
      {
        title: 'Miniature Ecosystem Craft',
        points: [
          'Layered drainage media (LECA clay balls, lava grit, river pebbles) for root health.',
          'Custom glass globes and open bowls ideal for desks, homes, and bespoke gifting.',
        ],
      },
    ],
  },
];
