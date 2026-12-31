import type { Town } from "./types"

/**
 * Towns with a hub but no service pages yet. To publish one, add its copy to
 * `services` (see doylestown.ts for the shape). Until then `serviceNotes`
 * supplies the text on the hub's service cards.
 *
 * Sources
 * - Lansdale leaf pickup: https://www.lansdale.org/873/Fall-Leaf-Removal-and-Spring-Clean-Up
 * - Ambler yard waste: https://boroughofambler.com/departments/trash-recycling-yard-waste/
 * - Perkasie leaves: https://perkasieborough.org/departments/public-works/services/leaf-collection/
 * - Warminster yard waste: https://warminstertownship.org/trash-information/
 * - Lower Makefield drop-off (2026): https://www.lmt.org/information/yard-waste-drop-off-information/
 * - Buckingham soil, described from a site west of Jamison: https://soilseries.sc.egov.usda.gov/OSD_Docs/B/BUCKINGHAM.html
 * - Chalfont soil: https://soilseries.sc.egov.usda.gov/OSD_Docs/C/CHALFONT.html
 * - Deer and arborvitae: https://extension.psu.edu/the-mighty-arborvitae
 */
export const otherTowns: readonly Town[] = [
  {
    slug: "lansdale-pa",
    county: "Montgomery County",
    schemaType: "City",
    metaDescription:
      "Landscaping in Lansdale, PA: mulching, spring and fall cleanups, weed control, bush trimming and aeration for homes in and around the Borough. Free quotes.",
    summary:
      "Neat beds, trimmed shrubs and cleared leaves for Lansdale homes, from downtown twins to the neighborhoods at the edge of the Borough.",
    intro: [
      "Lansdale is one of the busier boroughs in our Montgomery County area, and its yards are as varied as its housing: twins and rows near the center, capes and ranchers farther out, newer homes around the edges.",
      "Most don't need a full redesign. They need the beds cleaned out, a sharp edge, fresh mulch and someone reliable to deal with the leaves. That's the work we do every week.",
    ],
    localHeading: "Good to Know in Lansdale",
    localPoints: [
      {
        title: "Two fall leaf pickups.",
        description:
          "The Borough schedules them for the second full week of November and the first full week of December. Leaves that fall in between, or after, are up to you.",
      },
      {
        title: "One in spring.",
        description:
          "Its date moves with the weather, and notices go out by mail beforehand. It's for leaves, small branches and shrubs only.",
      },
      {
        title: "Shared walls, shared beds.",
        description:
          "With twins, one half can look finished while the other doesn't. If your neighbor is interested as well, ask us to quote both sides.",
      },
    ],
    faqs: [
      {
        question: "Can I use the Borough pickup and still hire you?",
        answer:
          "Of course. Some customers handle the early leaves themselves and bring us in for a final cleanup of the lawn and beds.",
      },
      {
        question: "Which nearby areas do you cover?",
        answer:
          "North Wales, Ambler, Chalfont and the townships around Lansdale. Send us your address and we'll confirm.",
      },
    ],
    nearby: ["north-wales-pa", "chalfont-pa", "ambler-pa", "perkasie-pa"],
    updated: "2026-12-31",
    serviceNotes: {
      mulching:
        "Fresh mulch for front beds, tree rings and side yards. On a twin, matching the color with the other half makes both homes look better.",
      "spring-cleanup":
        "We clear the beds and edges in one go, so you aren't saving bags for the Borough's single spring pickup.",
      "weed-control":
        "Weeds along alleys, driveways and fence lines get treated first and pulled a week later, then blocked with pre-emergent.",
      "bush-trimming":
        "Hedges between close neighbors and shrubs under front windows, cut back to a size that suits the lot.",
      "fall-cleanup-leaf-removal":
        "Miss the November or December pickup week and the leaves are yours until spring. We come when your trees are bare and take everything.",
      "aeration-overseeding":
        "Small, hard-working lawns pack down fast. We pull cores and seed the thin areas so they can fill in.",
    },
    services: {},
  },
  {
    slug: "buckingham-pa",
    county: "Bucks County",
    schemaType: "Place",
    metaDescription:
      "Landscaping in Buckingham, PA for larger lots and country properties: mulching, cleanups, weed control, bush trimming and aeration. Free on-site quotes.",
    summary:
      "Bigger lots, longer borders and open fields next door. We bring enough crew to get Buckingham properties finished in a visit, not a month of weekends.",
    intro: [
      "Buckingham Township still feels like the country, with preserved farmland, old stone houses and newer homes on generous lots. The scale is what sets it apart. A spring cleanup here can involve more bed than a whole block in town.",
      "That's where a crew makes the difference. We size the team to the property, and we quote in person because acreage alone doesn't tell us how much bed there is.",
    ],
    localHeading: "Looking After a Larger Property",
    localPoints: [
      {
        title: "Decide what to keep formal.",
        description:
          "Not every bed on a big lot needs the same care. Many owners keep the house and driveway beds sharp and let the far edges stay natural. We can price it by area.",
      },
      {
        title: "Ground that holds water.",
        description:
          "The Buckingham soil series is described by the USDA as somewhat poorly drained, with a dense layer below that slows water. Low beds may need lighter mulch and careful timing in spring.",
      },
      {
        title: "Wind and field weeds.",
        description:
          "Homes beside open ground get a steady supply of weed seed. Pre-emergent and full mulch coverage matter more here than behind a fence in town.",
      },
    ],
    faqs: [
      {
        question: "Do you deliver mulch in bulk?",
        answer:
          "Yes, for both large and small properties. We bring it, spread it and clean up afterward. The quote covers all of it.",
      },
      {
        question: "Can the work be split into phases?",
        answer:
          "Yes. We can start with the areas that matter most and schedule the rest later. We'll break the quote up so you can see each part.",
      },
    ],
    nearby: ["furlong-pa", "doylestown-pa", "new-hope-pa", "jamison-pa", "newtown-pa"],
    updated: "2026-12-31",
    serviceNotes: {
      mulching:
        "Bulk mulch, delivered and spread across long borders and big tree rings, with an even depth from the first bed to the last.",
      "spring-cleanup":
        "Long borders take one person weeks of evenings. We bring a crew sized to the property for the debris, cutbacks, weeds and edges.",
      "weed-control":
        "Farm fields next door mean fresh seed on every breeze. We plan pre-emergent and return visits around that.",
      "bush-trimming":
        "From formal hedges by the house to overgrown screens along the road, trimmed with the right timing for each.",
      "fall-cleanup-leaf-removal":
        "We focus on lawns, drives and house beds, and leave the woods and field edges natural, so you don't pay to rake a forest.",
      "aeration-overseeding":
        "You don't have to do the whole property. Many owners aerate and seed the lawn around the house and leave the outer acreage.",
    },
    services: {},
  },
  {
    slug: "chalfont-pa",
    county: "Bucks County",
    schemaType: "City",
    metaDescription:
      "Landscaping in Chalfont, PA: mulching, spring and fall cleanups, weed control, bush trimming and aeration, planned around slow-draining soil. Free quotes.",
    summary:
      "Practical yard care for Chalfont and New Britain homes, with timing that respects how long the ground here can stay wet.",
    intro: [
      "Chalfont sits where branches of the Neshaminy Creek come together, and it lends its name to a soil that explains a lot about local yards. If your lawn is spongy until April, you're in good company.",
      "We serve the Borough and the surrounding neighborhoods that share its mailing address, including much of New Britain Township. It's just down the road from our Doylestown base.",
    ],
    localHeading: "Working With Chalfont Soil",
    localPoints: [
      {
        title: "Wet from November to March.",
        description:
          "In the USDA's description, Chalfont soil has a seasonal water table only about six to eighteen inches down through those months. Roots, mulch and lawn equipment all have to contend with that.",
      },
      {
        title: "Spring work pays off when it waits.",
        description:
          "Crossing a saturated lawn with loaded wheelbarrows does lasting damage. If your yard is slow to dry, we'll schedule you later in the spring.",
      },
      {
        title: "Lawns that compact easily.",
        description:
          "Soil that's walked on while wet packs tight. Aeration in early fall, when the ground has dried out, helps open it back up.",
      },
    ],
    faqs: [
      {
        question: "Can you help with a yard that never dries out?",
        answer:
          "We do take on drainage projects. Ask for one to be looked at with your quote, so we can tell you whether it's a grading, downspout or soil problem.",
      },
      {
        question: "Do you cover New Britain?",
        answer: "Yes, both New Britain Borough and New Britain Township.",
      },
    ],
    nearby: ["doylestown-pa", "warrington-pa", "lansdale-pa", "north-wales-pa"],
    updated: "2026-12-31",
    serviceNotes: {
      mulching:
        "We keep the layer moderate on wet ground, since thick mulch over soggy soil can suffocate roots.",
      "spring-cleanup":
        "Booked for when your yard can take foot traffic. In a wet year, that may mean a few weeks after the rest of the county.",
      "weed-control":
        "Sedges and other moisture lovers need a different approach from dandelions. We work out which you have first.",
      "bush-trimming":
        "Shrubs in damp soil are prone to thinning and dieback. We cut out the dead wood and tell you if a plant isn't coming back.",
      "fall-cleanup-leaf-removal":
        "Clearing leaves before the ground saturates for winter keeps them from matting into a wet sheet over the grass.",
      "aeration-overseeding":
        "This is one of the most useful things you can do for a Chalfont lawn. We time it for when the soil is moist but firm.",
    },
    services: {},
  },
  {
    slug: "yardley-pa",
    county: "Bucks County",
    schemaType: "City",
    metaDescription:
      "Landscaping in Yardley, PA and Lower Makefield: mulching, cleanups, weed control, bush trimming and aeration, with debris hauled away. Free quotes.",
    summary:
      "River-town gardens in the Borough and leafy streets in Lower Makefield, cleaned up and kept up, with nothing left for you to haul.",
    intro: [
      "Yardley Borough is a narrow strip between the Delaware River and the hills behind it, with the canal running through. Most people with a Yardley address actually live in Lower Makefield Township, where the lots are larger and the trees are tall.",
      "We work in both. Near the river it's often small, established gardens. In Lower Makefield it's foundation beds, tree rings and a serious amount of leaves.",
    ],
    localHeading: "Getting Rid of Yard Waste Near Yardley",
    localPoints: [
      {
        title: "Township drop-off has limits.",
        description:
          "Lower Makefield opens its yard waste site to residents on set dates only. In 2026 there were eight. Material has to be loose, because bags aren't allowed in the yard.",
      },
      {
        title: "Ornamental grasses aren't accepted there.",
        description:
          "Neither are bamboo, root balls or anything with dirt attached. Those are exactly what a good spring cleanup produces, and we take them away for you.",
      },
      {
        title: "Mature trees, shaded lawns.",
        description:
          "Under a full canopy, grass thins and moss moves in. We can help you decide between overseeding and turning the area into a bed.",
      },
    ],
    faqs: [
      {
        question: "Do you serve Lower Makefield Township?",
        answer: "Yes, along with Yardley Borough and nearby Newtown.",
      },
      {
        question: "Will my beds near the river be a problem?",
        answer:
          "Not usually, but tell us if they flood. Shredded mulch holds better than bark nuggets, though nothing stays put in moving water, and we'd plan the job with that in mind.",
      },
    ],
    nearby: ["newtown-pa", "new-hope-pa", "buckingham-pa"],
    updated: "2026-12-31",
    serviceNotes: {
      mulching:
        "Shredded mulch in natural tones suits the older river-town gardens. In Lower Makefield, black remains a favorite around foundation beds.",
      "spring-cleanup":
        "Grass clumps, stalks and roots with soil on them can't go to the Township yard. They come with us instead.",
      "weed-control":
        "Vines like the canal banks and creek edges, and they don't stop at your fence. We treat them where they cross over.",
      "bush-trimming":
        "Tall hedges, azaleas under old trees, hollies by the front door. We trim each one when it can best handle it.",
      "fall-cleanup-leaf-removal":
        "No loading the car, no waiting for a drop-off Saturday. Leaves are cleared from lawn and beds and driven away.",
      "aeration-overseeding":
        "Under Lower Makefield's big trees we check the light first, then aerate and seed where grass has a fair chance.",
    },
    services: {},
  },
  {
    slug: "ambler-pa",
    county: "Montgomery County",
    schemaType: "City",
    metaDescription:
      "Landscaping in Ambler, PA: mulching, spring and fall cleanups, weed control, bush trimming and aeration for borough and nearby township homes. Free quotes.",
    summary:
      "Hillside borough gardens and roomy township lots around Ambler, with beds mulched, shrubs shaped and debris gone the same day.",
    intro: [
      "Ambler's streets climb away from the Wissahickon and Butler Avenue, so a lot of front yards here are sloped, terraced or held up by a wall. Around the Borough, in Lower Gwynedd, Upper Dublin and Whitpain, the lots open up and the plantings get larger.",
      "We cover the whole area as part of our Montgomery County work. Tell us about steps, walls and parking when you ask for a quote, because on a hill they shape the job.",
    ],
    localHeading: "Yard Care on Ambler's Hills",
    localPoints: [
      {
        title: "Mulch that won't slide.",
        description:
          "On a banked front bed we use shredded, triple-ground mulch and cut a firm lower edge. It holds far better than bark chips after a summer storm.",
      },
      {
        title: "Borough yard waste has its own rules.",
        description:
          "Ambler collects it separately from trash, in paper bags or unlined cans. No plastic bags and no grass clippings. Debris from our jobs goes with us, so none of that is your problem.",
      },
      {
        title: "Tight streets.",
        description:
          "Parking near the center fills up early. If you can save a spot out front, the crew spends its time on your yard instead of walking.",
      },
    ],
    faqs: [
      {
        question: "Do you serve Lower Gwynedd, Upper Dublin and Blue Bell?",
        answer: "Yes, we work throughout the Ambler area. Send your address and we'll confirm.",
      },
      {
        question: "My front yard is a steep bank. What are my options?",
        answer:
          "Ground covers and low shrubs with mulch between them are usually easier to live with than mowing a slope. We can clean up what's there or quote new planting.",
      },
    ],
    nearby: ["north-wales-pa", "lansdale-pa", "warrington-pa", "warminster-pa"],
    updated: "2026-12-31",
    serviceNotes: {
      mulching:
        "Banked beds and terraces get shredded mulch and a firm lower edge, so it's still there after a thunderstorm.",
      "spring-cleanup":
        "Debris collects at the bottom of a slope and behind retaining walls. We clear those pockets as well as the beds.",
      "weed-control":
        "Wall joints, steps and steep banks are awkward to weed by hand. We spot treat them, then clear what's left.",
      "bush-trimming":
        "Shrubs on top of a wall look twice as tall from the street. We bring them down to scale and catch the clippings.",
      "fall-cleanup-leaf-removal":
        "Every leaf on a hill ends up on the steps or by the storm drain. We clear those first, then the lawn and beds.",
      "aeration-overseeding":
        "On sloped lawns, water runs off before it soaks in. Core holes help it get down to the roots.",
    },
    services: {},
  },
  {
    slug: "perkasie-pa",
    county: "Bucks County",
    schemaType: "City",
    metaDescription:
      "Landscaping in Perkasie, PA: mulching, spring and fall cleanups, weed control, bush trimming and aeration across Upper Bucks. Free on-site quotes.",
    summary:
      "Mulch, cleanups and trimming for Upper Bucks, covering Perkasie, Sellersville and the countryside between.",
    intro: [
      "Perkasie has an old-fashioned town center and a ring of neighborhoods that quickly give way to fields and woods. We look after yards across this part of Upper Bucks, including Sellersville next door.",
      "Being farther north, spring can run a little behind the lower end of the county. We take that into account when we schedule cleanups and mulch up here.",
    ],
    localHeading: "Good to Know in Perkasie",
    localPoints: [
      {
        title: "Curbside leaves end in mid-December.",
        description:
          "In 2026 the Borough's last pickup was for leaves at the curb by December 13. Anything that came down later had to wait or go to the recycling center.",
      },
      {
        title: "Spring collection is announced in March.",
        description:
          "Perkasie also runs a spring leaf program and takes yard waste year-round at the Borough Recycling Center on South 9th Street. If you'd rather not load the car, we haul it.",
      },
      {
        title: "Edge-of-town yards.",
        description:
          "Backing onto fields or woods is lovely until the vines arrive. A yearly cut-back along that line is much easier than reclaiming it after five.",
      },
    ],
    faqs: [
      {
        question: "Do you come up to Sellersville and Quakertown?",
        answer:
          "Yes, we cover much of Upper Bucks. Include your full address with your request so we can confirm and group visits sensibly.",
      },
      {
        question: "When should I book a spring cleanup in Perkasie?",
        answer:
          "Get in touch in late winter. Our spring calendar fills from April on, and an early quote gives you a better choice of weeks.",
      },
    ],
    nearby: ["chalfont-pa", "lansdale-pa", "doylestown-pa"],
    updated: "2026-12-31",
    serviceNotes: {
      mulching:
        "Mulch season starts a little later up here. We'd rather wait for the soil to warm than cover cold, wet beds in March.",
      "spring-cleanup":
        "Branches, stalks and leaves from a long Upper Bucks winter, all cleared in one visit and taken with us.",
      "weed-control":
        "Where a yard meets a field or tree line, we hold that edge with treatment, hand pulling and mulch.",
      "bush-trimming":
        "Hedgerows and foundation shrubs kept in bounds, so the woods don't gradually move up to the back door.",
      "fall-cleanup-leaf-removal":
        "When the Borough trucks have finished for the year, we can still come out for the last of the oaks.",
      "aeration-overseeding":
        "Grass seed needs warm soil, so the fall window closes sooner in this part of the county. Ask early.",
    },
    services: {},
  },
  {
    slug: "furlong-pa",
    county: "Bucks County",
    schemaType: "Place",
    metaDescription:
      "Landscaping in Furlong, PA, minutes from our Doylestown base: mulching, cleanups, weed control, bush trimming and aeration. Free on-site quotes.",
    summary:
      "A small community just outside Doylestown, and one of the closest places we work to home.",
    intro: [
      "Furlong isn't a town of its own. It's a community along York Road, mostly in Buckingham Township, with neighborhoods of family homes set among farms and orchards. It's also just a few miles from our Doylestown base.",
      "Yards here tend to have generous front beds and long driveway borders. Kept clean and mulched they look terrific, and they're a lot for one person to keep up.",
    ],
    localHeading: "Typical Furlong Projects",
    localPoints: [
      {
        title: "Driveway and mailbox beds.",
        description:
          "They're the first thing visitors see and the first to get hit by salt and plows. We rework the edge and refresh the mulch each spring.",
      },
      {
        title: "Island beds in open lawn.",
        description:
          "Grass creeps into them from every side. A deep, hand-cut edge once a year keeps the shape you started with.",
      },
      {
        title: "Shrubs that screen the road.",
        description:
          "A hedge doing privacy duty needs regular, light trims to stay thick at the bottom. Hard cuts after years of neglect leave gaps.",
      },
    ],
    faqs: [
      {
        question: "My address says Furlong but my township is Buckingham. Does it matter?",
        answer:
          "Not to us. It does matter for things like yard waste collection, which your township handles, so check there for its rules.",
      },
      {
        question: "Can one crew handle mulch, trimming and weeding together?",
        answer:
          "Yes, and it's usually the most efficient way. Weed treatment is the exception: it works best about a week before the rest.",
      },
    ],
    nearby: ["buckingham-pa", "doylestown-pa", "jamison-pa", "new-hope-pa"],
    updated: "2026-12-31",
    serviceNotes: {
      mulching:
        "Driveway borders, island beds and mailbox plantings, all in one matching color with a clean line around each.",
      "spring-cleanup":
        "Salt, gravel and snow-plow scrapes come out of the roadside beds first. Then we work back toward the house.",
      "weed-control":
        "Island beds get weeds from all sides. We cut a deep edge and put down pre-emergent to protect the middle.",
      "bush-trimming":
        "Privacy hedges along York Road and the side streets, trimmed little and often so they stay full to the ground.",
      "fall-cleanup-leaf-removal":
        "Open lots catch leaves from everyone upwind. We gather them from the lawn, the beds and the fence corners.",
      "aeration-overseeding":
        "Wide, sunny lawns respond well to core aeration. Expect the thin areas by the driveway to need seed the most.",
    },
    services: {},
  },
  {
    slug: "jamison-pa",
    county: "Bucks County",
    schemaType: "Place",
    metaDescription:
      "Landscaping in Jamison, PA and Warwick Township: mulching, spring and fall cleanups, weed control, bush trimming and aeration. Free on-site quotes.",
    summary:
      "Family neighborhoods in Warwick Township with maturing trees, busy lawns and beds that are ready for a reset.",
    intro: [
      "Jamison is the heart of Warwick Township, and much of it was built as family neighborhoods over the past few decades. The saplings from back then are real trees now. They bring shade, roots and leaves the yard didn't have when it was new.",
      "That changes what the landscape needs. Beds planted for full sun may be struggling, and lawns under the trees may be thinning. We can clean up, trim and mulch what's working and point out what isn't.",
    ],
    localHeading: "What's Going On Under a Jamison Lawn",
    localPoints: [
      {
        title: "A local soil with a hard layer.",
        description:
          "The USDA's reference site for Buckingham soil is just over a mile west of Jamison. It's rated somewhat poorly drained, with a dense layer that slows water on its way down.",
      },
      {
        title: "What that means for you.",
        description:
          "On ground like that, puddles linger and roots stay shallow. Regular aeration, moderate mulch depth and working when it's dry all help.",
      },
      {
        title: "Play space and paws.",
        description:
          "Backyards here get used. If the lawn is worn to dirt in places, overseed in early fall and give those spots a rest while they fill in.",
      },
    ],
    faqs: [
      {
        question: "Do you do playground mulch?",
        answer:
          "Yes. We offer mulch made for play areas. Tell us the size of the space and we'll include it in your quote.",
      },
      {
        question: "Do you serve all of Warwick Township?",
        answer:
          "Yes, and neighboring Warrington, Warminster and Buckingham as well.",
      },
    ],
    nearby: ["warminster-pa", "warrington-pa", "furlong-pa", "doylestown-pa", "buckingham-pa"],
    updated: "2026-12-31",
    serviceNotes: {
      mulching:
        "Mulch for foundation beds and tree rings, plus playground mulch for the swing set, in the same visit.",
      "spring-cleanup":
        "The first warm weekend always arrives before the beds are ready. We get them cleared, cut back and edged ahead of it.",
      "weed-control":
        "Thinning shrubs leave gaps, and gaps fill with weeds. We treat, pull, and close them up with mulch.",
      "bush-trimming":
        "Shrubs planted when the neighborhood was new are often two sizes too big now. We'll show you what can be brought back.",
      "fall-cleanup-leaf-removal":
        "Those saplings grew up. If you're raking three times what you used to, let us take over from here.",
      "aeration-overseeding":
        "With a dense layer below the surface, soil here packs down readily. A yearly aeration keeps the top few inches open.",
    },
    services: {},
  },
  {
    slug: "warrington-pa",
    county: "Bucks County",
    schemaType: "Place",
    metaDescription:
      "Landscaping in Warrington, PA: mulching, spring and fall cleanups, weed control, bush trimming and aeration for Township homes. Free on-site quotes.",
    summary:
      "Mulch, cleanups and trimming for Warrington neighborhoods on both sides of Easton Road, new and well established.",
    intro: [
      "Warrington has grown a lot, and you can almost date a street by its landscaping. Newer developments have young trees and small shrubs in wide beds. Established ones have full hedges, big maples and mulch that's been topped up for years.",
      "Those yards need different things. A new one needs weeds kept out while the plants fill in. An older one more often needs thinning, trimming and some old mulch taken away.",
    ],
    localHeading: "Newer Yard or Older Yard?",
    localPoints: [
      {
        title: "If your landscaping is new.",
        description:
          "Open soil between small plants is where weeds get going. Good coverage and pre-emergent in the first few springs save a lot of pulling later.",
      },
      {
        title: "If it's been there twenty years.",
        description:
          "Check how deep the mulch really is. Layer on layer can bury trunks and hold beds above the lawn. Sometimes the right job is taking some out.",
      },
      {
        title: "If you're somewhere in between.",
        description:
          "This is the time to start a yearly trim. Shrubs are simplest to keep at the size you want before they pass it.",
      },
    ],
    faqs: [
      {
        question: "Can you take over the whole yard for the season?",
        answer:
          "Yes. Our annual packages combine seasonal cleanups, mulch and ongoing care, and some include weekly mowing. Ask about them when you request a quote.",
      },
      {
        question: "Do you remove old mulch?",
        answer:
          "Yes, when it's needed. We'll check the depth at the quote and only recommend it if the build-up is causing a problem.",
      },
    ],
    nearby: ["warminster-pa", "chalfont-pa", "jamison-pa", "doylestown-pa", "north-wales-pa"],
    updated: "2026-12-31",
    serviceNotes: {
      mulching:
        "New beds need full coverage while the plants are small. Old ones may need some mulch removed before any goes on.",
      "spring-cleanup":
        "We start with whatever winter did to the beds, then edge and tidy so the property is ready for the season.",
      "weed-control":
        "In a young landscape, most of the bed is open soil. Pre-emergent early in spring makes the biggest difference there.",
      "bush-trimming":
        "Regular shaping for young shrubs so they never get out of hand, and patient reduction for the ones that already have.",
      "fall-cleanup-leaf-removal":
        "One visit for small trees, or two for a yard with mature maples and oaks. We'll suggest a plan when we quote it.",
      "aeration-overseeding":
        "Newer lawns were often laid over compacted fill. Aerating and seeding for a few seasons helps roots get deeper.",
    },
    services: {},
  },
  {
    slug: "warminster-pa",
    county: "Bucks County",
    schemaType: "Place",
    metaDescription:
      "Landscaping in Warminster, PA: mulching, spring and fall cleanups, weed control, bush trimming and aeration. No bag limits, all debris hauled. Free quotes.",
    summary:
      "Ranchers, split-levels and capes with decades-old shrubs and trees. We get Warminster yards back under control and keep them there.",
    intro: [
      "A lot of Warminster went up in the decades after World War II, and many of those yards still have their original plantings: yews under the picture window, a big shade tree out front, a hedge down the side.",
      "They've earned their place, but they do need managing. We trim, clean out and re-mulch, and when a shrub has truly had its day we can take it out and plant something new.",
    ],
    localHeading: "Good to Know in Warminster",
    localPoints: [
      {
        title: "Weekly pickup runs April 1 to December 15.",
        description:
          "During those months the Township's contractor collects grass and leaves once a week, in paper bags or loose in cans, up to ten per week.",
      },
      {
        title: "Branches don't count.",
        description:
          "Limbs, stumps and logs aren't part of that pickup. After trimming a row of overgrown shrubs, that's most of the pile, so we take it with us.",
      },
      {
        title: "Old yews and hedges.",
        description:
          "Yews can take harder pruning than most evergreens, so they're often worth saving. We'll tell you what's realistic before we cut.",
      },
    ],
    faqs: [
      {
        question: "Can you remove old foundation shrubs?",
        answer:
          "Yes. We do bush removal and planting, so the bed can be cleared, replanted and mulched as a single project.",
      },
      {
        question: "Do you cover Ivyland and Hatboro?",
        answer:
          "We work throughout the Warminster area. Send us the address and we'll let you know.",
      },
    ],
    nearby: ["warrington-pa", "jamison-pa", "newtown-pa", "ambler-pa"],
    updated: "2026-12-31",
    serviceNotes: {
      mulching:
        "A clean layer of mulch under the picture window and around the shade tree does a lot for a mid-century rancher.",
      "spring-cleanup":
        "Decades-old beds hold decades of debris. We dig out what has built up, then edge them back to their original lines.",
      "weed-control":
        "Old chain-link fence lines are where vines and weeds get their start. We clear them and keep them from returning.",
      "bush-trimming":
        "Yews, privet and hollies that have been there since the house was built, reduced carefully and kept in line after that.",
      "fall-cleanup-leaf-removal":
        "The Township limits you to ten bags or cans a week. One big shade tree can beat that easily, and we have no limit.",
      "aeration-overseeding":
        "Established lawns settle and harden over fifty years. Core aeration loosens them without tearing up what's growing.",
    },
    services: {},
  },
]
