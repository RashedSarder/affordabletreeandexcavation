import {
  Axe,
  CloudLightning,
  Droplet,
  Droplets,
  Layers,
  Route,
  Scissors,
  Shovel,
  Tractor,
  TreeDeciduous,
  Trees,
  WavesHorizontal,
  Waypoints,
  type LucideIcon,
} from "lucide-react";

/**
 * Service catalogue.
 *
 * Sources:
 *  - Alignable listing: full tree service, lot clearing, excavation work,
 *    new pond construction and maintenance/repair for established ponds,
 *    drainage (curtain drain, French drain, storm drain, swales, waterproofing).
 *  - Company logo: trimming, haul off, stump grinding, excavation.
 *  - Project brief: storm damage cleanup, grading & driveway preparation.
 *
 * `confirmed: false` marks services taken from the brief that are not yet
 * listed publicly by the company. Confirm them with the owner.
 */

export type ServiceCategory = "tree" | "excavation";

export interface Service {
  slug: string;
  category: ServiceCategory;
  title: string;
  /** One-line, customer-focused card description. */
  short: string;
  /** Opening paragraph on the service page. */
  intro: string;
  /** Additional paragraphs on the service page. */
  body: string[];
  /** Typical situations where customers call about this service. */
  situations: string[];
  /** What the work can involve. */
  scope: string[];
  icon: LucideIcon;
  /** SEO title phrase, e.g. "Tree Removal in White House, TN". */
  seoTitle: string;
  seoDescription: string;
  confirmed: boolean;
}

export const categories: Record<
  ServiceCategory,
  { label: string; href: string; eyebrow: string; title: string; description: string }
> = {
  tree: {
    label: "Tree Services",
    href: "/tree-services",
    eyebrow: "Tree Services",
    title: "Tree care and removal, start to haul off",
    description:
      "From a single overgrown limb to a lot full of unwanted trees: trimming, removal, stump grinding, storm cleanup and clearing for properties in and around White House, TN.",
  },
  excavation: {
    label: "Excavation",
    href: "/excavation",
    eyebrow: "Excavation Services",
    title: "Groundwork that moves your project forward",
    description:
      "Site preparation, land clearing, grading, drainage and pond construction: the earthwork that gets a property ready for what comes next.",
  },
};

export const services: Service[] = [
  // ---------------------------------------------------------------- Tree
  {
    slug: "tree-removal",
    category: "tree",
    title: "Tree Removal",
    short: "Professional removal of unwanted, damaged or hazardous trees, with haul off of the debris.",
    intro:
      "A tree that is dead, leaning, damaged or simply in the wrong place can put your home, driveway and outbuildings at risk. We remove unwanted trees and haul off what's left so your property is ready to use again.",
    body: [
      "Every removal starts with a look at the tree and what's around it: the house, fences, power lines, driveways and the space available to work. That determines whether a tree can come down in one piece or needs to be taken down in sections.",
      "Once the tree is down, the wood and brush can be hauled off, and the stump can be ground out so the area can be replanted, seeded or built on.",
    ],
    situations: [
      "Dead or dying trees close to the house",
      "Trees leaning toward structures, driveways or fences",
      "Trees damaged by storms, disease or pests",
      "Trees in the way of an addition, pool, shop or driveway",
      "Overcrowded trees shading out the rest of the yard",
    ],
    scope: [
      "Assessment of the tree and surrounding property",
      "Felling or sectional take-down where space is tight",
      "Cutting, cleanup and haul off of wood and brush",
      "Optional stump grinding after removal",
    ],
    icon: Axe,
    seoTitle: "Tree Removal in White House, TN",
    seoDescription:
      "Tree removal in White House, TN for dead, damaged, leaning and unwanted trees, with debris haul off and optional stump grinding. Call (615) 970-0360.",
    confirmed: true,
  },
  {
    slug: "tree-trimming",
    category: "tree",
    title: "Tree Trimming & Pruning",
    short: "Keep trees healthy and in bounds by taking care of overgrown or unwanted branches.",
    intro:
      "Overgrown limbs rub on roofs, hang over driveways, block light and can come down in the next storm. Trimming and pruning keeps your trees in shape and your property clear.",
    body: [
      "We trim back branches that are overhanging the house, crowding power service drops, blocking views or reaching over driveways and fence lines, and remove dead wood that's likely to fall.",
      "The cut branches are cleaned up and hauled off, so you're not left with a brush pile in the yard.",
    ],
    situations: [
      "Limbs touching or hanging over the roof",
      "Low branches over driveways, walkways and play areas",
      "Dead or broken branches high in the canopy",
      "Trees blocking light, views or the line of sight at a road",
    ],
    scope: [
      "Removing dead, broken and crossing branches",
      "Raising low limbs for clearance",
      "Cutting back limbs away from structures",
      "Cleanup and haul off of all trimmings",
    ],
    icon: Scissors,
    seoTitle: "Tree Trimming & Pruning in White House, TN",
    seoDescription:
      "Tree trimming and pruning in White House, TN: overhanging limbs, dead wood and clearance cuts, with cleanup and haul off. Call (615) 970-0360.",
    confirmed: true,
  },
  {
    slug: "stump-grinding",
    category: "tree",
    title: "Stump Grinding & Removal",
    short: "Grind out leftover stumps and reclaim usable yard space.",
    intro:
      "Old stumps are trip hazards, mower obstacles and eyesores, and they get in the way of new landscaping. Stump grinding takes them down below grade so you can use the space again.",
    body: [
      "A stump grinder chips the stump away below the surface of the ground, leaving a mix of wood chips and soil that can be raked out, backfilled and seeded.",
      "Whether it's one stump left from an old removal or a yard full of them, stump grinding is the fastest way to get the ground back.",
    ],
    situations: [
      "Stumps left behind after a past tree removal",
      "Stumps in the way of mowing, fencing or landscaping",
      "Stumps sending up new sprouts",
      "Preparing an area for sod, seed, patios or building",
    ],
    scope: [
      "Grinding stumps below ground level",
      "Surface root grinding where needed",
      "Cleanup of grindings",
    ],
    icon: TreeDeciduous,
    seoTitle: "Stump Grinding & Removal in White House, TN",
    seoDescription:
      "Stump grinding and stump removal in White House, TN. Clear old stumps and reclaim your yard. Call Affordable Tree Service & Excavation at (615) 970-0360.",
    confirmed: true,
  },
  {
    slug: "storm-damage-cleanup",
    category: "tree",
    title: "Storm Damage Cleanup",
    short: "Help with fallen trees, broken limbs and storm-related property cleanup.",
    intro:
      "Middle Tennessee storms can drop whole trees and scatter limbs across yards, driveways and fence lines. We help clear storm damage so you can get back in, get around and get your property back in order.",
    body: [
      "Storm cleanup can mean cutting up and removing trees that have come down, taking out hangers and broken tops still in the canopy, and clearing limbs and debris from the yard.",
      "If a tree is on your house or tangled in power lines, call your utility and emergency services first. Then call us about the cleanup.",
    ],
    situations: [
      "Trees down across driveways, yards or fences",
      "Broken or hanging limbs left in the canopy",
      "Uprooted trees and root balls",
      "Yards covered in storm debris",
    ],
    scope: [
      "Cutting up and removing fallen trees",
      "Taking down broken and hanging limbs",
      "Debris cleanup and haul off",
      "Stump grinding after cleanup, if needed",
    ],
    icon: CloudLightning,
    seoTitle: "Storm Damage Tree Cleanup in White House, TN",
    seoDescription:
      "Storm damage tree cleanup in White House, TN: fallen trees, broken limbs and debris removal. Call Affordable Tree Service & Excavation at (615) 970-0360.",
    confirmed: false,
  },
  {
    slug: "lot-clearing",
    category: "tree",
    title: "Lot & Land Clearing",
    short: "Clear trees, brush and vegetation to get land ready for what's next.",
    intro:
      "Turning an overgrown lot into usable land starts with clearing it. We clear trees, brush and undergrowth from residential lots and acreage so you can build, fence, farm or simply see your property again.",
    body: [
      "Lot clearing can be selective, keeping the trees you want and removing the rest, or a full clear of the area you plan to use.",
      "Because we also do excavation, the same company can take a cleared lot straight into stump removal, grading and site preparation.",
    ],
    situations: [
      "Building a new home, barn or shop",
      "Opening up overgrown acreage or fence lines",
      "Clearing brush and small trees from a back lot",
      "Creating space for pasture, gardens or a driveway",
    ],
    scope: [
      "Tree and brush removal",
      "Selective clearing to keep the trees you want",
      "Haul off of cleared material",
      "Follow-on stump removal and grading",
    ],
    icon: Trees,
    seoTitle: "Lot Clearing in White House, TN",
    seoDescription:
      "Lot and land clearing in White House, TN: trees, brush and undergrowth cleared for building, fencing and new projects. Call (615) 970-0360.",
    confirmed: true,
  },

  // ----------------------------------------------------------- Excavation
  {
    slug: "excavation-site-preparation",
    category: "excavation",
    title: "Excavation & Site Preparation",
    short: "Prepare properties and land for construction and improvement projects.",
    intro:
      "Every build starts in the dirt. We handle the excavation and site preparation that gets a property ready for a new home, addition, shop, barn or other improvement project.",
    body: [
      "Site preparation covers the work between a raw piece of ground and a site that's ready to build: digging, moving and shaping soil, and setting the site up to drain.",
      "With tree service and excavation under one company, clearing, stump removal and groundwork can be handled together instead of coordinating separate contractors.",
    ],
    situations: [
      "Preparing a lot for a new home or building",
      "Pads for shops, barns, garages and sheds",
      "Additions and outdoor living projects",
      "General digging and earthmoving",
    ],
    scope: [
      "Excavation and earthmoving",
      "Building pad preparation",
      "Cut and fill to shape the site",
      "Coordinating clearing and groundwork together",
    ],
    icon: Shovel,
    seoTitle: "Excavation & Site Preparation in White House, TN",
    seoDescription:
      "Excavation contractor in White House, TN for site preparation, building pads and earthmoving. Call Affordable Tree Service & Excavation at (615) 970-0360.",
    confirmed: true,
  },
  {
    slug: "land-clearing",
    category: "excavation",
    title: "Land Clearing",
    short: "Remove unwanted vegetation and prepare land for development.",
    intro:
      "Raw land usually needs more than a chainsaw. Land clearing with equipment removes trees, brush and the root mass so the ground is ready for grading, building or new use.",
    body: [
      "We clear vegetation and prepare the ground for the next phase of your project, whether that's a homesite, driveway, pasture or a larger development.",
      "Clearing and excavation from the same company means your site can go straight from cleared to graded without waiting on another crew.",
    ],
    situations: [
      "Homesites and building lots",
      "Driveway and access routes",
      "Reclaiming overgrown fields and fence rows",
      "Preparing land for development",
    ],
    scope: [
      "Tree, brush and undergrowth removal",
      "Root and stump removal",
      "Debris haul off",
      "Rough grading after clearing",
    ],
    icon: Tractor,
    seoTitle: "Land Clearing in White House, TN",
    seoDescription:
      "Land clearing in White House, TN for homesites, driveways and development, with root removal and grading. Call (615) 970-0360.",
    confirmed: true,
  },
  {
    slug: "grading-driveway-preparation",
    category: "excavation",
    title: "Grading & Driveway Preparation",
    short: "Shape and level ground to improve access and surface conditions.",
    intro:
      "Good grading is what makes a yard drain, a driveway hold up and a building site sit right. We shape and level ground to improve access and fix problem areas.",
    body: [
      "Grading moves soil to set the right slopes, filling low spots and cutting down high ones, so water moves away from where it shouldn't be.",
      "For driveways, the ground is shaped and prepared so the finished surface has a solid, well-drained base.",
    ],
    situations: [
      "New or rebuilt gravel driveways",
      "Uneven, rutted or washed-out areas",
      "Yards that hold water near the house",
      "Final grading after construction",
    ],
    scope: [
      "Rough and finish grading",
      "Driveway subgrade preparation",
      "Leveling and slope correction",
      "Grading to direct surface water",
    ],
    icon: Route,
    seoTitle: "Grading & Driveway Preparation in White House, TN",
    seoDescription:
      "Land grading and driveway preparation in White House, TN: leveling, slope correction and driveway base prep. Call (615) 970-0360.",
    confirmed: false,
  },
  {
    slug: "drainage-solutions",
    category: "excavation",
    title: "Drainage Solutions",
    short: "Address standing water and runoff with the right drainage approach.",
    intro:
      "Standing water, soggy yards, washouts and wet crawlspaces all come down to water going where it shouldn't. We help solve drainage problems with the approach that fits the property.",
    body: [
      "Fixing drainage usually means a combination of methods: regrading, swales to carry surface water, and French, curtain or storm drains to move water below ground.",
      "We look at where the water comes from, where it collects and where it can be sent, then recommend a solution for your situation.",
    ],
    situations: [
      "Water pooling in the yard after rain",
      "Runoff washing out beds, driveways or slopes",
      "Water collecting against the foundation",
      "Wet crawlspaces and basements",
    ],
    scope: [
      "Evaluating where water comes from and collects",
      "French, curtain and storm drain installation",
      "Swales and regrading for surface water",
      "Waterproofing-related drainage work",
    ],
    icon: Droplets,
    seoTitle: "Drainage Solutions in White House, TN",
    seoDescription:
      "Yard and property drainage solutions in White House, TN: French drains, curtain drains, storm drains, swales and grading. Call (615) 970-0360.",
    confirmed: true,
  },
  {
    slug: "french-storm-drains",
    category: "excavation",
    title: "French & Storm Drain Installation",
    short: "Drains designed to help move water away from your home and yard.",
    intro:
      "French drains and storm drains collect water and carry it away underground, out of the yard and away from your home.",
    body: [
      "A French drain is a gravel-filled trench with perforated pipe that collects groundwater and surface water and carries it to a better outlet.",
      "Storm drains collect runoff, often from downspouts, driveways and low areas, and carry it through solid pipe to a safe discharge point.",
    ],
    situations: [
      "Low spots that stay wet for days",
      "Downspouts dumping water next to the house",
      "Runoff from driveways and hillsides",
      "Water crossing walkways and patios",
    ],
    scope: [
      "Trenching and pipe installation",
      "Gravel and fabric for French drains",
      "Catch basins and downspout connections",
      "Outlet and discharge points",
    ],
    icon: Layers,
    seoTitle: "French Drain & Storm Drain Installation in White House, TN",
    seoDescription:
      "French drain and storm drain installation in White House, TN to move water away from your home and yard. Call (615) 970-0360.",
    confirmed: true,
  },
  {
    slug: "pond-construction",
    category: "excavation",
    title: "Pond Construction & Repair",
    short: "New pond construction, plus maintenance and repair for established ponds.",
    intro:
      "A well-built pond adds beauty, wildlife and water for livestock. We build new ponds and handle maintenance and repair for established ponds.",
    body: [
      "New pond construction involves choosing the right spot, excavating the basin and building up the dam and banks to hold water.",
      "For existing ponds, maintenance and repair work can address problems that develop over time with the banks, dam and basin.",
    ],
    situations: [
      "Adding a new pond to your land",
      "Livestock or farm ponds",
      "Existing ponds that need repair",
      "Ponds that need maintenance work",
    ],
    scope: [
      "Site selection and layout",
      "Basin excavation and dam construction",
      "Bank shaping",
      "Maintenance and repair of established ponds",
    ],
    icon: WavesHorizontal,
    seoTitle: "Pond Construction & Repair in White House, TN",
    seoDescription:
      "Pond construction in White House, TN: new ponds plus maintenance and repair for established ponds. Call Affordable Tree Service & Excavation at (615) 970-0360.",
    confirmed: true,
  },
  {
    slug: "swales-water-management",
    category: "excavation",
    title: "Swales & Water Management",
    short: "Grade the ground to direct surface water where it should go.",
    intro:
      "A swale is a shallow, graded channel that guides surface water across your property and away from problem areas, without pipes.",
    body: [
      "Swales work with the natural slope of your land, collecting runoff and carrying it to a safe outlet, ditch or drain.",
      "They're often combined with grading and underground drains as part of a complete water management plan.",
    ],
    situations: [
      "Sheet flow running toward the house",
      "Water crossing the yard from neighboring land",
      "Erosion and washouts on slopes",
      "Wet areas between buildings",
    ],
    scope: [
      "Shaping swales and channels",
      "Grading to redirect surface water",
      "Tying into drains and outlets",
    ],
    icon: Waypoints,
    seoTitle: "Swales & Water Management in White House, TN",
    seoDescription:
      "Swales, grading and surface water management in White House, TN. Redirect runoff away from your home. Call (615) 970-0360.",
    confirmed: true,
  },
  {
    slug: "curtain-drains-waterproofing",
    category: "excavation",
    title: "Curtain Drains & Waterproofing",
    short: "Intercept groundwater before it reaches your foundation.",
    intro:
      "A curtain drain intercepts groundwater moving downhill toward your home and carries it away, often as part of keeping a foundation, crawlspace or basement dry.",
    body: [
      "Curtain drains are installed uphill of the area you want to protect, catching water that moves through the soil before it reaches the foundation.",
      "Along with grading and other drains, they're one of the tools used in waterproofing-related drainage work.",
    ],
    situations: [
      "Homes built below a slope",
      "Damp crawlspaces and basements",
      "Water seeping toward the foundation",
      "Saturated ground uphill of the house",
    ],
    scope: [
      "Locating and trenching the drain line",
      "Perforated pipe, gravel and fabric",
      "Routing water to a safe outlet",
      "Waterproofing-related drainage work",
    ],
    icon: Droplet,
    seoTitle: "Curtain Drains & Waterproofing in White House, TN",
    seoDescription:
      "Curtain drain installation and waterproofing-related drainage in White House, TN to keep water away from your foundation. Call (615) 970-0360.",
    confirmed: true,
  },
];

export const treeServices = services.filter((s) => s.category === "tree");
export const excavationServices = services.filter((s) => s.category === "excavation");

export function serviceHref(s: Pick<Service, "slug" | "category">) {
  return `${categories[s.category].href}/${s.slug}`;
}

export function estimateHref(slug?: string) {
  return slug ? `/contact?service=${slug}#estimate` : "/contact#estimate";
}

export function getService(category: ServiceCategory, slug: string) {
  return services.find((s) => s.category === category && s.slug === slug);
}
