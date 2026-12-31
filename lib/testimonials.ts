import type { TownSlug } from "@/lib/service-areas/towns"
import type { TownServiceSlug } from "@/lib/services"

export type Testimonial = {
  name: string
  quote: string
  image?: string
  /**
   * The town page this review shows on: the customer's own town, or the one next
   * door when `place` is set. Matched by name to their property in Jobber (Dec
   * 2026). Leave out when unsure; the town is shown publicly next to the review.
   */
  town?: TownSlug
  /** The customer's actual town, when it isn't the page's town. */
  place?: string
  /** Services the review or the job covered. It is shown first on those town pages. */
  services?: TownServiceSlug[]
}

export const testimonials: Testimonial[] = [
  {
    name: "Brandon Shearer",
    town: "chalfont-pa",
    services: ["mulching"],
    quote:
      "The work was great. They were timely, efficient, communicative and hard working. I've had three different landscapers do my mulch gardens. I can tell you that this was by far the best experience/service for mulching that I have had.",
    image: "/images/testimonials/image3.webp",
  },
  {
    name: "Scott Grezeszak",
    town: "doylestown-pa",
    services: ["mulching"],
    quote:
      "Connor K and his team arrived as scheduled, were respectful, meticulous and they cleaned up nicely after they were done. I'm very pleased with their work and the quality of the mulch they spread. This is a quality company and work crew. I'll use Varsity again.",
    image: "/images/testimonials/image29.webp",
  },
  {
    name: "Kurt Krumpholz",
    town: "doylestown-pa",
    quote:
      "Matt and his team were excellent; easy to work with, courteous, and professional. Their pricing and workmanship are the best! Definitely give them a call!",
    image: "/images/testimonials/image16.webp",
  },
  {
    name: "Matt Hoffman",
    town: "doylestown-pa",
    services: ["mulching"],
    quote:
      "Varsity Mulching did a very nice job cleaning up my yard and laying a new bed of mulch. The team was a pleasure to work with. Their pricing was quite good as well. Highly recommend them.",
    image: "/images/testimonials/image12.webp",
  },
  {
    name: "Diane Smith",
    quote:
      "Just wanted to share what a wonderful experience working with Varsity Mulching has been. The workers were kind, courteous, efficient, and conscientious. They did a great job and we highly recommend them.",
    image: "/images/testimonials/image27.webp",
  },
  {
    name: "Karen Ballentine",
    town: "jamison-pa",
    services: ["mulching", "weed-control"],
    quote:
      "Connor and team did a great job today! They were prompt and polite. They worked hard and my yard looks great. They weeded, edged and mulched. The price for service was very reasonable.",
    image: "/images/testimonials/image37.webp",
  },
  {
    name: "Van Starner",
    town: "chalfont-pa",
    services: ["mulching"],
    quote:
      "Collin and his team (4 of them total) arrived at the time expected, did a beautiful job edging 7 perennial beds and installing 7 yds of organic mulch! Will be glad to have them back in the future!",
    image: "/images/testimonials/image31.webp",
  },
  {
    name: "Patricia Stewart",
    town: "warminster-pa",
    quote:
      "Excellent customer service! Very easy to get quote and schedule job. Reasonably priced. They worked efficiently from start to finish. Immaculate job.",
    image: "/images/testimonials/image9.webp",
  },
  {
    name: "Janet McIntyre",
    town: "doylestown-pa",
    quote:
      "I have never had such an amazing job on my landscaping. 200 percent perfect. Thank you again!",
    image: "/images/testimonials/image26.webp",
  },
  {
    name: "Matt Sykes",
    town: "chalfont-pa",
    quote:
      "The team did a fantastic job! Everything is so neat and looks amazing. An excellent price as well. This was our first time and we certainly will use them again!! Team lead was Niko. Update — our neighbors are all getting quotes since they loved the job the team did!",
    image: "/images/testimonials/image23.webp",
  },
  {
    name: "Micheal Haggerty",
    town: "furlong-pa",
    services: ["mulching", "spring-cleanup"],
    quote:
      "Connor and his crew did a great job on our spring cleanup and mulching. Connor was professional, helpful, and easy to work with, and the team clearly worked hard throughout the project. The whole property looks much better from the curb now.",
    image: "/images/testimonials/image5.webp",
  },
  {
    name: "Sandy McDaid",
    town: "chalfont-pa",
    quote: "Staff did a great job and beds look awesome. Team lead was Niko.",
    image: "/images/testimonials/image36.webp",
  },
  {
    name: "Christine Baranak",
    town: "chalfont-pa",
    services: ["mulching"],
    quote:
      "The Varsity Mulching crew was professional in conduct, prompt in providing the quote and in emailing approximate times for service. Then they gave exact date and time they would be at the house and they were there when they said they'd be! They were friendly, worked quietly and efficiently and mulched my front and side yard with a nice depth of mulch. Would use again! Thanks for the nice job!",
    image: "/images/testimonials/image4.webp",
  },
  {
    name: "Kris Ernst",
    town: "doylestown-pa",
    services: ["mulching"],
    quote:
      "Tyler and his crew did an outstanding job on our property — this is our second year working with Varsity Mulching, and they continue to exceed expectations. The landscape beds were cleaned up beautifully, and the fresh mulch was laid with real attention to detail. Highly recommend Varsity Mulching — we'll definitely be using them again next year!",
    image: "/images/testimonials/image19.webp",
  },
  {
    name: "Rich Rudnet",
    town: "warminster-pa",
    quote:
      "This company was spot on. Efficient, quality work, and clean up was superb. Very pleased.",
    image: "/images/testimonials/image11.webp",
  },
  {
    name: "William Aronson",
    town: "doylestown-pa",
    quote:
      "The crew was diligent, informative and congenial. I would definitely recommend this service!",
    image: "/images/testimonials/image30.webp",
  },
  {
    name: "Jeanne Ditsche",
    town: "warminster-pa",
    quote:
      "All the employees are polite, respectful, and are hard workers. They did a fabulous job on our garden beds and made them look better than they have ever looked. The price was reasonable and we will definitely recommend Varsity Mulching to family and friends. Thank you Connor and Crew.",
    image: "/images/testimonials/image38.webp",
  },
  {
    name: "Brittany McGinley",
    quote:
      "The Varsity Mulching team was awesome! We had booked another company to do the spring cleanup and mulching 2 weeks before our wedding to be held at our home. The Varsity crew led by Connor K was able to fit us in on short notice and left everything looking beautiful. We will be hiring them again.",
    image: "/images/testimonials/image2.webp",
  },
  {
    name: "Barbara Keener",
    town: "new-hope-pa",
    services: ["mulching"],
    quote:
      "Klay and his crew (Dylan and Ryan) did a beautiful job raking, edging and mulching the beds, and then cleaning up everything. They are hard working, diligent young men, and it was a pleasure working with them. I highly recommend them and Varsity Mulching.",
    image: "/images/testimonials/image14.webp",
  },
  {
    name: "Diane Dunbar",
    town: "chalfont-pa",
    quote:
      "Klay and Tyler's crew did an amazing job with our landscaping! They were professional, hardworking, and paid great attention to detail from start to finish. Our yard looks beautiful and completely transformed. I highly recommend Klay and Tyler's crew to anyone looking for quality landscaping and excellent service!",
    image: "/images/testimonials/image20.webp",
  },
  {
    name: "Stephen Ciliberto",
    town: "warminster-pa",
    quote:
      "Very professional and reasonably priced. They made sure the job was done per the agreed to scope and walked me through the work when it was complete. I will be using Varsity Mulching again!",
    image: "/images/testimonials/image22.webp",
  },
  {
    name: "Sandy Michaels",
    town: "doylestown-pa",
    quote: "Excellent work and great communication. Nice team.",
    image: "/images/testimonials/image25.webp",
  },
  {
    name: "John Salvatore",
    quote:
      "Tyler and his team did a great job. They were very thorough and cleaned up afterwards. My landscaping looks really nice.",
    image: "/images/testimonials/image8.webp",
  },
  {
    name: "Dave Ferrino",
    town: "north-wales-pa",
    quote: "Excellent work and excellent workers, went above and beyond my expectations.",
    image: "/images/testimonials/image32.webp",
  },
  {
    name: "Kim Stone",
    town: "furlong-pa",
    services: ["mulching"],
    quote:
      "Varsity Mulching did a great job with our spring mulching! Collin, Larry & Nick were professional, efficient, and delivered exceptional service. Working with Varsity Mulching has great follow up, friendly staff, and reasonable pricing.",
    image: "/images/testimonials/image34.webp",
  },
  {
    name: "Karin Curley",
    town: "chalfont-pa",
    quote: "Thank you Tyler and your team!!!! Great work!!",
    image: "/images/testimonials/image39.webp",
  },
  {
    name: "Donna Humski",
    town: "north-wales-pa",
    services: ["mulching"],
    quote:
      "The Varsity Team just finished my mulching. It was great working with Collin and Niko. The team was friendly, conscientious, and efficient. They engaged me at each step so that we were both clear on what was to be done. Great job guys!",
    image: "/images/testimonials/image21.webp",
  },
  {
    name: "Karen Andrews",
    town: "lansdale-pa",
    services: ["mulching"],
    quote:
      "Szymon and Ted did a great job edging and mulching our property in just one afternoon — no small feat. They were careful around young plants and their clean up once done was impeccable.",
    image: "/images/testimonials/image28.webp",
  },
  {
    name: "Tony Ghiorzi",
    town: "warminster-pa",
    services: ["mulching"],
    quote:
      "What a great bunch of young guys came to our house. Friendly, outgoing, collaborative and hard working. They listened to what we wanted and did a phenomenal job. They even mulched around our new mailbox without being asked. My wife said we'd hit a gold mine with this crew. A+.",
    image: "/images/testimonials/image15.webp",
  },
  {
    name: "Leah Quinn",
    town: "warminster-pa",
    quote: "We are very pleased with the work done. Our project lead was Szymon.",
    image: "/images/testimonials/image18.webp",
  },
  {
    name: "Debbi McMurdo",
    town: "chalfont-pa",
    services: ["mulching"],
    quote:
      "Varsity Mulching did an excellent job edging and mulching our gardens. They were very efficient, friendly and it all looks fantastic! Our project team lead was Collin! I would highly recommend this company to anyone!",
    image: "/images/testimonials/image35.webp",
  },
  {
    name: "Frances Emig",
    town: "warrington-pa",
    services: ["mulching"],
    quote:
      "I hired Varsity Mulching to remove old pine bark mulch & replace it with black mulch in my flower beds. Szymon and his assistant did a great job. They worked tirelessly making sure the edges were precise & the mulch was spread evenly. They were very courteous. It was a pleasure working with them.",
    image: "/images/testimonials/image7.webp",
  },
  {
    name: "Robert Marley",
    quote:
      "This mulching service was speedy, neat, and they used very high-quality mulch. In addition, every one of the young men working on our job was very professional, very polite and very dedicated to doing the job right. Their pricing is also very good.",
    image: "/images/testimonials/image1.webp",
  },
  {
    name: "Erin Sanders",
    quote:
      "Jacob and his crew did an amazing job! 10/10 would recommend. Bonus points for engaging in water balloon warfare with our son!!",
    image: "/images/testimonials/image17.webp",
  },
  {
    name: "Kristen Giordano",
    town: "doylestown-pa",
    services: ["mulching"],
    quote:
      "Varsity Mulching did an amazing job on my yard this year. The edging and mulching were done beautifully. I also appreciated the professionalism of the guys. Overall I would highly recommend Varsity Mulching!!",
    image: "/images/testimonials/image13.webp",
  },
  {
    name: "Brigette D.",
    town: "chalfont-pa",
    quote:
      "Varsity Mulching was so professional, efficient and organized. Andrew was a delight to work with and we came home from vacation to our landscaping looking absolutely amazing!! We will absolutely be using them again!",
    image: "/images/testimonials/image10.webp",
  },
  {
    name: "Bryan Sidwar",
    town: "warrington-pa",
    quote:
      "Great experience working with the crew from Varsity Mulching. Will definitely use them again!",
    image: "/images/testimonials/image6.webp",
  },
  {
    name: "Aubrey Buch",
    town: "north-wales-pa",
    quote:
      "Jacob and his team did an excellent job! They completed a job that normally takes me several weekends to do on my own. They were respectful of the property and cleaned everything up at the end. Will definitely be using them again.",
    image: "/images/testimonials/image24.webp",
  },
  {
    name: "Marta Chwistek",
    town: "warrington-pa",
    services: ["mulching", "bush-trimming"],
    quote:
      "We had a great experience with the Varsity Mulching team! They did a wonderful job with our shrub trimming and mulching. From scheduling the initial visit to making a final payment their service was professional, prompt and friendly. I highly recommend Varsity Mulching!",
    image: "/images/testimonials/marta-chwistek.jpeg",
  },
  {
    name: "Lynette Schiavoni",
    town: "chalfont-pa",
    quote:
      "Another great job done by Varsity Mulching. These guys run a very efficient business. I appreciate their transparency and keeping you up-to-date with the scheduling by sending reminder emails. Their work is very good and the landscaping looks beautiful. Shout out to Matthew the project lead!",
    image: "/images/testimonials/lynette-schiavoni.jpeg",
  },
  {
    name: "Jodi Stout",
    town: "furlong-pa",
    quote:
      "I was completely impressed by Varsity Mulching. They were prompt in responding to my inquiries and provided a detailed estimate on the spot. They scheduled me immediately and even confirmed service the day before. The crew was professional and fast! Extremely happy with their services.",
    image: "/images/testimonials/jodi-stout.webp",
  },
  {
    name: "Patti Finlay",
    quote:
      "Matt and his crew were responsive from the moment I inquired about mulching our property. They were courteous, polite, hard-working, on time, and concerned with providing the best customer service.",
    image: "/images/testimonials/patti-finlay.webp",
  },
  {
    name: "Mary Ann Pierce",
    town: "new-hope-pa",
    services: ["mulching"],
    quote: "Great communications, hard working and courteous team and very cost-effective price to mulch.",
    image: "/images/testimonials/mary-ann-pierce.jpeg",
  },
  {
    name: "Krista Spadt",
    town: "warrington-pa",
    services: ["mulching"],
    quote:
      "Varsity Mulching did a wonderful job! From the very first estimate visit, to the laying of the mulch, there was great communication and the work was top notch. We would recommend Varsity Mulching to anyone, and we will definitely use them again in the future!",
    image: "/images/testimonials/krista-spadt.webp",
  },
  {
    name: "Ryan Gamo",
    town: "chalfont-pa",
    services: ["mulching"],
    quote:
      "Big shoutout to Jacob and his crew for the awesome job they did with the mulching and edging around our house. They were super easy to work with, showed up on time, and really knew what they were doing. Highly recommend!",
    image: "/images/testimonials/ryan-gamo.webp",
  },
  {
    name: "Eileen Gresh",
    town: "lansdale-pa",
    quote:
      "I am very pleased with the work Matt and his team did. I highly recommend them. Everything looks perfect.",
    image: "/images/testimonials/eileen-gresh.webp",
  },
]
