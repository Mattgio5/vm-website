import type { Town } from "./types"

/**
 * Sources
 * - Borough leaf collection: https://www.doylestownborough.net/news/leaf2025/ (2026 rules)
 * - Doylestown soil series: https://soilseries.sc.egov.usda.gov/OSD_Docs/D/DOYLESTOWN.html
 * - Mulch depth: https://extension.psu.edu/mulching-landscape-trees
 * - Shrub timing: https://extension.psu.edu/pruning-flowering-shrubs
 * - Crabgrass: https://extension.psu.edu/lawn-and-turfgrass-weeds-smooth-crabgrass-and-large-crabgrass
 */
export const doylestown: Town = {
  slug: "doylestown-pa",
  county: "Bucks County",
  schemaType: "City",
  metaDescription:
    "Landscaping in Doylestown, PA from a crew based here: mulching, spring and fall cleanups, weed control, bush trimming and aeration. Free on-site quotes.",
  summary:
    "This is our hometown. We're based in Doylestown and look after beds, shrubs and lawns across the Borough and Doylestown Township.",
  intro: [
    "Varsity Mulching started in 2021 and is based right here in Doylestown. The county seat has two very different kinds of yard, and we work on both. In the Borough, that often means compact front beds along a sidewalk, mature street trees and not much room to pile material. Out in Doylestown Township, it's more likely to be long foundation beds, tree rings and a lot more lawn.",
    "We quote every job in person, so the price reflects your actual beds, slopes and access. Pick a service below for how we handle it in Doylestown.",
  ],
  localHeading: "What Doylestown Yards Have in Common",
  localPoints: [
    {
      title: "Soil that can hold water.",
      description:
        "There is a soil named after the town, and the USDA describes it as poorly drained, with slow permeability. Not every yard has it, but if your beds stay soggy after rain, that changes how deep mulch should go and when a lawn can take equipment.",
    },
    {
      title: "Big trees, small beds.",
      description:
        "Older Borough streets have mature shade trees. They drop a lot of leaves, and their surface roots compete with whatever is planted underneath.",
    },
    {
      title: "Borough and Township are separate.",
      description:
        "Doylestown Borough runs its own leaf collection for Borough addresses. If you're in the Township, check what your own municipality and hauler offer.",
    },
  ],
  faqs: [
    {
      question: "Do you work in both Doylestown Borough and Doylestown Township?",
      answer:
        "Yes, both. Put your address in the quote form and we'll set up a time to come out and look at the property.",
    },
    {
      question: "Do I need to be home while you work?",
      answer:
        "No. We record a detailed video of everything discussed at the quote so the crew knows the plan, and you can pay online afterward.",
    },
    {
      question: "How far ahead should I book in spring?",
      answer:
        "April, May and June are our busiest months and we can be booked up to a month out. If you want fresh beds for a particular date, reach out early.",
    },
  ],
  nearby: ["buckingham-pa", "furlong-pa", "chalfont-pa", "jamison-pa", "new-hope-pa"],
  updated: "2026-12-31",
  services: {
    mulching: {
      metaDescription:
        "Mulching in Doylestown, PA by a local crew. Triple-ground black, brown or natural mulch, installed at the right depth for your beds. Free on-site quotes.",
      summary:
        "Triple-ground mulch, delivered and spread by a crew based in town, from tight Borough front beds to long Township borders.",
      about: [
        "Mulching a Borough front yard and mulching two acres in the Township are different jobs. In town, the challenge is usually access: a narrow side yard, a shared driveway, a sidewalk that has to stay clear for people walking by. In the Township it's volume, and keeping the depth consistent from the first bed to the last.",
        "We plan for that at the quote. We measure the beds, look at where a load can be dropped, and check how much old mulch is already down before deciding how much to add.",
      ],
      localHeading: "Mulch Depth on Doylestown Soil",
      localPoints: [
        {
          title: "Wet beds need less, not more.",
          description:
            "Penn State Extension recommends 2 to 4 inches of mulch on well-drained soil and less where drainage is poor, with finely ground mulch going on thinner still. Doylestown's namesake soil is a poorly drained one, so if your beds sit wet, piling it on can starve roots of air.",
        },
        {
          title: "Old layers count toward the total.",
          description:
            "A bed that has been topped up every year may already be deep enough. When there's too much, we can quote removing the old material first instead of burying your plants.",
        },
        {
          title: "No volcanoes around the street trees.",
          description:
            "Mulch heaped against a trunk keeps the bark wet. We pull it back so the base of the tree is visible, which matters most on the mature trees you can't easily replace.",
        },
      ],
      faqs: [
        {
          question: "Can you mulch a Borough yard with no driveway?",
          answer:
            "Usually, yes. Tell us about parking and access at the quote and we'll plan where the mulch gets unloaded and how it gets to the beds. Access is one of the things we price on, so it's best sorted out up front.",
        },
        {
          question: "Which color suits an older Doylestown home?",
          answer:
            "It's your call, and our estimators can show you the options. As a rule of thumb, brown and undyed mulch sit quietly next to stone and brick, while black gives the sharpest contrast against green plants and light siding.",
        },
      ],
    },
    "spring-cleanup": {
      metaDescription:
        "Spring cleanup in Doylestown, PA: winter debris cleared, perennials cut back, beds weeded and edged, everything hauled away. Local crew, free quotes.",
      summary:
        "We clear out winter, cut back what's finished and edge the beds, so your Doylestown yard is ready before everything leafs out.",
      about: [
        "By March, most Doylestown beds are holding the leaves that blew in after the last fall pickup, a layer of sticks from the street trees, and last year's perennial stalks. A spring cleanup takes all of that out in one visit, along with the first weeds, and re-cuts the bed edges.",
        "The best window is after the ground firms up and before new shoots get tall. Once perennials are up, the work gets slower because every stem has to be worked around.",
      ],
      localHeading: "Timing a Doylestown Spring Cleanup",
      localPoints: [
        {
          title: "Let wet ground firm up first.",
          description:
            "Slow-draining soil stays soft well after the snow is gone. Walking and wheeling loads across it too early packs it down, so on a low or soggy lot we'd rather come a little later than leave ruts.",
        },
        {
          title: "Shaded beds wake up last.",
          description:
            "Beds on the north side of a house or under big evergreens run behind sunny ones. We check for buried crowns and bulbs before raking hard.",
        },
        {
          title: "Clean first, then mulch.",
          description:
            "Mulch spread over matted leaves never settles onto the soil. If you want both, we do the cleanup and the mulch together, in that order.",
        },
      ],
      faqs: [
        {
          question: "Will you take the debris, or does it go to the curb?",
          answer:
            "We take it. The Borough's fall leaf program is for leaves only, so sticks and stalks can't go out with it anyway. Everything from a spring cleanup leaves with us.",
        },
        {
          question: "Does a spring cleanup include mulch?",
          answer:
            "It can. Many customers book cleanup, edging and mulch as one job. We'll price them clearly on the quote so you can choose.",
        },
      ],
    },
    "weed-control": {
      metaDescription:
        "Weed control for garden beds in Doylestown, PA. We treat, wait a week, pull the roots and put down pre-emergent. Local crew, free on-site quotes.",
      summary:
        "Treat, wait a week, pull, then prevent. A weed plan for Doylestown beds that deals with the root and the next round of seed.",
      about: [
        "Pulling weeds on a Saturday feels productive until they're back two weeks later. We treat them while they're green and growing, come back a week later once the herbicide has reached the root, pull what's left and then lay down pre-emergent to stop new seed.",
        "Being based in Doylestown makes the two-visit approach practical. The return trip is part of the plan, not an extra favor.",
      ],
      localHeading: "Where Weeds Get In Around Doylestown",
      localPoints: [
        {
          title: "The sidewalk edge.",
          description:
            "Borough beds that meet a sidewalk collect grit and seed in the seam, and the pavement warms that strip early. It's often the first place annual weeds show up.",
        },
        {
          title: "Damp, compacted corners.",
          description:
            "Sedges like ground that stays wet, and they shrug off treatments meant for ordinary weeds. If a bed drains slowly, we identify what's growing before choosing what to use.",
        },
        {
          title: "Thin spots in last year's mulch.",
          description:
            "Weeds need light to sprout. Bare patches at bed edges and under downspouts are where they start, so we look at coverage as well as the weeds.",
        },
      ],
      faqs: [
        {
          question: "When should pre-emergent go down here?",
          answer:
            "Before the seed sprouts. Penn State Extension ties crabgrass to the top inch of soil reaching about 55 to 58 degrees at daybreak for several days, which makes early spring the key window. A warm, sunny bed gets there before a shaded one.",
        },
        {
          question: "Is pre-emergent a problem if I want to plant?",
          answer:
            "It can be if you're sowing seed, because it doesn't know a flower seed from a weed seed. Tell us where you plan to plant and we'll leave those areas out.",
        },
      ],
    },
    "bush-trimming": {
      metaDescription:
        "Bush trimming in Doylestown, PA. Shrubs and hedges shaped, pulled back from walks and windows, and timed around bloom. Trimmings hauled away. Free quotes.",
      summary:
        "Foundation shrubs, hedges and overgrown corners trimmed back into shape, with the cut timed to what you have growing.",
      about: [
        "Doylestown has plenty of homes where the shrubs have been in the ground for decades. They were planted to sit under the windows and now they cover them. Trimming those takes more judgment than running shears over the top.",
        "At the quote we go plant by plant: what can be shaped now, what should wait until after it flowers, and what has outgrown its spot for good.",
      ],
      localHeading: "Trimming Around Doylestown Homes",
      localPoints: [
        {
          title: "Keep the sidewalk clear.",
          description:
            "In the Borough, a hedge that leans over the walk is a problem for everyone passing by. We cut to leave room for the season's growth so it isn't back in the way by July.",
        },
        {
          title: "Give old houses some air.",
          description:
            "Shrubs pressed against stone, stucco or wood siding hold moisture there. We open up a gap behind the plants as well as tidying the front.",
        },
        {
          title: "Bring overgrown shrubs down in stages.",
          description:
            "Many needled evergreens won't regrow from bare wood, so a hard cut can leave a permanent hole. Where a plant needs to be much smaller, we'll tell you whether staging or replacing makes more sense.",
        },
      ],
      faqs: [
        {
          question: "When should my azaleas and lilacs be trimmed?",
          answer:
            "Soon after they finish flowering. Spring bloomers set next year's buds on this year's growth, so a cut in fall or early spring takes the flowers with it.",
        },
        {
          question: "Can you remove a shrub that's too far gone?",
          answer:
            "Yes. We do bush removal and can plant a replacement that fits the space. Ask us to include it when we come out to quote the trimming.",
        },
      ],
    },
    "fall-cleanup-leaf-removal": {
      metaDescription:
        "Fall cleanup and leaf removal in Doylestown, PA. Lawn and beds cleared, leaves hauled away, no waiting on Borough pickup. Local crew, free quotes.",
      summary:
        "Leaves off the lawn and out of the beds, then off your property. No curb piles, and no planning around the Borough's pickup weeks.",
      about: [
        "Doylestown Borough still offers curbside leaf vacuuming, which many towns have cut back. It's a good service if you have the time to use it: you rake everything to the curb, by your district's deadline, twice in the season.",
        "We're the option for when you don't. Our crew clears the leaves, collects them and drives them away, including the ones packed into your beds and behind the shrubs that a rake never quite reaches.",
      ],
      localHeading: "Borough Leaf Rules Worth Knowing",
      localPoints: [
        {
          title: "Two collections per district.",
          description:
            "The Borough schedules two pickups for each district. Trees don't keep to that schedule, so there are usually leaves still falling after the second one.",
        },
        {
          title: "Leaves only.",
          description:
            "The vacuum trucks can't take sticks, stalks or garden debris, and the Borough says putting anything else out is unlawful. A fall cleanup produces plenty of all three, and we take them.",
        },
        {
          title: "On the grass, not in the street.",
          description:
            "Piles belong at the edge of the yard by the curb. Leaves in the gutter block storm drains. If you miss your dates, the Borough accepts bagged leaves at 300 Harvey Avenue.",
        },
      ],
      faqs: [
        {
          question: "Do you clear the beds, or only the lawn?",
          answer:
            "Either. Our standard leaf cleanup covers the lawn. A complete fall cleanup adds the beds, seasonal pruning and other bed work listed on your quote.",
        },
        {
          question: "I'm in the Township. Is this still useful to me?",
          answer:
            "Yes. The collection rules above apply to Borough addresses only. We clear and haul leaves the same way at Township properties.",
        },
      ],
    },
    "aeration-overseeding": {
      metaDescription:
        "Core aeration and overseeding in Doylestown, PA. Relief for compacted, slow-draining lawns, with seed applied right after. Now taking spring 2027 requests.",
      summary:
        "Doylestown's heavier soils pack down and drain slowly. Pulling cores and seeding right after gives a thin lawn a way back.",
      about: [
        "If water sits on your lawn after a storm, or a screwdriver won't push in easily when the soil is moist, the ground is probably compacted. Core aeration pulls small plugs out of the lawn so water, air and roots can get in, and we overseed straight afterward while the holes are open.",
        "Leave the plugs where they fall. They break down on their own.",
      ],
      localHeading: "Aerating a Doylestown Lawn",
      localPoints: [
        {
          title: "Moist, not soaked.",
          description:
            "The machine needs soil soft enough to pull a full core. On slow-draining ground the right day may be a few days after rain, because aerating mud smears the holes shut.",
        },
        {
          title: "Shade changes the seed.",
          description:
            "Under the Borough's big trees, sun-loving grass thins out every year. Tell us which areas are shaded so we can talk about what will realistically grow there.",
        },
        {
          title: "Aeration isn't a drainage fix.",
          description:
            "It helps water soak in at the surface. If a low spot stays wet for days, that may need a drainage project, which we can look at separately.",
        },
      ],
      faqs: [
        {
          question: "When is the best time to aerate in Doylestown?",
          answer:
            "Late summer into early fall is ideal. The soil is still warm enough for seed to sprout, the worst heat has passed, and the new grass gets both fall and spring to establish. Spring is the next best window, as long as you can keep new grass watered into summer.",
        },
        {
          question: "What should I mark before you come?",
          answer:
            "Sprinkler heads, invisible dog fences, drainage boxes and anything else shallow. Please also unlock gates and clear toys, hoses and furniture off the lawn.",
        },
      ],
    },
  },
}
