import { DOC_IMAGES } from '@/assets/documentImages';
import { NURSERY_GALLERY } from '@/assets/nurseryGalleryImages';
import { ProjectItem } from '@/types';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'giriraj-dream',
    slug: 'giriraj-dream-nagrik-group-green-building',
    title: 'Giriraj Dream (Nagrik Group) – Green Building Project',
    location: 'Mumbai Metropolitan Region',
    serviceType: 'Terrace Garden & Podium Landscaping',
    category: 'Terrace Garden',
    summary:
      'Complete transformation of a bare concrete rooftop into a lush terrace garden with pergola, lawn, vertical greenery, and landscaped podium walkways.',
    description:
      'Commissioned under the Nagrik Group Green Building Project, Pragalbh Nursery Garden & Farm Developers executed the full terrace garden and podium landscaping—transforming raw structural concrete into serene green living zones with manicured turf, flowering Plumeria, bamboo privacy clusters, topiary planters, and curved courtyard seating.',
    scopeHighlights: [
      'Terrace soilscape preparation and turf establishment',
      'Pergola-framed walkway with flowering & foliage planters',
      'Curved stone-edged podium garden and vertical wall greenery',
      'Pathway illumination integration and specimen palm planting',
    ],
    coverImage: DOC_IMAGES.girirajDream.after,
    beforeAfterPairs: [
      {
        label: 'Rooftop Terrace Transformation',
        beforeImage: DOC_IMAGES.girirajDream.before,
        afterImage: DOC_IMAGES.girirajDream.after,
        beforeCaption: 'Before — Raw structural terrace slab and pergola framing under construction.',
        afterCaption: 'After — Established terrace lawn, flowering Plumeria, and pergola deck.',
      },
    ],
    gallery: [
      {
        src: DOC_IMAGES.girirajDream.after,
        caption: 'Completed terrace garden lawn with glass-canopy pergola and Plumeria.',
        stage: 'After',
      },
      {
        src: DOC_IMAGES.girirajDream.before,
        caption: 'Initial site condition during structural terrace preparation.',
        stage: 'Before',
      },
      {
        src: DOC_IMAGES.girirajDream.walkway,
        caption: 'Podium walkway lined with topiary planters, palms, and vertical green backdrop.',
        stage: 'Completed',
      },
      {
        src: DOC_IMAGES.girirajDream.courtyard,
        caption: 'Curved podium seating wall framing sunken palm and groundcover beds.',
        stage: 'Completed',
      },
    ],
  },
  {
    id: 'giriraj-jewels',
    slug: 'giriraj-jewels-development-maintenance',
    title: 'Giriraj Jewels – Development & Maintenance',
    location: 'Mumbai Metropolitan Region',
    serviceType: 'Development & Maintenance',
    category: 'Terrace Garden',
    summary:
      'Rooftop terrace garden development featuring lush multi-species vertical walls, trailing curtain creepers, manicured lawn, and ongoing maintenance.',
    description:
      'Starting from bare waterproofing membrane and raw soil mounds, our team developed an elevated terrace sanctuary at Giriraj Jewels featuring cascading green walls, structured vertical foliage panels, spherical topiary planters, and manicured rooftop turf supported by ongoing horticultural maintenance.',
    scopeHighlights: [
      'Drainage cell, soilscape, and terrace waterproofing-safe planting',
      'Multi-layered vertical green walls with contrasting foliage textures',
      'Curtain creeper pergola canopy and manicured turf terrace',
      'Scheduled pruning, nutrition, and plant health maintenance',
    ],
    coverImage: DOC_IMAGES.girirajJewels.after,
    beforeAfterPairs: [
      {
        label: 'Rooftop Development Transformation',
        beforeImage: DOC_IMAGES.girirajJewels.before,
        afterImage: DOC_IMAGES.girirajJewels.after,
        beforeCaption: 'Before — Rooftop waterproofing, drainage mats, and loose garden soil preparation.',
        afterCaption: 'After — Thriving vertical green wall, trailing creepers, topiaries, and terrace lawn.',
      },
    ],
    gallery: [
      {
        src: DOC_IMAGES.girirajJewels.after,
        caption: 'Completed Giriraj Jewels terrace with vertical foliage walls and lawn deck.',
        stage: 'After',
      },
      {
        src: DOC_IMAGES.girirajJewels.before,
        caption: 'Pre-plantation waterproofing and drainage installation stage.',
        stage: 'Before',
      },
    ],
  },
  {
    id: 'madhavbaug-hospital',
    slug: 'madhavbaug-hospital-khopoli-maintenance',
    title: 'Madhavbaug Hospital, Khopoli – Maintenance',
    location: 'Khopoli, Maharashtra',
    serviceType: 'Garden Consultancy & Maintenance',
    category: 'Maintenance',
    summary:
      'Ongoing horticultural maintenance of healing hospital grounds, fountain beds, shaded stone walkways, and flowering garden borders.',
    description:
      'At Madhavbaug Hospital in Khopoli, Pragalbh Nursery Garden & Farm Developers provides dedicated garden maintenance—preserving tranquil manicured lawns, seasonal flowering borders, circular fountain beds, cycas focal plantings, and shaded stone pathways leading to the campus pavilion.',
    scopeHighlights: [
      'Regular lawn mowing, edging, and turf health care',
      'Flowering Ixora and seasonal border upkeep',
      'Fountain island planting and specimen palm care',
      'Organic pest management and caretaker coordination',
    ],
    coverImage: DOC_IMAGES.madhavbaug[0],
    beforeAfterPairs: [],
    gallery: [
      {
        src: DOC_IMAGES.madhavbaug[0],
        caption: 'Manicured hospital lawn, central tiered fountain, stepping stones, and flowering borders.',
        stage: 'Completed',
      },
      {
        src: DOC_IMAGES.madhavbaug[1],
        caption: 'Shaded stone walkway leading to the campus tiled-roof pavilion amidst mature trees.',
        stage: 'Completed',
      },
    ],
  },
  {
    id: 'ramratna-engineering',
    slug: 'ramratna-engineering-khopoli',
    title: 'Ramratna Engineering, Khopoli',
    location: 'Khopoli, Maharashtra',
    serviceType: 'Industrial Campus Landscaping',
    category: 'Landscaping',
    summary:
      'Industrial campus greening transforming bare red-soil perimeters and open grounds into lush tropical borders and expansive turf lawns.',
    description:
      'For Ramratna Engineering in Khopoli, we developed both structured perimeter plantation beds along internal roads and a wide, level campus lawn across previously uneven bare earth—bringing vibrant tropical foliage, flowering heliconias, and cooling green turf to an active industrial facility.',
    scopeHighlights: [
      'Perimeter bed soil conditioning and multi-tier tropical planting',
      'Full-ground grading and lush campus lawn development',
      'Paver-edge variegated Pandanus, Plumeria, and Heliconia borders',
      'Shade tree integration and post-execution stabilization',
    ],
    coverImage: DOC_IMAGES.ramratna.borderAfter,
    beforeAfterPairs: [
      {
        label: 'Building Perimeter Plantation',
        beforeImage: DOC_IMAGES.ramratna.borderBefore,
        afterImage: DOC_IMAGES.ramratna.borderAfter,
        beforeCaption: 'Before — Fresh red-soil border bed with saplings staged along the building.',
        afterCaption: 'After — Dense flowering Heliconia, Plumeria, Terminalia, and variegated border foliage.',
      },
      {
        label: 'Campus Open Ground Lawn',
        beforeImage: DOC_IMAGES.ramratna.lawnBefore,
        afterImage: DOC_IMAGES.ramratna.lawnAfter,
        beforeCaption: 'Before — Uneven bare earth and ungraded open industrial ground.',
        afterCaption: 'After — Level, uniform green campus lawn beneath mature shade trees.',
      },
    ],
    gallery: [
      {
        src: DOC_IMAGES.ramratna.borderAfter,
        caption: 'Established perimeter bed with blooming Heliconias and lush tropical shrubs.',
        stage: 'After',
      },
      {
        src: DOC_IMAGES.ramratna.borderBefore,
        caption: 'Sapling placement and soil bed preparation along the facility wall.',
        stage: 'Before',
      },
      {
        src: DOC_IMAGES.ramratna.lawnAfter,
        caption: 'Expansive green lawn developed across the open campus grounds.',
        stage: 'After',
      },
      {
        src: DOC_IMAGES.ramratna.lawnBefore,
        caption: 'Site condition prior to grading and turf establishment.',
        stage: 'Before',
      },
    ],
  },
  {
    id: 'cd-49-food-court',
    slug: 'cd-49-food-court-resort-virar',
    title: 'CD 49 Food Court & Resort, Virar',
    location: 'Virar, Maharashtra',
    serviceType: 'Commercial & Resort Landscaping',
    category: 'Commercial & Resort',
    summary:
      'Highway-facing food court & resort entrance landscaping featuring sculpted topiary hedges, vibrant foliage, and decorative earthen urn accents.',
    description:
      'At CD 49 Food Court & Resort in Virar, Pragalbh Nursery transformed bare rocky frontage and red-soil beds into welcoming, vibrant hospitality gardens—combining colourful crotons, palms, manicured ball topiaries, and decorative painted earthen urns along paved pedestrian walkways.',
    scopeHighlights: [
      'Hospitality frontage soil preparation and stone curbing beds',
      'Decorative painted ceramic/terracotta urn focal styling',
      'Clipped spherical topiaries, hedges, and colourful croton beds',
      'Preservation and integration of existing mature shade trees',
    ],
    coverImage: DOC_IMAGES.cd49.walkAfter,
    beforeAfterPairs: [
      {
        label: 'Walkway & Frontage Border',
        beforeImage: DOC_IMAGES.cd49.walkBefore,
        afterImage: DOC_IMAGES.cd49.walkAfter,
        beforeCaption: 'Before — Rocky unplanted roadside bed along brick paver pathway.',
        afterCaption: 'After — Layered ornamental shrubs, spherical topiaries, and decorative urns.',
      },
      {
        label: 'Tree Court & Foliage Bed',
        beforeImage: DOC_IMAGES.cd49.bedBefore,
        afterImage: DOC_IMAGES.cd49.bedAfter1,
        beforeCaption: 'Before — Freshly laid red soil bed beside fenced resort perimeter.',
        afterCaption: 'After — Lush crotons, palms, variegated grasses, and accent pots.',
      },
    ],
    gallery: [
      {
        src: DOC_IMAGES.cd49.walkAfter,
        caption: 'Finished entrance border with clipped hedges, topiaries, and decorative pots.',
        stage: 'After',
      },
      {
        src: DOC_IMAGES.cd49.walkBefore,
        caption: 'Pre-planting site condition along boundary wall and walkway.',
        stage: 'Before',
      },
      {
        src: DOC_IMAGES.cd49.bedAfter1,
        caption: 'Resort garden bed with crotons, palms, and accent earthen jars.',
        stage: 'After',
      },
      {
        src: DOC_IMAGES.cd49.bedAfter2,
        caption: 'Detail of ornamental urns nestled in variegated spider grass and foliage.',
        stage: 'After',
      },
      {
        src: DOC_IMAGES.cd49.bedBefore,
        caption: 'Red-soil preparation prior to plantation.',
        stage: 'Before',
      },
    ],
  },
  {
    id: 'chetan-desai-virar',
    slug: 'mr-chetan-desai-virar',
    title: 'Mr. Chetan Desai, Virar',
    location: 'Virar, Maharashtra',
    serviceType: 'Private Garden & Water Feature Landscaping',
    category: 'Residential',
    summary:
      'Private garden development turning raw excavated red earth into a lush tropical sanctuary with stone-lined water pond and stepping-stone path.',
    description:
      'Working from raw earth excavation and a masonry pond shell, our team crafted a serene private retreat for Mr. Chetan Desai in Virar—featuring a slate stepping-stone walkway set in river gravel, lush fern and tropical foliage borders, and an integrated stone-walled water pond.',
    scopeHighlights: [
      'Site earthwork grading and soil enrichment',
      'Naturalistic gravel and stepping-stone garden pathway',
      'Masonry water body integration with perimeter planting',
      'Tropical fern, palm, and layered foliage composition',
    ],
    coverImage: DOC_IMAGES.chetanDesai.after,
    beforeAfterPairs: [
      {
        label: 'Private Garden & Pond Transformation',
        beforeImage: DOC_IMAGES.chetanDesai.before,
        afterImage: DOC_IMAGES.chetanDesai.after,
        beforeCaption: 'Before — Red-earth grading and newly cast masonry water feature shell.',
        afterCaption: 'After — Lush tropical garden with stepping-stone walkway and greenery.',
      },
    ],
    gallery: [
      {
        src: DOC_IMAGES.chetanDesai.after,
        caption: 'Completed tropical garden walkway flanked by ferns and ornamental palms.',
        stage: 'After',
      },
      {
        src: DOC_IMAGES.chetanDesai.before,
        caption: 'Early earthwork and pond structure stage.',
        stage: 'Before',
      },
    ],
  },
  {
    id: 'uran-range-forest-office',
    slug: 'uran-range-forest-office-development-consultancy',
    title: 'Uran Range Forest Office – Development & Consultancy',
    location: 'Uran, Navi Mumbai, Maharashtra',
    serviceType: 'Development & Consultancy',
    category: 'Forest & Institutional',
    summary:
      'Ecological campus landscaping converting rocky red-soil slopes around forest office quarters into terraced lawns and natural rockery pockets.',
    description:
      'For the Uran Range Forest Office, Pragalbh Nursery Garden & Farm Developers provided landscape development and consultancy—embracing the site’s natural rocky outcrops to create terraced turf lawns, boulder-framed ornamental beds, ornamental fountain grasses, and brick-edged pathways.',
    scopeHighlights: [
      'Topography adaptation and rocky terrain soilscape preparation',
      'Natural boulder rockery pockets with tropical foliage and grasses',
      'Terraced campus lawn establishment and brick curbing',
      'Ongoing mowing, edging, and caretaker horticultural guidance',
    ],
    coverImage: DOC_IMAGES.uranForest.after,
    beforeAfterPairs: [
      {
        label: 'Forest Quarters Terrain Transformation',
        beforeImage: DOC_IMAGES.uranForest.before,
        afterImage: DOC_IMAGES.uranForest.after,
        beforeCaption: 'Before — Exposed rocky outcrops and barren red earth surrounding the quarters.',
        afterCaption: 'After — Verdant lawn flowing around preserved natural boulders and planted beds.',
      },
    ],
    gallery: [
      {
        src: DOC_IMAGES.uranForest.after,
        caption: 'Finished lawn integrating natural rock formations and ornamental grasses.',
        stage: 'After',
      },
      {
        src: DOC_IMAGES.uranForest.before,
        caption: 'Rocky, barren site conditions prior to landscape development.',
        stage: 'Before',
      },
      {
        src: DOC_IMAGES.uranForest.lawnMowing,
        caption: 'Team performing scheduled turf mowing across the sloped campus lawn.',
        stage: 'Completed',
      },
      {
        src: DOC_IMAGES.uranForest.lawnCurb,
        caption: 'Brick-edged curvilinear lawn and boulder rockery beside office quarters.',
        stage: 'Completed',
      },
    ],
  },
  {
    id: 'army-officers-mess-colaba',
    slug: 'army-officers-mess-colaba',
    title: 'Army Officers Mess, Colaba',
    location: 'Colaba, Mumbai',
    serviceType: 'Institutional Garden Development',
    category: 'Forest & Institutional',
    summary:
      'Precision border plantation and manicured institutional courtyard lawns framing red-tiled ceremonial walkways.',
    description:
      'At the Army Officers Mess in Colaba, our horticultural team prepared formal planting borders along crisp red-brick walkways and established dense, vibrant Heliconia and Canna flowering beds framing manicured courtyard turf.',
    scopeHighlights: [
      'Soil trenching and formal walkway border preparation',
      'Dense Heliconia and flowering foliage hedge installation',
      'Crisp turf edging along geometric red-tiled pathways',
      'Institutional garden aesthetic suited to heritage grounds',
    ],
    coverImage: DOC_IMAGES.armyMess.after,
    beforeAfterPairs: [
      {
        label: 'Courtyard Border Plantation',
        beforeImage: DOC_IMAGES.armyMess.before,
        afterImage: DOC_IMAGES.armyMess.after,
        beforeCaption: 'Before — Gardeners staging saplings and preparing soil beds along the lawn.',
        afterCaption: 'After — Full, blooming Heliconia border framing the manicured lawn and walkway.',
      },
    ],
    gallery: [
      {
        src: DOC_IMAGES.armyMess.after,
        caption: 'Established flowering Heliconia border and formal lawn at Army Officers Mess.',
        stage: 'After',
      },
      {
        src: DOC_IMAGES.armyMess.before,
        caption: 'Active soil preparation and sapling layout along the curved lawn border.',
        stage: 'Before',
      },
    ],
  },
  {
    id: 'anwar-ahmed-kalyan',
    slug: 'mr-anwar-ahmed-kalyan-terrace-garden',
    title: 'Mr. Anwar Ahmed, Kalyan – Terrace Garden',
    location: 'Kalyan, Maharashtra',
    serviceType: 'Residential Terrace Garden',
    category: 'Terrace Garden',
    summary:
      'Cozy residential balcony terrace transformed from bare tile into a lush container garden with Araucaria, fruiting plants, and pink blooms.',
    description:
      'Starting from an empty tiled apartment terrace in Kalyan, Pragalbh Nursery designed a clean, low-mess container garden using matching architectural planters arranged with Norfolk Island Pine (Araucaria), fruiting patio specimens, and vibrant blooming pink Pentas troughs.',
    scopeHighlights: [
      'Space-optimized container layout for curved balcony terrace',
      'Architectural rectangular and square weather-resistant planters',
      'Mix of evergreen Araucaria structure, fruiting trees, and blooms',
      'Waterproofing-safe container arrangement with easy care access',
    ],
    coverImage: DOC_IMAGES.anwarAhmed.after,
    beforeAfterPairs: [
      {
        label: 'Balcony Terrace Transformation',
        beforeImage: DOC_IMAGES.anwarAhmed.before,
        afterImage: DOC_IMAGES.anwarAhmed.after,
        beforeCaption: 'Before — Bare tiled balcony terrace with curved glass railing.',
        afterCaption: 'After — Vibrant tiered planter arrangement with pines, fruit plants, and blooms.',
      },
    ],
    gallery: [
      {
        src: DOC_IMAGES.anwarAhmed.after,
        caption: 'Completed balcony terrace garden with flowering troughs and specimen plants.',
        stage: 'After',
      },
      {
        src: DOC_IMAGES.anwarAhmed.before,
        caption: 'Empty terrace floor prior to container garden installation.',
        stage: 'Before',
      },
    ],
  },
  {
    id: 'ashok-wakhare-bungalow',
    slug: 'mr-ashok-wakhare-bungalow-development-maintenance',
    title: 'Mr. Ashok Wakhare Bungalow – Development & Maintenance',
    location: 'Maharashtra',
    serviceType: 'Development & Maintenance',
    category: 'Residential',
    summary:
      'Bungalow estate landscaping and maintenance featuring manicured Ficus hedges, golden foliage layers, Foxtail palms, and sculptural topiaries.',
    description:
      'For Mr. Ashok Wakhare’s bungalow, we designed and continue to maintain crisp, layered compound gardens featuring Foxtail palms, contrasting golden-green hedge ribbons, conical and spherical topiaries, and weeping Ficus standards along stone driveways.',
    scopeHighlights: [
      'Multi-tier raised planter bed design along compound walls',
      'Sculpted conical and spherical Ficus topiary maintenance',
      'Foxtail palm avenue planting and contrasting hedge trimming',
      'Ongoing pruning, nutrition, and driveway garden upkeep',
    ],
    coverImage: DOC_IMAGES.ashokWakhare[0],
    beforeAfterPairs: [],
    gallery: [
      {
        src: DOC_IMAGES.ashokWakhare[0],
        caption: 'Sunlit driveway border with Foxtail palm, golden Duranta, and manicured green hedges.',
        stage: 'Completed',
      },
      {
        src: DOC_IMAGES.ashokWakhare[1],
        caption: 'Compound wall planter bed featuring spherical topiary pots and weeping Ficus standards.',
        stage: 'Completed',
      },
    ],
  },
  {
    id: 'range-forest-office-airoli',
    slug: 'range-forest-office-airoli',
    title: 'Range Forest Office, Airoli',
    location: 'Airoli, Navi Mumbai, Maharashtra',
    serviceType: 'Institutional Landscaping & Maintenance',
    category: 'Forest & Institutional',
    summary:
      'Extensive institutional campus greens featuring radial cobblestone walkways, bamboo-screened lawns, shaded parkland turf, and terrace planter walls.',
    description:
      'At the Range Forest Office in Airoli, Pragalbh Nursery developed and maintains a broad campus landscape—integrating radial cobblestone courtyards, raised lawn curbs edged with cascading Russelia, manicured hedges with Bird of Paradise accents, bamboo perimeter screens, and shaded parkland turf under mature canopy trees.',
    scopeHighlights: [
      'Curbed campus lawns bordered by dense bamboo groves',
      'Radial cobblestone courtyard landscaping and terracotta planter rows',
      'Shaded parkland lawn restoration and regular mowing operations',
      'Perimeter creeping foliage walls and flowering Russelia borders',
    ],
    coverImage: DOC_IMAGES.airoliForest[2],
    beforeAfterPairs: [],
    gallery: [
      {
        src: DOC_IMAGES.airoliForest[2],
        caption: 'Radial cobblestone courtyard bordered by raised lawn and cascading Russelia.',
        stage: 'Completed',
      },
      {
        src: DOC_IMAGES.airoliForest[0],
        caption: 'Freshly established lawn along stone curbing and bamboo perimeter grove.',
        stage: 'Completed',
      },
      {
        src: DOC_IMAGES.airoliForest[1],
        caption: 'Clipped hedge border with spherical topiaries and Bird of Paradise accents.',
        stage: 'Completed',
      },
      {
        src: DOC_IMAGES.airoliForest[3],
        caption: 'Shaded parkland turf beneath mature trees during routine lawn mowing.',
        stage: 'Completed',
      },
      {
        src: DOC_IMAGES.airoliForest[4],
        caption: 'Terracotta planter troughs and climbing green wall along cobblestone pathway.',
        stage: 'Completed',
      },
    ],
  },
  {
    id: 'terrace-garden-commercial-projects',
    slug: 'terrace-garden-projects',
    title: 'Terrace Garden & Commercial Deck Projects',
    location: 'Thane & Mumbai Region',
    serviceType: 'Terrace & Deck Planter Landscaping',
    category: 'Terrace Garden',
    summary:
      'Architectural terrace decks and commercial walkways styled with bespoke fibreglass planters, bamboo privacy screens, and tropical foliage.',
    description:
      'Across corporate rooftops, sky lounges, and commercial entrances, our terrace garden projects pair clean-lined black and white fibreglass planters with architectural bamboo screens, Philodendron Xanadu, Dracaena, and ornamental reeds—turning hard decks into calm outdoor rooms.',
    scopeHighlights: [
      'Custom rectangular and square lightweight terrace planters',
      'Bamboo privacy screens for rooftop pergolas and lounges',
      'Cobblestone driveway planter framing with architectural foliage',
      'Low-maintenance tropical plant selection for wind and sun exposure',
    ],
    coverImage: NURSERY_GALLERY.gazeboTerraceGarden[0],
    beforeAfterPairs: [],
    gallery: [
      {
        src: NURSERY_GALLERY.gazeboTerraceGarden[0],
        caption: 'Completed podium terrace garden featuring wooden gazebo, stone stepping-stone path, and lush palms.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.gazeboTerraceGarden[1],
        caption: 'Timber deck border and stepped lawn leading to the terrace pergola gazebo.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.gazeboTerraceGarden[2],
        caption: 'Terrace lawn view with Plumeria, crotons, and twin cylindrical stone planters.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.gazeboTerraceGarden[3],
        caption: 'Elevated podium garden walkway framed by Traveller’s Palms and seating gazebo.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.podiumCourts[0],
        caption: 'Podium recreational court framed by Bird of Paradise, red foliage, and curved walkways.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.podiumCourts[1],
        caption: 'Linear residential podium green corridor with palms and play zone.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.podiumCourts[2],
        caption: 'Striped turf walkways and landscaped podium courtyard along residential towers.',
        stage: 'Completed',
      },
      {
        src: DOC_IMAGES.terracePlanters[1],
        caption: 'Rooftop terrace deck lined with white fibreglass planters and bamboo privacy screens.',
        stage: 'Completed',
      },
      {
        src: DOC_IMAGES.terracePlanters[2],
        caption: 'Timber rooftop lounge deck with square white planters of lush Philodendron.',
        stage: 'Completed',
      },
      {
        src: DOC_IMAGES.terracePlanters[0],
        caption: 'Sleek black rectangular planters with Dracaena and reeds along cobblestone entry.',
        stage: 'Completed',
      },
    ],
  },
  {
    id: 'other-landscape-projects',
    slug: 'other-landscape-projects',
    title: 'Other Landscape Projects',
    location: 'Thane, Palghar & MMR Region',
    serviceType: 'Bungalow, Estate, Commercial & Maintenance Landscaping',
    category: 'Landscaping',
    summary:
      'Selected estate lawns, temple pavilions, industrial avenues, shaded corridor gardens, rockery lawns, and curvilinear hedge developments.',
    description:
      'A curated showcase of additional landscape executions across private estates, commercial campuses, and bungalow compounds—featuring circular stone tree rings, stepped granite terraces around carved pavilions, kidney-shaped pebble islands, contoured garden mounds, white-pebble scalloped borders, commercial avenue plantations, and sculpted curvilinear Ficus hedges.',
    scopeHighlights: [
      'Estate lawns with coconut palms and circular masonry tree rings',
      'Stepped granite hardscape around carved courtyard pavilions',
      'Contoured lawn mounds, commercial avenue borders, and rockery islands',
      'Curvilinear Ficus & Duranta hedge beds with spherical and conical topiaries',
    ],
    coverImage: DOC_IMAGES.otherLandscapes[1],
    beforeAfterPairs: [
      {
        label: 'Curvilinear Hedge & Topiary Garden Development',
        beforeImage: NURSERY_GALLERY.maintenanceCare.hedgeBedPrep,
        afterImage: NURSERY_GALLERY.maintenanceCare.completedCurvedHedges,
        beforeCaption: 'Before — Raised brick bed with curved masonry partitions and freshly prepared planting soil.',
        afterCaption: 'After — Dense sculpted double-ribbon Ficus hedges, groundcovers, and manicured topiaries.',
      },
    ],
    gallery: [
      {
        src: DOC_IMAGES.otherLandscapes[1],
        caption: 'Stepped granite terrace leading to a carved courtyard pavilion with palm and Canna beds.',
        stage: 'Completed',
      },
      {
        src: DOC_IMAGES.otherLandscapes[0],
        caption: 'Estate lawn framed by mature palms, circular stone beds, and clipped hedge borders.',
        stage: 'Completed',
      },
      {
        src: DOC_IMAGES.otherLandscapes[2],
        caption: 'Aerial view of open compound turf with kidney-shaped pebble and topiary islands.',
        stage: 'Completed',
      },
      {
        src: DOC_IMAGES.otherLandscapes[3],
        caption: 'Contoured garden mound planted with Plumeria, blooming shrubs, and Pandanus edging.',
        stage: 'Completed',
      },
      {
        src: DOC_IMAGES.otherLandscapes[4],
        caption: 'Wide manicured lawn fronting a shaded garden pavilion and bamboo screen.',
        stage: 'Completed',
      },
      {
        src: DOC_IMAGES.otherLandscapes[5],
        caption: 'Curved residential lawn with white pebble border, topiaries, and flagstone path.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.palmEstateOverlook,
        caption: 'Elevated estate view showing avenue palms, circular beds, and clipped topiaries.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.commercialAvenueBorder,
        caption: 'Commercial road frontage lined with Plumeria, Spider Lily, and trimmed hedge borders.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.campusLawnAerial,
        caption: 'Aerial view of expansive campus lawn with topiary clusters and perimeter palms.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.rockeryShadeLawn,
        caption: 'Shaded parkland lawn under mature canopy trees with white-pebble rockery border and topiaries.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.shadedCorridorPlanting[0],
        caption: 'Covered verandah corridor border planted with burgundy Cordyline, ferns, and bonsai topiaries.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.shadedCorridorPlanting[1],
        caption: 'Shaded side-corridor foliage garden thriving along architectural colonnade.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.soilscapeBedPrep,
        caption: 'Soilscape stage: prepared red-earth mound along cobblestone paving and bamboo screen.',
        stage: 'Before',
      },
      {
        src: NURSERY_GALLERY.maintenanceCare.hedgeBedPrep,
        caption: 'Raised curved masonry bed preparation and early sapling placement around palms.',
        stage: 'Before',
      },
      {
        src: NURSERY_GALLERY.maintenanceCare.completedCurvedHedges,
        caption: 'Completed curved Ficus & foliage ribbon hedges framed beneath mature palm trunks.',
        stage: 'After',
      },
      {
        src: NURSERY_GALLERY.maintenanceCare.topiaryBed1,
        caption: 'Conical topiary and golden Pandanus edge fronting multi-tier curved hedges.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.maintenanceCare.curvedBorderWalk,
        caption: 'Paved garden walkway lined with Rhoeo foliage, conical topiaries, and curved hedges.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.maintenanceCare.conicalTopiaryBorder,
        caption: 'Long perspective of raised planter border with Rhoeo, spherical and conical topiaries.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.maintenanceCare.courtyardBorderPatio,
        caption: 'Paved courtyard patio bordered by spherical topiaries and lush perimeter beds.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.maintenanceCare.hedgeTrimming1,
        caption: 'Scheduled pruning and hand-trimming of curvilinear hedges during maintenance visit.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.maintenanceCare.hedgeTrimming2,
        caption: 'Caretaker maintaining crisp hedge geometry and multi-species planter beds.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.maintenanceCare.borderWatering,
        caption: 'Routine watering and foliage hydration along compound planter borders.',
        stage: 'Completed',
      },
      {
        src: NURSERY_GALLERY.maintenanceCare.topiaryPlanting,
        caption: 'Gap-filling plantation and spherical Ficus topiary shaping along courtyard edge.',
        stage: 'Completed',
      },
    ],
  },
];
