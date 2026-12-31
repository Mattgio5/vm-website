import type { Town } from "./types"

/**
 * Sources
 * - Borough leaf collection: https://newhopeborough.org/1364/Fall-Leaf-Collection
 * - Mulch depth: https://extension.psu.edu/mulching-landscape-trees
 * - Deer and arborvitae: https://extension.psu.edu/the-mighty-arborvitae
 * - Shrub timing: https://extension.psu.edu/pruning-flowering-shrubs
 */
export const newHope: Town = {
  slug: "new-hope-pa",
  county: "Bucks County",
  schemaType: "City",
  metaDescription:
    "Landscaping in New Hope, PA for river-town gardens and wooded hillside homes: mulching, cleanups, weed control, bush trimming and aeration. Free quotes.",
  summary:
    "Small walled gardens near the river, wooded slopes just outside town. We take care of both, and plan each job around how to get in and out.",
  intro: [
    "New Hope packs a lot into a small borough on the Delaware. Near Main Street and the canal, yards are small, parking is tight and visitors are everywhere on a nice weekend. A few minutes away in the hills, many homes with a New Hope address are on wooded land, with stone walls, long drives and steep beds.",
    "Neither one suits a rushed crew. We visit first, look at access and slope, and give you a price for the work your property actually needs.",
  ],
  localHeading: "What Makes New Hope Properties Different",
  localPoints: [
    {
      title: "Slopes.",
      description:
        "Ground that falls toward the river sheds water quickly. On a steep bed, loose mulch and bare soil both move in a downpour, so edges and coverage matter more here.",
    },
    {
      title: "Woods and deer.",
      description:
        "Wooded lots mean more leaves, more shade and more browsing. What thrives in an open Newtown yard may not last a winter here.",
    },
    {
      title: "Access.",
      description:
        "Narrow streets, shared lanes and stone walls can keep a truck well away from the beds. We work that out at the quote so it isn't a surprise on the day.",
    },
  ],
  faqs: [
    {
      question: "Do you serve New Hope addresses outside the Borough?",
      answer:
        "Yes. Many homes with a New Hope mailing address are in neighboring Solebury Township. Enter your address in the quote form and we'll confirm.",
    },
    {
      question: "When do your crews work?",
      answer:
        "Monday to Friday, 7:30am to 5pm. That keeps us out of the way of New Hope's weekend crowds, too.",
    },
    {
      question: "I'm only here on weekends. Can you still do the work?",
      answer:
        "Yes. You need to meet us for the quote or arrange access, but you don't need to be home on the day. We record a video of the plan for the crew, and you can pay online.",
    },
  ],
  nearby: ["buckingham-pa", "newtown-pa", "doylestown-pa", "yardley-pa", "furlong-pa"],
  updated: "2026-12-31",
  services: {
    mulching: {
      metaDescription:
        "Mulching in New Hope, PA for sloped beds, stone-walled gardens and wooded lots. Triple-ground mulch that stays put. Free on-site quotes.",
      summary:
        "Mulch for New Hope's slopes, stone walls and shaded gardens, installed so it stays in the bed when it rains.",
      about: [
        "On flat ground, mulching is mostly about looks. On a New Hope hillside it's also about holding the bed together. Bare soil on a slope washes a little more with every storm, and a good layer of mulch takes the force out of the rain before it reaches the ground.",
        "The catch is keeping it there. How the mulch is ground, how deep it goes and how the bottom edge is cut all decide whether it's still in place in August.",
      ],
      localHeading: "Keeping Mulch in Place on a Slope",
      localPoints: [
        {
          title: "Triple-ground knits together.",
          description:
            "Finely ground, shredded mulch settles into a mat. Large bark nuggets float and roll, which makes them a poor choice above a patio or driveway.",
        },
        {
          title: "Cut a deep lower edge.",
          description:
            "A vertical spade edge along the downhill side works like a small gutter. It catches what moves before it reaches the lawn or the path.",
        },
        {
          title: "Don't make up for washouts with depth.",
          description:
            "Adding more every time some washes away buries the plants. If water is cutting a channel through the bed, it's better to redirect it. Ask us about drainage.",
        },
      ],
      faqs: [
        {
          question: "Can you reach a garden with steps or a narrow gate?",
          answer:
            "In most cases. It means moving mulch by hand instead of by wheelbarrow, so it takes longer and affects the price. We'll check the route when we visit.",
        },
        {
          question: "What mulch looks right with stone walls?",
          answer:
            "Undyed and brown mulch tend to blend with fieldstone and woodland planting. Black is more formal. We can talk through both on site.",
        },
      ],
    },
    "spring-cleanup": {
      metaDescription:
        "Spring cleanup in New Hope, PA for wooded and riverside properties. Fallen branches, matted leaves and dead growth cleared and hauled away. Free quotes.",
      summary:
        "After a winter in the woods there's more than leaves to clear. We take out the branches, the matted beds and last year's growth.",
      about: [
        "A New Hope property under mature trees collects things all winter: snapped branches, a second wave of oak leaves, whatever slid down the hill. By March the beds can be under several inches of wet, packed debris.",
        "We clear it down to the soil, cut back perennials, pull what's sprouting and re-cut the edges. Woodland gardens get a lighter touch, because a lot of what's coming up is easy to miss.",
      ],
      localHeading: "Spring Work on Wooded Lots",
      localPoints: [
        {
          title: "Early risers under the leaves.",
          description:
            "Hellebores, ferns and spring bulbs often sit right beneath the matted layer. In those beds we lift leaves off by hand and skip the hard raking.",
        },
        {
          title: "You don't have to clear the woods.",
          description:
            "Leaf litter on a natural woodland floor protects the soil. We usually suggest a clean line where the garden ends and leaving the woods beyond it alone.",
        },
        {
          title: "Check the walls and steps.",
          description:
            "Freeze and thaw loosen dry-laid stone. While we're clearing along walls we'll let you know if we see something that's shifted.",
        },
      ],
      faqs: [
        {
          question: "Do you take fallen branches?",
          answer:
            "Yes, branches and brush are part of the cleanup. Large trunks and hanging limbs are a job for a tree service, and we'll say so if we see any.",
        },
        {
          question: "When should a shaded garden be cleaned up?",
          answer:
            "A little later than a sunny one, but before new growth gets tall. For most New Hope gardens that means late March into April, depending on the winter.",
        },
      ],
    },
    "weed-control": {
      metaDescription:
        "Weed control in New Hope, PA. Stiltgrass, vines and woodland invaders in garden beds and stone walls, treated and pulled at the root. Free quotes.",
      summary:
        "Woodland-edge weeds play by different rules. We go after the vines, stiltgrass and wall-dwellers that turn up in New Hope gardens.",
      about: [
        "The weeds that bother a New Hope garden often aren't lawn weeds at all. They come from the woods: vines, seedling trees and shade-tolerant grasses that are happy where little else grows.",
        "We identify what you have before treating it. An annual that spreads by seed and a vine that spreads by root need different plans, and mixing them up wastes a season.",
      ],
      localHeading: "Common Problems at the Wood's Edge",
      localPoints: [
        {
          title: "Japanese stiltgrass.",
          description:
            "This thin, bamboo-like grass is an annual, so the goal is to remove it before it sets seed in late summer. It pulls easily. Miss that window and next year's crop is already in the ground.",
        },
        {
          title: "Poison ivy and other vines.",
          description:
            "Tell us if you've seen it. It hides in walls and hedges, and it shouldn't be tackled in shorts on a Sunday. Never burn it, because the smoke carries the irritant.",
        },
        {
          title: "Weeds in stone walls and paths.",
          description:
            "Pulling can loosen the stones, so spot treatment is usually the better first step there.",
        },
      ],
      faqs: [
        {
          question: "My garden is near the canal or a stream. Can you still treat it?",
          answer:
            "Point out any water when we quote. Products have label rules about use near water, and in those areas hand removal and mulch may be the right answer instead.",
        },
        {
          question: "Will the weeds stay gone?",
          answer:
            "Not after a single visit if there are woods next door, because new seed keeps arriving. Treatment, pre-emergent and mulch cut it down a lot, and follow-up visits keep it that way.",
        },
      ],
    },
    "bush-trimming": {
      metaDescription:
        "Bush trimming in New Hope, PA. Hedges, foundation shrubs and deer-browsed evergreens shaped with care on tight or sloped sites. Free on-site quotes.",
      summary:
        "Hedges kept to size in small river-town gardens, and deer-worn evergreens cleaned up on the wooded lots around town.",
      about: [
        "In a small New Hope garden, every shrub counts. A hedge that's eight inches too wide can take over a path, and there's nowhere for the clippings to go. We keep things in proportion and carry everything out.",
        "On larger wooded lots the job is often about recovery: shrubs stretched toward the light, or evergreens bare up to the height a deer can reach.",
      ],
      localHeading: "Shade, Deer and Tight Spaces",
      localPoints: [
        {
          title: "Browsed evergreens.",
          description:
            "Arborvitae is a favorite deer food, and bare lower limbs seldom recover. We can tidy what's left or suggest something deer are less likely to touch, though no plant is completely safe.",
        },
        {
          title: "Leggy shade shrubs.",
          description:
            "Rhododendrons and azaleas under trees grow tall and thin. Light pruning right after bloom keeps them fuller without losing next year's flowers.",
        },
        {
          title: "Privacy without the bulk.",
          description:
            "Close to Main Street, a hedge does the work of a fence. We trim it slightly wider at the base than the top, so light reaches the bottom and it stays dense.",
        },
      ],
      faqs: [
        {
          question: "Can you trim hedges that border a public path?",
          answer:
            "Yes, if the hedge is on your property. We'll keep the path clear and clean up as we go.",
        },
        {
          question: "My rhododendrons are huge. Can they be cut back?",
          answer:
            "Often, but slowly. Taking out a portion of the oldest stems each year after flowering is safer than one hard cut. We'll look at their health first.",
        },
      ],
    },
    "fall-cleanup-leaf-removal": {
      metaDescription:
        "Fall cleanup and leaf removal in New Hope, PA. No bagging for the Borough's Wednesday pickup: we clear lawns, beds and drives and haul it all away.",
      summary:
        "The Borough only takes leaves that are bagged. On a wooded New Hope lot that's a lot of bags, so we clear and haul them instead.",
      about: [
        "New Hope Borough collects leaves on Wednesdays from mid-October through mid-December, and they have to be bagged, with no sticks or twigs mixed in. For a small yard in town that's manageable. Under a stand of oaks, it can eat every weekend you have in November.",
        "We skip the bags. The crew clears the lawn, beds, steps and drive, loads the leaves up and takes them off your property.",
      ],
      localHeading: "Fall on a New Hope Property",
      localPoints: [
        {
          title: "Steps, walks and steep drives.",
          description:
            "Wet leaves on stone are slippery. On hillside homes we treat walkways and drives as part of the cleanup, not an afterthought.",
        },
        {
          title: "Late oaks.",
          description:
            "Oaks hold their leaves well after the maples are bare. If you're surrounded by them, the final visit should be later than you'd think.",
        },
        {
          title: "Leave the natural areas.",
          description:
            "There's no need to pay to clear the forest floor. We'll agree where the yard stops, so your money goes to the lawn and gardens.",
        },
      ],
      faqs: [
        {
          question: "I'm outside the Borough. Does the Wednesday pickup apply to me?",
          answer:
            "No, that program is for New Hope Borough. If you're in Solebury or another township, check with your own municipality, or have us haul the leaves.",
        },
        {
          question: "Can you come more than once?",
          answer:
            "Yes, depending on availability. Heavily wooded properties usually do better with a visit partway through the drop and another at the end.",
        },
      ],
    },
    "aeration-overseeding": {
      metaDescription:
        "Core aeration and overseeding in New Hope, PA for shaded, sloped and thinning lawns. Taking spring 2027 requests.",
      summary:
        "Shade, slope and foot traffic all thin a New Hope lawn. We'll help you work out where new seed will take, and where it won't.",
      about: [
        "A thin lawn in New Hope often has more than one cause. Compaction is one of them, and aeration helps with that. Deep shade and runoff are others, and no amount of seed fixes those alone.",
        "So we start by looking. Where there's enough light, we pull cores and overseed right after. Where there isn't, we'll say so, and a mulched bed or shade planting may serve you better.",
      ],
      localHeading: "Seeding on Slopes and in Shade",
      localPoints: [
        {
          title: "Holes help seed stay put.",
          description:
            "On a gentle slope, seed that falls into aeration holes is less likely to wash away than seed on a hard surface. Very steep banks may need another approach.",
        },
        {
          title: "Leaves can smother new grass.",
          description:
            "Seed goes down in early fall, just before the drop. On a wooded lot, plan to clear leaves gently and often until the seedlings are established.",
        },
        {
          title: "Watch for rock and roots.",
          description:
            "Shallow stone and big surface roots stop the tines from going in. We work around them, so some areas will get fewer holes than others.",
        },
      ],
      faqs: [
        {
          question: "Will grass grow under my trees?",
          answer:
            "In light or dappled shade, often. In deep shade, it tends to fade within a season or two. We'd rather tell you that up front than sell you seed that won't last.",
        },
        {
          question: "Can your machine get into a small back garden?",
          answer:
            "It depends on the gate, steps and slope. Give us the narrowest measurement when you request a quote and we'll check it in person.",
        },
      ],
    },
  },
}
