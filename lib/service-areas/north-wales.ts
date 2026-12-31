import type { Town } from "./types"

/**
 * Sources
 * - Borough haulers and yard waste limits: https://northwalesborough.org/information/trash-recycling/
 * - Doylestown soil series, described from a site in Lower Gwynedd Township on
 *   Sumneytown Pike: https://soilseries.sc.egov.usda.gov/OSD_Docs/D/DOYLESTOWN.html
 * - Mulch depth: https://extension.psu.edu/mulching-landscape-trees
 * - Shrub timing: https://extension.psu.edu/pruning-flowering-shrubs
 */
export const northWales: Town = {
  slug: "north-wales-pa",
  county: "Montgomery County",
  schemaType: "City",
  metaDescription:
    "Landscaping in North Wales, PA: mulching, spring and fall cleanups, weed control, bush trimming and aeration for borough and township homes. Free quotes.",
  summary:
    "Close-set borough homes with porches and side yards, plus the larger lots around them. Neat beds and tidy lawns across the North Wales area.",
  intro: [
    "North Wales Borough is small and walkable, with older homes on lots where every bit of garden can be seen from the street. The North Wales mailing address covers far more ground than the Borough does, including neighborhoods in the townships around it with bigger lawns and longer beds.",
    "It's part of our Montgomery County route, along with Lansdale and Ambler. Whichever side of the line you're on, we come out, look at the yard and give you a price in person.",
  ],
  localHeading: "What We See Around North Wales",
  localPoints: [
    {
      title: "Small lots where details show.",
      description:
        "A ragged edge or one overgrown shrub is hard to hide in a narrow front yard. The good news is that a modest job here can change the look of the whole house.",
    },
    {
      title: "Heavy ground.",
      description:
        "One of the area's best-known wet soils was officially described from a site on Sumneytown Pike in neighboring Lower Gwynedd. The USDA rates it poorly drained. If your yard squelches in March, you may be on something similar.",
    },
    {
      title: "You choose your own hauler.",
      description:
        "Borough residents pick their own trash company, and each one handles yard waste differently. Some limit how many bags you can put out, which matters after a big cleanup.",
    },
  ],
  faqs: [
    {
      question: "Do you only work inside North Wales Borough?",
      answer:
        "No. We also serve homes with a North Wales address in the surrounding townships. If you're not sure, send us your address.",
    },
    {
      question: "Is a small yard worth your time?",
      answer:
        "Yes. We price each job individually, and plenty of our work is on compact lots. If you'd like a sense of cost first, call us at (267) 389-9789.",
    },
    {
      question: "How will I know when you're coming?",
      answer:
        "After you approve the quote we schedule you for a particular week. The Friday before, we confirm the exact day and time, which lets us plan around rain.",
    },
  ],
  nearby: ["lansdale-pa", "ambler-pa", "chalfont-pa", "warrington-pa", "doylestown-pa"],
  updated: "2026-12-31",
  services: {
    mulching: {
      metaDescription:
        "Mulching in North Wales, PA for borough front yards and larger township lots. Triple-ground mulch, clean edges, careful cleanup. Free on-site quotes.",
      summary:
        "A crisp layer of triple-ground mulch for North Wales porch beds, side yards and tree rings, with sidewalks swept before we go.",
      about: [
        "On a North Wales Borough lot, the front bed might only be a few feet deep. That makes it a quick job, and an unforgiving one: uneven depth, a wavy edge or mulch on the porch steps is right there at eye level.",
        "We hand-spread around plants, keep mulch off siding and steps, and clean the walk when we're finished. For larger properties nearby, the crew gets bigger but the finish stays the same.",
      ],
      localHeading: "Getting It Right in Small Beds",
      localPoints: [
        {
          title: "Keep it below the siding.",
          description:
            "Years of top-ups can raise a foundation bed until mulch touches the siding or covers a vent. We check that height first and can take out old material where it's too high.",
        },
        {
          title: "Go easy on soggy ground.",
          description:
            "Mulch slows drying. On heavy, wet soil a thinner layer is healthier for roots, which matches Penn State Extension's advice to use less where drainage is poor.",
        },
        {
          title: "Use the narrow side yard.",
          description:
            "Grass struggles between two close houses. Turning that strip into a simple mulched bed or path can end the yearly battle to grow lawn there.",
        },
      ],
      faqs: [
        {
          question: "Can I buy bags and just have you spread them?",
          answer:
            "We supply our own mulch so we can stand behind the quality. It's triple-ground from natural wood, which is a different product from most bagged mulch.",
        },
        {
          question: "Where will you put the delivery?",
          answer:
            "We'll agree on that at the quote. On streets with tight parking it helps if you can leave a space open in front of the house on the day.",
        },
      ],
    },
    "spring-cleanup": {
      metaDescription:
        "Spring cleanup in North Wales, PA. Beds cleared, perennials cut back, edges re-cut and debris hauled off, with no hauler bag limits to work around.",
      summary:
        "Everything winter left behind, gone in one visit, without feeding it to your hauler a few bags at a time.",
      about: [
        "Spring cleanups make a surprising amount of waste, even from a small yard. That's a real headache in North Wales, where some haulers cap yard waste at three or five bags per pickup. A single good afternoon of raking could sit by the garage for a month.",
        "We take the whole lot with us. Leaves, stalks, sticks and weeds come out, the edges get re-cut, and there's nothing left to put at the curb.",
      ],
      localHeading: "A Good Start for a Compact Yard",
      localPoints: [
        {
          title: "Start with the front.",
          description:
            "If the budget only stretches so far, the street-facing beds and the front walk give you the most for your money. The back can follow later in the season.",
        },
        {
          title: "Don't forget under the porch steps.",
          description:
            "Leaves blow into corners around porches, bulkheads and window wells and stay wet there. We clear those spots along with the beds.",
        },
        {
          title: "Wait for the ground to dry.",
          description:
            "Working heavy soil when it's wet leaves it hard and lumpy. A yard that drains slowly may be better in April than in early March.",
        },
      ],
      faqs: [
        {
          question: "What does a spring cleanup include?",
          answer:
            "Typically winter debris removal, cutting back perennials, weeding and bed edging, with haul-away. We build the exact list with you at the quote, and mulch can be added.",
        },
        {
          question: "How long does it take on a borough lot?",
          answer:
            "Often half a day or less, depending on how much has built up and whether mulch is part of the job.",
        },
      ],
    },
    "weed-control": {
      metaDescription:
        "Weed control in North Wales, PA for walkways, narrow beds and fence lines. Treated, pulled and followed with pre-emergent. Free on-site quotes.",
      summary:
        "Weeds along the walk, the fence and the foundation, treated first and pulled a week later so they don't just grow back.",
      about: [
        "In a small yard, weeds don't need much space to look like a lot. A strip along the front walk and a few in the porch bed, and the whole place seems neglected, even if everything else is in order.",
        "We treat what's growing, return about a week later to pull it with the roots, then apply pre-emergent. Doing it in that order is what makes it last.",
      ],
      localHeading: "Trouble Spots on Borough Lots",
      localPoints: [
        {
          title: "Cracks and seams.",
          description:
            "Old sidewalks, brick edging and driveway joints are full of places for seed to lodge. Tell us if you'd like hard surfaces treated along with the beds.",
        },
        {
          title: "The neighbor's side.",
          description:
            "When houses are this close, weeds cross under the fence. We can treat your side and hold a clean mulched strip there, but we only work where we have permission.",
        },
        {
          title: "Wet corners.",
          description:
            "Weeds that love moisture keep returning to spots that never dry out. If a downspout empties into the bed, moving it may do more than any spray.",
        },
      ],
      faqs: [
        {
          question: "I have a vegetable garden and a dog. What should I tell you?",
          answer:
            "Both, before we start. We'll keep treatment away from anything you eat and let you know how long to keep pets off treated areas, following the product label.",
        },
        {
          question: "Can you just pull them, without spraying?",
          answer:
            "Yes, ask for hand removal only. It works well on young annual weeds. Deep-rooted perennials will probably need repeat visits that way.",
        },
      ],
    },
    "bush-trimming": {
      metaDescription:
        "Bush trimming in North Wales, PA. Porch-front shrubs, privacy hedges and side-yard overgrowth cut back, cleaned up and hauled away. Free quotes.",
      summary:
        "Shrubs off the porch, out of the walk and away from the windows, with every clipping taken away.",
      about: [
        "Older North Wales homes often have a pair of shrubs by the porch that someone planted long ago and never expected to get so big. Trimmed well, they frame the house. Left alone, they hide it.",
        "We shape them to suit the front of the house, clear them off railings and gutters, and leave the ground beneath clean.",
      ],
      localHeading: "Trimming Where Space Is Tight",
      localPoints: [
        {
          title: "Work both sides of a hedge.",
          description:
            "Side-yard hedges usually need cutting from the neighbor's side as well. A quick word with them beforehand saves time on the day.",
        },
        {
          title: "Protect the sightlines.",
          description:
            "On corner lots and at driveways, tall shrubs block the view of cars and children. We'll bring those down first.",
        },
        {
          title: "Know what blooms when.",
          description:
            "Forsythia and lilac should be cut right after they flower. Summer bloomers such as panicle hydrangea can be done in late winter. One visit may not suit everything, so we'll tell you what to hold back.",
        },
      ],
      faqs: [
        {
          question: "What happens to the clippings?",
          answer:
            "They go with us. You won't need to bundle branches or count bags for your hauler.",
        },
        {
          question: "Do you trim trees too?",
          answer:
            "We handle shrubs, hedges and small ornamentals we can reach safely from the ground. For large trees or anything near power lines you'll want a tree service.",
        },
      ],
    },
    "fall-cleanup-leaf-removal": {
      metaDescription:
        "Fall cleanup and leaf removal in North Wales, PA. Skip the hauler's bag limit: we clear lawns and beds and take every leaf with us. Free quotes.",
      summary:
        "Some North Wales haulers take only three to five bags of leaves at a time. We take all of them, in one go.",
      about: [
        "In North Wales Borough, leaf pickup depends on which trash company you use. The Borough requires haulers to offer fall and spring yard waste collection, but the details differ: one lists a season ending November 30, and others set a limit of three or five biodegradable bags per pickup.",
        "One mature maple can fill more than that in a weekend. We clear the property and haul the leaves ourselves, so none of those limits apply.",
      ],
      localHeading: "Before You Buy a Stack of Paper Bags",
      localPoints: [
        {
          title: "Check your hauler's cutoff.",
          description:
            "If your company's yard waste season ends with November, late leaves are yours to store or deal with. Look up the current rules on the Borough's trash page, since they can change.",
        },
        {
          title: "Think about the neighbor's tree.",
          description:
            "On small lots, half of your leaves may come from next door. It's worth timing the cleanup for when that tree is bare as well as your own.",
        },
        {
          title: "Clear the beds, too.",
          description:
            "Wet leaves packed around a foundation hold moisture against the house all winter. A complete fall cleanup covers the beds and corners as well as the lawn.",
        },
      ],
      faqs: [
        {
          question: "What's the difference between leaf cleanup and a full fall cleanup?",
          answer:
            "Leaf cleanup covers the lawn: we clear, collect and haul. A complete fall cleanup adds leaf removal from beds, seasonal pruning and any other bed work on your quote.",
        },
        {
          question: "Can you come in December?",
          answer:
            "Ask us. It depends on the weather and our schedule, but late cleanups are often possible before snow settles in.",
        },
      ],
    },
    "aeration-overseeding": {
      metaDescription:
        "Core aeration and overseeding in North Wales, PA. Help for small, well-used and slow-draining lawns. Now taking spring 2027 requests.",
      summary:
        "Small lawns get walked on more per square foot than big ones. Aeration loosens them up and overseeding fills in the worn spots.",
      about: [
        "In a compact North Wales yard, everyone takes the same route: gate to patio, patio to shed. Add a dog and a swing set and the soil in those lanes gets as hard as the path.",
        "We pull cores across the lawn, with extra passes where it's worn, and spread seed straight after. A small yard takes little time to do, and it's easy to keep watered.",
      ],
      localHeading: "Making the Most of a Small Lawn",
      localPoints: [
        {
          title: "Heavy soil benefits most.",
          description:
            "Dense, slow-draining ground compacts easily and recovers slowly. A single treatment helps, and yearly aeration is what keeps it from closing up again.",
        },
        {
          title: "Consider a real path.",
          description:
            "If the same line wears out every year, stepping stones may be a better answer than more seed. We can seed on either side.",
        },
        {
          title: "Water by hand if you need to.",
          description:
            "New seed must stay moist until it's up. On a small lawn a hose and sprinkler will do it. Light and frequent beats one long soak.",
        },
      ],
      faqs: [
        {
          question: "Do I rake up the plugs?",
          answer:
            "No. They look untidy for a while, then break down and return to the lawn.",
        },
        {
          question: "Is spring or fall better?",
          answer:
            "Late summer to early fall is our main season. New grass gets cooler weather and fewer weeds to compete with. We also take spring requests. Spring grass faces summer heat sooner, so watering matters more.",
        },
      ],
    },
  },
}
