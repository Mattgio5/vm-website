import type { Town } from "./types"

/**
 * Sources
 * - Newtown Township waste and leaf handling: https://newtownpa.gov/?p=808 and
 *   https://ecode360.com/30831556 (read through search results only; the sites
 *   block automated requests, so confirm before relying on the detail)
 * - Shrub timing: https://extension.psu.edu/pruning-flowering-shrubs
 * - Winter injury: https://extension.psu.edu/winter-injury-observed-in-ornamental-plantings
 * - Deer and arborvitae: https://extension.psu.edu/the-mighty-arborvitae
 */
export const newtown: Town = {
  slug: "newtown-pa",
  county: "Bucks County",
  schemaType: "City",
  metaDescription:
    "Landscaping in Newtown, PA: mulching, spring and fall cleanups, weed control, bush trimming and aeration for Borough and Township homes. Free quotes.",
  summary:
    "From the historic streets around State Street to the planned neighborhoods of Newtown Township, we keep beds, shrubs and lawns looking cared for.",
  intro: [
    "Newtown is really two places that share a name. The Borough is one of the oldest towns in Bucks County, with small lots and houses close to the street. Newtown Township wraps around it, and much of it was built as planned neighborhoods where the landscaping went in all at once.",
    "That second part matters more than people expect. When every shrub on a street was planted in the same few years, they all outgrow their beds in the same few years too. We see what a yard needs at an in-person quote and price it for that property.",
  ],
  localHeading: "What We Look For in Newtown",
  localPoints: [
    {
      title: "Community rules.",
      description:
        "Many Township neighborhoods have an association. If yours sets a mulch color, a completion date or rules about work hours, send it to us with your quote request and we'll plan to it.",
    },
    {
      title: "Plantings that have matured together.",
      description:
        "Foundation shrubs that looked right when the house was new can end up over the windows and into the walkway. Regular trimming costs less than replacing a whole front bed.",
    },
    {
      title: "Open space next door.",
      description:
        "Tyler State Park and the Township's open space are a big part of living here. Yards that back onto woods or fields tend to see more leaves, more weed seed and more deer.",
    },
  ],
  faqs: [
    {
      question: "Do you serve Newtown Borough and Newtown Township?",
      answer:
        "Yes, both. This page is about Newtown in Bucks County, not Newtown Square or the Newtown Township in Delaware County.",
    },
    {
      question: "Can you work with my HOA's requirements?",
      answer:
        "Yes, as long as we know them up front. Share the approved mulch color or deadline when you request your quote and we'll build the job around it.",
    },
    {
      question: "How long will a crew be at my house?",
      answer:
        "Most jobs take about half a day. Smaller ones are quicker and larger properties can run a full day. We'll give you a better idea once we've seen yours.",
    },
  ],
  nearby: ["yardley-pa", "new-hope-pa", "buckingham-pa", "warminster-pa", "jamison-pa"],
  updated: "2026-12-31",
  services: {
    mulching: {
      metaDescription:
        "Mulching in Newtown, PA for Borough homes and Township neighborhoods. Triple-ground black, brown or natural mulch, matched to HOA rules. Free quotes.",
      summary:
        "Fresh triple-ground mulch for Newtown homes, in the color you like or the one your association asks for.",
      about: [
        "In a Newtown Township neighborhood, your front bed sits a few steps from your neighbor's, so faded or patchy mulch stands out. A fresh, even layer with a clean line along the lawn does more for the street view than almost anything else you can do in a day.",
        "We carry triple-ground mulch dyed black, dyed brown or left natural, along with leaf mulch and playground mulch for swing sets and play areas.",
      ],
      localHeading: "Mulching in a Planned Neighborhood",
      localPoints: [
        {
          title: "Match the approved color.",
          description:
            "Some associations allow only one or two mulch colors. Check before you book, because re-mulching to fix a color is an expensive mistake. If you have the guidelines, send them over.",
        },
        {
          title: "Shared beds and property lines.",
          description:
            "Where beds run across a lot line or up to common ground, we'll confirm with you exactly where to stop.",
        },
        {
          title: "Going in with neighbors.",
          description:
            "If a few homes on your street want mulch, each one gets its own quote. Mention the others when you call so we can try to schedule them close together.",
        },
      ],
      faqs: [
        {
          question: "How often should Newtown beds be re-mulched?",
          answer:
            "Once a year for most homes. Triple-ground mulch breaks down into the soil over the season, which is good for the bed but means it needs topping up. Beds in full sun or below a downspout may want a mid-season touch-up.",
        },
        {
          question: "My builder's mulch is still down. Does it need to come out?",
          answer:
            "Not always. We check the depth and condition first. If it's matted, full of debris or too deep, we'll add removal to the quote. If it has broken down into the soil, we can go over it.",
        },
      ],
    },
    "spring-cleanup": {
      metaDescription:
        "Spring cleanup in Newtown, PA. Winter debris out, perennials and grasses cut back, beds weeded and edged, all hauled away. Book before the April rush.",
      summary:
        "Beds cleared, grasses cut back and edges re-cut, so your Newtown home is ready ahead of spring inspections and graduation parties.",
      about: [
        "Spring in Newtown comes with deadlines. Associations often walk the neighborhood in spring, and May and June fill up with communions, graduations and backyard parties. A cleanup in March or April gets you ahead of all of it.",
        "We take out winter debris, cut back perennials, pull early weeds and re-cut the edges. Then we load it up and take it with us.",
      ],
      localHeading: "On the List for a Newtown Spring",
      localPoints: [
        {
          title: "Ornamental grasses.",
          description:
            "They're a favorite in newer Township landscapes, and they need cutting back before the new blades come through. Wait too long and the fresh green tips get cut off with the old straw.",
        },
        {
          title: "Browned evergreens.",
          description:
            "Penn State Extension lists boxwood, holly, arborvitae and rhododendron among the plants that commonly dry out over winter. Some of that recovers, so we suggest waiting to see new growth before removing a plant.",
        },
        {
          title: "Snow-pile damage.",
          description:
            "Beds next to driveways collect plowed snow, salt and gravel. We clear out what we can and point out plants that took a hit.",
        },
      ],
      faqs: [
        {
          question: "What date should I aim for?",
          answer:
            "If your association or an event sets the date, count back a month and contact us then. April through June is our busiest stretch, and we confirm the exact day the Friday before your scheduled week.",
        },
        {
          question: "Can you do just the front of the house?",
          answer:
            "Yes. We quote what you want done. Some customers do the front beds every spring and the back every other year.",
        },
      ],
    },
    "weed-control": {
      metaDescription:
        "Weed control in Newtown, PA for beds that back onto woods, fields and open space. Treatment, root removal and pre-emergent. Free on-site quotes.",
      summary:
        "For Newtown beds that get reseeded from the fields and woods next door: treatment, hand removal and a pre-emergent barrier.",
      about: [
        "You can keep a spotless bed in Newtown and still get weeds, because the seed isn't coming from your yard. It blows in from open space, rides in on birds and washes down from uphill. That's why pulling alone never seems to finish the job.",
        "Our approach is to kill what's there at the root, remove it a week later, and then block the next wave with pre-emergent and good mulch coverage.",
      ],
      localHeading: "Weeds in Newtown Beds",
      localPoints: [
        {
          title: "The back fence line.",
          description:
            "Beds along open space get vines and brambles creeping under the fence. Those need to be treated where they come in. Snipping the tops just makes them branch.",
        },
        {
          title: "Around young trees.",
          description:
            "Weeds growing against a trunk invite string-trimmer damage. A clean mulched ring, kept off the bark, solves both problems.",
        },
        {
          title: "Stone beds.",
          description:
            "Decorative stone doesn't stop weeds for long. Dust and leaves settle between the rocks and turn into soil. We treat these beds and clear them by hand.",
        },
      ],
      faqs: [
        {
          question: "Is landscape fabric worth it?",
          answer:
            "Under stone, often. Under mulch that gets refreshed each year, less so, since weeds end up rooting in the layer on top. We'll tell you which way we'd go when we see the bed.",
        },
        {
          question: "How often would you need to come?",
          answer:
            "It depends on the pressure. Some beds hold up with one thorough round in spring. Those next to fields or woods usually need follow-up visits through summer, and we can set those on a schedule.",
        },
      ],
    },
    "bush-trimming": {
      metaDescription:
        "Bush trimming in Newtown, PA. Overgrown foundation shrubs and hedges brought back to size, cut at the right time, trimmings hauled away. Free quotes.",
      summary:
        "Builder-planted shrubs grown past the windowsills? We bring Newtown foundation beds and hedges back to size without scalping them.",
      about: [
        "Drive through almost any Township neighborhood and you'll see the same thing: hollies, yews and boxwoods that were knee-high when the house sold and now block the front windows. They're usually healthy. They've just never been taken down to the right size.",
        "We'd rather trim a little each year than cut hard every five. For shrubs already past that point, we'll walk you through what can be brought back and what's better replaced.",
      ],
      localHeading: "Shrubs We See Around Newtown",
      localPoints: [
        {
          title: "Boxwood and holly.",
          description:
            "Good candidates for regular shaping. We avoid late-summer cuts, which push out soft growth that winter can burn.",
        },
        {
          title: "Hydrangeas.",
          description:
            "The type decides the timing. Panicle hydrangeas flower on new growth and can be pruned in late winter. Oakleaf types flower on old wood, so the same cut would remove that year's blooms.",
        },
        {
          title: "Arborvitae screens.",
          description:
            "Deer strip the lower branches, and those rarely fill back in. Penn State Extension suggests skipping arborvitae where deer visit often, though 'Green Giant' holds up somewhat better.",
        },
      ],
      faqs: [
        {
          question: "How many trims a year do shrubs need?",
          answer:
            "One does the job for many yards. Formal hedges and fast growers look better with two. Our annual packages can include shrub trimming visits if you'd like it handled automatically.",
        },
        {
          question: "Will you trim the shared hedge along my property line?",
          answer:
            "Yes, once you and your neighbor agree on it. If the hedge belongs to the association, please get its approval first.",
        },
      ],
    },
    "fall-cleanup-leaf-removal": {
      metaDescription:
        "Fall cleanup and leaf removal in Newtown, PA. We clear lawns and beds and haul the leaves away, so you don't have to bag or wait on your hauler.",
      summary:
        "Newtown Township leaves are a job for your private hauler, on your hauler's dates. Or we can clear and take them in one visit.",
      about: [
        "Newtown Township doesn't run its own trash trucks. Residents hire a private hauler, and leaves have to be kept separate from the regular trash. That leaves you with the raking, the bagging and a pickup date someone else sets.",
        "With us, there's nothing to bag. We clear the lawn and, if you'd like, the beds, then haul the leaves off the property the same day.",
      ],
      localHeading: "Planning Around Leaf Season in Newtown",
      localPoints: [
        {
          title: "Know your hauler's dates.",
          description:
            "Private haulers set their own fall leaf collections. Ask yours for this year's dates and bag rules before you fill a garage with bags.",
        },
        {
          title: "Wooded lots need two passes.",
          description:
            "If your yard backs onto trees, one cleanup in early November won't be the end of it. We can plan one visit mid-season and a final one after the oaks let go.",
        },
        {
          title: "Clear the basins and drains.",
          description:
            "Planned neighborhoods rely on storm inlets and basins to move water. Leaves that pile up over a yard drain can leave you with a pond after the next heavy rain.",
        },
      ],
      faqs: [
        {
          question: "Do I need to rake or bag anything first?",
          answer:
            "No. Leave them where they fall and we'll take it from there. It helps to move furniture, toys and hoses off the lawn.",
        },
        {
          question: "Can I get a quote before the leaves come down?",
          answer:
            "Yes, and it's a good idea. We can price the property early and schedule the visit around the leaf drop.",
        },
      ],
    },
    "aeration-overseeding": {
      metaDescription:
        "Core aeration and overseeding in Newtown, PA for lawns on compacted new-construction soil. Now taking spring 2027 requests.",
      summary:
        "Lawns in newer developments often sit on soil that construction equipment packed down. Aeration and fresh seed help them thicken up.",
      about: [
        "When a neighborhood gets built, heavy machines drive over the ground for months and the topsoil often goes back on thin. The sod looks great for a year or two, then it struggles, because the roots have nowhere to go.",
        "Core aeration opens that layer up. We pull plugs across the whole lawn and overseed right behind, so the seed lands in contact with the soil.",
      ],
      localHeading: "Is Your Newtown Lawn a Good Candidate?",
      localPoints: [
        {
          title: "It thins out every summer.",
          description:
            "Shallow roots can't reach water in July. If the same areas brown out each year while the neighbors' stay green, compaction is a likely cause.",
        },
        {
          title: "Kids and dogs use it hard.",
          description:
            "Play areas and fence-line dog runs pack down faster than the rest. Those spots benefit most from being done every year.",
        },
        {
          title: "There's an irrigation system.",
          description:
            "That's a plus for new seed, which has to stay moist. Just flag every sprinkler head before the visit, since aerator tines will break them.",
        },
      ],
      faqs: [
        {
          question: "Can I use crabgrass preventer the same year I overseed?",
          answer:
            "Be careful with the timing. Most crabgrass preventers stop grass seed as well, and each label gives the waiting period before seeding. Tell us what's been applied and when.",
        },
        {
          question: "How soon can the kids play on it?",
          answer:
            "Try to keep traffic light until the new grass has come in and been mowed a few times. We leave watering and mowing instructions after the service.",
        },
      ],
    },
  },
}
