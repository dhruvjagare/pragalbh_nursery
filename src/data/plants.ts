import { DOC_IMAGES } from '@/assets/documentImages';
import monsteraImg from '@/assets/demo-plants/monstera-deliciosa.jpg';
import hibiscusImg from '@/assets/demo-plants/hibiscus-bloom.jpg';
import { PlantCategory, PlantProduct } from '@/types';

/**
 * EDITABLE DEMO PLANT INVENTORY
 * ---------------------------------------------------------------------------
 * IMPORTANT: The supplied business profile document does not include an official
 * plant inventory list or confirmed pricing. All items, stock statuses, and
 * sample prices below are clearly marked demo listings for development.
 * Replace images, names, prices, and availability here as confirmed inventory arrives.
 */

export const PLANT_CATEGORIES: PlantCategory[] = [
  'Indoor Plants',
  'Outdoor Plants',
  'Flowering Plants',
  'Foliage Plants',
  'Trees',
  'Succulents',
  'Terrariums',
];

export const PLANTS: PlantProduct[] = [
  {
    id: 'demo-aglaonema-pink',
    slug: 'pink-aglaonema-chinese-evergreen',
    name: 'Pink Aglaonema (Chinese Evergreen)',
    botanicalName: 'Aglaonema commutatum',
    category: 'Indoor Plants',
    shortDescription:
      'Rosy-pink mottled foliage in an artisanal speckled ceramic pot with LECA clay topping.',
    description:
      'A vibrant yet remarkably forgiving indoor foliage plant admired for its painterly pink-and-emerald leaves. Featured in Pragalbh Nursery’s Green Gifting collection in a speckled ceramic planter topped with expanded LECA clay pebbles.',
    price: 549,
    availability: 'In Stock',
    isGiftable: true,
    potIncluded: 'Speckled Ceramic Planter + LECA Topping',
    images: [DOC_IMAGES.greenGifting[3], DOC_IMAGES.greenGifting[5]],
    care: {
      watering: 'Water when top 2–3 cm of potting mix feels dry (typically once every 5–7 days). Avoid soggy soil.',
      sunlight: 'Bright to medium indirect indoor light; tolerates gentle low-light corners without direct harsh afternoon sun.',
      soil: 'Well-draining, airy cocopeat-perlite-compost mix topped with breathable LECA clay balls.',
      difficulty: 'Easy',
      growthInfo: 'Compact upright clump reaching 35–50 cm indoors; slow-to-moderate steady growth.',
      instructions: [
        'Wipe dust gently from leaves with a damp soft cloth once a fortnight.',
        'Keep away from direct cold AC drafts and scorching west-facing glass.',
        'Feed monthly during spring and monsoon with mild liquid organic nutrition.',
      ],
    },
  },
  {
    id: 'demo-zz-plant',
    slug: 'zz-plant-zamioculcas',
    name: 'ZZ Plant in Textured Ceramic Pot',
    botanicalName: 'Zamioculcas zamiifolia',
    category: 'Indoor Plants',
    shortDescription:
      'Glossy architectural emerald leaflets thriving effortlessly in low-light rooms and offices.',
    description:
      'One of the hardiest indoor plants available—storing water in thick underground rhizomes so it forgives irregular watering and thrives in bright offices as well as shaded living rooms. Ideal for desks and corporate green gifting.',
    price: 649,
    availability: 'In Stock',
    isGiftable: true,
    potIncluded: 'Textured Cream Ceramic Planter + LECA Topping',
    images: [DOC_IMAGES.greenGifting[4], DOC_IMAGES.indoorArrangements[2]],
    care: {
      watering: 'Sparingly—water deeply only when soil is completely dry (every 10–14 days). Overwatering is the main risk.',
      sunlight: 'Low to bright indirect light. Avoid prolonged direct midday sun which can scorch leaflets.',
      soil: 'Fast-draining, gritty potting blend (cocopeat, coarse sand/perlite, and compost).',
      difficulty: 'Low Maintenance',
      growthInfo: 'Grows 45–75 cm tall over time, sending up sleek vertical stems.',
      instructions: [
        'Always verify soil dryness before watering; rhizomes rot if kept constantly wet.',
        'Rotate pot a quarter-turn every few weeks for symmetrical upright stems.',
        'Repot only every 2–3 years when roots visibly press against the pot walls.',
      ],
    },
  },
  {
    id: 'demo-golden-pothos',
    slug: 'golden-pothos-money-plant',
    name: 'Golden Pothos (Money Plant) Gift Pot',
    botanicalName: 'Epipremnum aureum',
    category: 'Indoor Plants',
    shortDescription:
      'Trailing variegated heart-shaped foliage in a fluted white ceramic planter.',
    description:
      'Beloved for effortless trailing greenery and indoor freshness, this variegated Pothos arrives styled in a ribbed white ceramic pot—ready for tabletops, shelves, wooden stands, or eco-friendly gifting.',
    price: 399,
    availability: 'In Stock',
    isGiftable: true,
    potIncluded: 'Fluted White Ceramic Pot',
    images: [DOC_IMAGES.greenGifting[1], DOC_IMAGES.indoorArrangements[2], DOC_IMAGES.indoorArrangements[3]],
    care: {
      watering: 'Water thoroughly once top 3 cm of soil dries out (about once a week indoors).',
      sunlight: 'Medium to bright indirect light preserves crisp golden-green variegation; survives lower light.',
      soil: 'Light, well-draining indoor potting mix enriched with vermicompost and cocopeat.',
      difficulty: 'Easy',
      growthInfo: 'Fast-growing vine trailing 60–180+ cm; easily pruned to stay bushy.',
      instructions: [
        'Pinch or trim long vine tips above a leaf node to encourage fuller branching.',
        'Ensure drainage holes remain clear so excess water drains freely.',
        'Mist lightly in dry summer heat to keep foliage glossy.',
      ],
    },
  },
  {
    id: 'demo-spider-plant',
    slug: 'variegated-spider-plant',
    name: 'Variegated Spider Plant Gift Planter',
    botanicalName: 'Chlorophytum comosum',
    category: 'Foliage Plants',
    shortDescription:
      'Arching cream-and-green ribbon leaves presented in a hand-illustrated ceramic pot.',
    description:
      'Cheerful, pet-friendly, and adaptable, the Variegated Spider Plant brings crisp white-striped foliage to bright windowsills, work desks, and Green Gifting hampers.',
    price: 349,
    availability: 'In Stock',
    isGiftable: true,
    potIncluded: 'Bird-Motif White Ceramic Planter',
    images: [DOC_IMAGES.greenGifting[0]],
    care: {
      watering: 'Keep evenly lightly moist in warm months; let top 2 cm dry between waterings.',
      sunlight: 'Bright filtered or indirect light; bright morning sun helps arching growth.',
      soil: 'Loose, well-aerated loamy soil with cocopeat and compost.',
      difficulty: 'Easy',
      growthInfo: 'Forms tidy 25–40 cm rosettes that later send out charming baby plantlets.',
      instructions: [
        'Use filtered or rested water if leaf tips turn brown from high mineral tap water.',
        'Trim off older outer leaves cleanly at the base to refresh the rosette.',
      ],
    },
  },
  {
    id: 'demo-peperomia-teacup',
    slug: 'variegated-peperomia-teacup-planter',
    name: 'Variegated Peperomia in Teacup Planter',
    botanicalName: 'Peperomia obtusifolia variegata',
    category: 'Foliage Plants',
    shortDescription:
      'Compact cream-edged succulent-like leaves styled in a decorative ceramic teacup.',
    description:
      'Thick, glossy variegated leaves with subtle water-storing resilience make this compact Peperomia an endearing tabletop companion and popular birthday or corporate gift.',
    price: 429,
    availability: 'In Stock',
    isGiftable: true,
    potIncluded: 'Patterned Ceramic Teacup & Saucer',
    images: [DOC_IMAGES.greenGifting[2], DOC_IMAGES.indoorArrangements[0]],
    care: {
      watering: 'Allow top half of potting mix to dry before watering lightly (every 6–9 days).',
      sunlight: 'Medium to bright indirect light; shields well indoors near shaded windows.',
      soil: 'Chunky, well-draining mix with perlite/bark and cocopeat.',
      difficulty: 'Easy',
      growthInfo: 'Slow, tidy mounding habit up to 20–30 cm tall—never outgrows desks quickly.',
      instructions: [
        'Empty saucer water 10 minutes after watering to protect roots.',
        'Pinch tall stems lightly if you want an even denser cushion shape.',
      ],
    },
  },
  {
    id: 'demo-monstera-deliciosa',
    slug: 'monstera-deliciosa-swiss-cheese-plant',
    name: 'Monstera Deliciosa (Swiss Cheese Plant)',
    botanicalName: 'Monstera deliciosa',
    category: 'Foliage Plants',
    shortDescription:
      'Iconic fenestrated tropical leaves on a moss pole in a matte cream stoneware pot.',
    description:
      'A sculptural focal plant prized by interior stylists for its dramatic split foliage. Thrives in bright living rooms, sunlit foyers, and covered verandahs.',
    price: 1199,
    availability: 'Limited Stock',
    potIncluded: 'Matte Cream Stoneware Pot + Coir Moss Pole',
    images: [monsteraImg, DOC_IMAGES.terracePlanters[2]],
    care: {
      watering: 'Water deeply when top 3–5 cm of soil dries (typically every 7 days).',
      sunlight: 'Bright indirect sunlight encourages larger leaves and deeper fenestrations.',
      soil: 'Chunky aroid mix (cocopeat, pine bark/coco husk chips, perlite, and compost).',
      difficulty: 'Moderate',
      growthInfo: 'Climbs 90–180+ cm indoors with coir support; broad tropical canopy.',
      instructions: [
        'Keep the moss pole lightly damp so aerial roots can anchor naturally.',
        'Wipe broad leaves weekly to keep stomata clean and photosynthesis high.',
        'Feed every 3–4 weeks during active warm-weather growth.',
      ],
    },
  },
  {
    id: 'demo-coral-hibiscus',
    slug: 'tropical-coral-hibiscus-flowering',
    name: 'Coral Hibiscus Flowering Plant',
    botanicalName: 'Hibiscus rosa-sinensis',
    category: 'Flowering Plants',
    shortDescription:
      'Sun-loving tropical shrub bursting with vibrant coral-red blooms in a terracotta pot.',
    description:
      'A timeless Indian courtyard and terrace favourite producing large, radiant coral blossoms almost year-round in warm sunny spots. Supplied in a breathable terracotta planter.',
    price: 499,
    availability: 'In Stock',
    potIncluded: 'Classic Terracotta Planter',
    images: [hibiscusImg, DOC_IMAGES.anwarAhmed.after],
    care: {
      watering: 'Regular watering so soil stays moist but well-drained (daily or alternate days in hot summer).',
      sunlight: 'Full sunlight (5–6+ hours daily) for prolific flower bud formation.',
      soil: 'Rich, slightly acidic well-draining garden loam blended with cow-dung/vermicompost.',
      difficulty: 'Moderate',
      growthInfo: 'Bushy flowering shrub reaching 90–150 cm in containers or taller in garden beds.',
      instructions: [
        'Prune lightly after peak blooming flush to stimulate fresh flowering shoots.',
        'Monitor undersides of buds for mealybugs or aphids and treat promptly with neem oil spray.',
        'Apply organic potash/bloom compost monthly during flowering seasons.',
      ],
    },
  },
  {
    id: 'demo-ixora-pentas-terrace',
    slug: 'flowering-pentas-ixora-terrace-trough',
    name: 'Pink Pentas & Ixora Balcony Border Set',
    botanicalName: 'Pentas lanceolata / Ixora coccinea',
    category: 'Flowering Plants',
    shortDescription:
      'Butterfly-attracting pink floral clusters ideal for sunny balconies and terrace edges.',
    description:
      'Inspired by our residential terrace installations and Butterfly Garden palettes, these nectar-rich flowering plants thrive in Maharashtra’s sun and invite butterflies to balconies and patios.',
    price: 450,
    availability: 'In Stock',
    potIncluded: 'Nursery Grow Pot / Optional Trough Enquiry',
    images: [DOC_IMAGES.anwarAhmed.after, DOC_IMAGES.butterflyGarden],
    care: {
      watering: 'Water every 1–2 days in sunny terraces when soil surface begins to dry.',
      sunlight: 'Full sun to bright partial sun (4–6 hours daily).',
      soil: 'Fertile, well-draining garden soil enriched with leaf mould and compost.',
      difficulty: 'Easy',
      growthInfo: 'Compact flowering mound 35–60 cm tall; continuous blooms with deadheading.',
      instructions: [
        'Snip off spent flower clusters to trigger rapid new buds.',
        'Mulch soil surface gently during peak summer to retain root moisture.',
      ],
    },
  },
  {
    id: 'demo-plumeria-outdoor',
    slug: 'plumeria-chafa-outdoor-specimen',
    name: 'Frangipani (Plumeria / Chafa) Landscape Plant',
    botanicalName: 'Plumeria alba / rubra',
    category: 'Outdoor Plants',
    shortDescription:
      'Fragrant sculptural courtyard tree/shrub featured across our terrace & estate gardens.',
    description:
      'An iconic tropical architectural plant with thick sculptural branches, glossy leaves, and fragrant blooms—widely used across Pragalbh Nursery’s terrace gardens, resort beds, and bungalow driveways.',
    price: 750,
    availability: 'Seasonal / On Enquiry',
    images: [DOC_IMAGES.girirajDream.after, DOC_IMAGES.ramratna.borderAfter, DOC_IMAGES.otherLandscapes[3]],
    care: {
      watering: 'Moderate watering; allow soil to dry well between soakings, especially in winter.',
      sunlight: 'Full direct sunlight (6+ hours daily) for strong stems and abundant fragrance.',
      soil: 'Very well-draining sandy-loam soil; dislikes standing water around roots.',
      difficulty: 'Low Maintenance',
      growthInfo: 'Small ornamental tree/shrub reaching 1.5–4 m depending on pot or ground planting.',
      instructions: [
        'Reduce watering significantly during winter dormancy when leaves naturally thin.',
        'Provide generous root space or deep terrace planter for steady flowering.',
      ],
    },
  },
  {
    id: 'demo-bamboo-privacy-screen',
    slug: 'clumping-ornamental-bamboo-screen',
    name: 'Clumping Bamboo Terrace Screen',
    botanicalName: 'Bambusa multiplex / Golden Bamboo',
    category: 'Outdoor Plants',
    shortDescription:
      'Lush feathered green privacy screen ideal for terrace decks and boundary borders.',
    description:
      'Clumping ornamental bamboo creates an instant living privacy screen that sways gently in the breeze and cools sunlit terraces and boundary walls without invasive spreading.',
    price: 899,
    availability: 'In Stock',
    potIncluded: 'Nursery Bag (Planter Upgrade Available)',
    images: [DOC_IMAGES.terracePlanters[1], DOC_IMAGES.airoliForest[0]],
    care: {
      watering: 'Keep soil consistently moist (not waterlogged), especially in windy rooftop locations.',
      sunlight: 'Full sun to bright partial shade.',
      soil: 'Rich loamy soil with good organic compost and reliable drainage.',
      difficulty: 'Easy',
      growthInfo: 'Upright culms reaching 1.8–3.5 m; can be neatly pruned to desired privacy height.',
      instructions: [
        'Top-dress with organic compost every 2–3 months for dense lush culms.',
        'Trim yellowing older canes cleanly at the base to encourage fresh shoots.',
      ],
    },
  },
  {
    id: 'demo-foxtail-palm-tree',
    slug: 'foxtail-palm-landscape-tree',
    name: 'Foxtail Palm (Landscape Specimen Tree)',
    botanicalName: 'Wodyetia bifurcata',
    category: 'Trees',
    shortDescription:
      'Graceful plumed palm with smooth grey trunk ideal for avenues, bungalows, and resorts.',
    description:
      'A prized ornamental palm in our bungalow and estate projects, valued for its self-cleaning ringed trunk and lush foxtail-shaped fronds that lend instant resort elegance.',
    price: 1650,
    availability: 'Seasonal / On Enquiry',
    images: [DOC_IMAGES.ashokWakhare[0], DOC_IMAGES.otherLandscapes[1]],
    care: {
      watering: 'Deep watering 2–3 times weekly while establishing; drought-tolerant once rooted.',
      sunlight: 'Full outdoor sun for compact, vibrant green fronds.',
      soil: 'Deep, well-draining loamy or sandy-loam soil enriched with farmyard manure.',
      difficulty: 'Low Maintenance',
      growthInfo: 'Moderate-growing palm reaching 5–9 m tall at maturity in open ground.',
      instructions: [
        'Ensure planting pit has good drainage to prevent root rot in heavy monsoon soils.',
        'Supplement with palm-friendly micronutrient and potassium blend twice yearly.',
      ],
    },
  },
  {
    id: 'demo-araucaria-pine',
    slug: 'norfolk-island-pine-araucaria',
    name: 'Norfolk Island Pine (Christmas Tree)',
    botanicalName: 'Araucaria heterophylla',
    category: 'Trees',
    shortDescription:
      'Symmetrical tiered evergreen conifer thriving in large patio planters or garden lawns.',
    description:
      'With soft symmetrical branches arranged in architectural tiers, Araucaria brings crisp evergreen structure to balcony corners, entrance pots, and bungalow lawns.',
    price: 850,
    availability: 'In Stock',
    images: [DOC_IMAGES.anwarAhmed.after],
    care: {
      watering: 'Water when top 3 cm of soil feels dry; avoid letting rootball bone-dry.',
      sunlight: 'Bright indirect light to partial morning sun; adapts well to open balconies.',
      soil: 'Slightly acidic, well-draining peat/cocopeat-loam blend.',
      difficulty: 'Easy',
      growthInfo: 'Container-controlled to 1.2–2.2 m; grows taller when planted in open ground.',
      instructions: [
        'Rotate container periodically so all tiers receive even light.',
        'Mist foliage occasionally in dry weather to keep needles vibrant green.',
      ],
    },
  },
  {
    id: 'demo-haworthia-succulent',
    slug: 'haworthia-zebra-succulent-bowl',
    name: 'Haworthia Zebra & Rosette Succulent Set',
    botanicalName: 'Haworthiopsis attenuata',
    category: 'Succulents',
    shortDescription:
      'Architectural pearl-striped desert succulent thriving in bright windowsills and rockeries.',
    description:
      'Tough, compact, and visually striking, Haworthia Zebra features crisp white horizontal bands on deep green succulent leaves—requiring minimal water and thriving on sunny ledges or inside open terrariums.',
    price: 299,
    availability: 'In Stock',
    potIncluded: 'Nursery Pot / Stone Bowl Option',
    images: [DOC_IMAGES.terrariums[5], DOC_IMAGES.terrariums[0]],
    care: {
      watering: 'Soak thoroughly only when potting mix is completely dry (every 12–18 days).',
      sunlight: 'Bright indirect light or gentle morning sun; harsh midday sun can turn tips reddish-brown.',
      soil: 'Very gritty cactus/succulent mix (50%+ pumice, cinder, perlite, or coarse river sand).',
      difficulty: 'Low Maintenance',
      growthInfo: 'Compact rosette 10–15 cm tall that gradually produces offsets around the base.',
      instructions: [
        'Never allow water to pool inside the leaf rosette center.',
        'Reduce watering even further during cool or humid monsoon weeks.',
      ],
    },
  },
  {
    id: 'demo-crane-globe-terrarium',
    slug: 'sculpted-glass-globe-terrarium',
    name: 'Handcrafted Glass Globe Terrarium',
    botanicalName: 'Haworthia, Fittonia & Driftwood Miniature',
    category: 'Terrariums',
    shortDescription:
      'Clear glass globe ecosystem with succulents, Fittonia, lava grit, driftwood & crane accent.',
    description:
      'Hand-built by Pragalbh Nursery’s Terrarium Concept studio, this living miniature landscape blends layered drainage gravel, natural driftwood, hardy Haworthia succulents, and delicate Fittonia foliage inside a clear glass globe.',
    price: 1299,
    availability: 'In Stock',
    isGiftable: true,
    potIncluded: 'Clear Glass Globe + Layered Media & Figurines',
    images: [DOC_IMAGES.terrariums[0], DOC_IMAGES.terrariums[4], DOC_IMAGES.terrariums[5]],
    care: {
      watering: 'Light misting or 2–3 tablespoons of water along root zones once every 10–14 days. Never flood.',
      sunlight: 'Bright indirect indoor light only—never place glass terrariums in direct hot sunlight (causes overheating).',
      soil: 'Pre-layered LECA clay pebbles, activated charcoal, lava grit, and cactus/terrarium substrate.',
      difficulty: 'Easy',
      growthInfo: 'Self-contained slow-growing miniature display designed to stay tidy for months.',
      instructions: [
        'Use a spray mister or pipette/spoon to water gently without disturbing decorative stones.',
        'Wipe glass interior occasionally with a dry microfibre cloth for crystal clarity.',
        'Trim taller Fittonia leaves gently if they touch the glass rim.',
      ],
    },
  },
  {
    id: 'demo-open-bowl-terrarium',
    slug: 'leca-riverstone-bowl-terrarium',
    name: 'LECA & River-Stone Bowl Terrarium',
    botanicalName: 'Fittonia albivenis & Haworthia Bowl',
    category: 'Terrariums',
    shortDescription:
      'Open wide-mouth glass bowl with LECA hydro-pebbles, driftwood, river stones & nerve plants.',
    description:
      'An open-top miniature garden featuring rich red-veined and silver-veined Fittonia nerve plants, Haworthia succulents, sculpted driftwood, mini terracotta pot accents, and natural river pebbles over breathable LECA clay balls.',
    price: 1499,
    availability: 'In Stock',
    isGiftable: true,
    potIncluded: 'Open Glass Bowl + LECA & River-Stone Arrangement',
    images: [DOC_IMAGES.terrariums[1], DOC_IMAGES.terrariums[6], DOC_IMAGES.terrariums[7]],
    care: {
      watering: 'Mist every 4–5 days and add a splash of water around Fittonia roots weekly when top pebbles dry.',
      sunlight: 'Bright, filtered indoor light on a coffee table, reception desk, or shaded window.',
      soil: 'Breathable LECA base layer beneath organic moisture-retentive pockets for Fittonia.',
      difficulty: 'Easy',
      growthInfo: 'Lush low-profile bowl arrangement around 20–30 cm diameter.',
      instructions: [
        'Avoid standing water at the bottom of the glass bowl; monitor water line through the side.',
        'Pinch Fittonia tips lightly to keep foliage compact and colourful.',
      ],
    },
  },
];
