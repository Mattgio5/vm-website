import type { Testimonial } from "@/lib/testimonials"

/**
 * Google reviews from 2026, used on the town pages only (the homepage carousel
 * uses lib/testimonials.ts, which has photos). Each customer was matched by
 * name to their Jobber property and to a job near the review date.
 *
 * Quotes are word for word. "…" marks a review Google cut short in the export;
 * paste in the full text when you have it. Order is display order.
 */
export const googleReviews: Testimonial[] = [
  // doylestown
  {
    name: "Janice Kilty",
    quote:
      "Tyler and his crew did an excellent job of pruning, mulching, weeding & edging all our flowerbeds. We wouldn't hesitate to use them again.",
    town: "doylestown-pa",
    services: ["mulching", "weed-control", "bush-trimming"],
  },
  {
    name: "Zahra Nazari",
    quote:
      "Absolutely happy with our gorgeous trees. We had them install 34 privacy trees for us, and could not be happier with the entire process, from quotes all the way to planting.",
    town: "doylestown-pa",
  },
  {
    name: "Denise Glick",
    quote:
      "From first visit to completion everyone was excellent. Polite, friendly and hard working. They got the job done as requested and asked all the right questions. I’ll be calling back for spring cleanup.",
    town: "doylestown-pa",
    services: ["mulching", "bush-trimming"],
  },
  {
    name: "Howard Schargel",
    quote:
      "Fair estimate provided. Great communication. Guys showed up on time and completed the work. Things look great!",
    town: "doylestown-pa",
    services: ["mulching"],
  },
  {
    name: "Lori Eckenrode Litts",
    quote:
      "The Varsity guys did a great job clearing out a tangled mess, they were polite, efficient and very hard workers. I recommend their services.",
    town: "doylestown-pa",
    services: ["bush-trimming"],
  },
  {
    name: "Ron Naar",
    quote:
      "Jacob and his crew were very professional, courteous, and meticulous to detail. Our mulch beds have never looked so clean and well kept. We would recommend their services regardless of the size of your property.",
    town: "doylestown-pa",
    services: ["bush-trimming"],
  },
  {
    name: "Chuck Durning",
    quote:
      "I used Varsity Mulching for the first time this year to put down my mulch. The process was simple and efficient. …",
    town: "doylestown-pa",
    services: ["mulching"],
  },
  {
    name: "Allen Mitchell",
    quote:
      "This was a great service for a very fair price. I usually aerate and seed myself. …",
    town: "doylestown-pa",
    services: ["aeration-overseeding"],
  },
  {
    name: "Tania Hedlund",
    quote:
      "Connor was friendly and professional / he and his team did a great job prepping our yard and play set area for a party",
    town: "doylestown-pa",
    services: ["mulching", "bush-trimming"],
  },
  {
    name: "Kathy Covino",
    quote:
      "This was our first time using Varsity Mulching and it was an outstanding experience from start to finish. …",
    town: "doylestown-pa",
    services: ["mulching"],
  },
  {
    name: "Jean McDonough",
    quote:
      "Connor and his crew did a fantastic job! The yard looks beautiful! …",
    town: "doylestown-pa",
    services: ["mulching", "bush-trimming"],
  },
  {
    name: "Lansing Fernandes",
    quote:
      "The crew worked hard and very efficiently. Good leadership- fine job, leaving us quite happy. Would definitely use V M again!!!",
    town: "doylestown-pa",
    services: ["mulching"],
  },
  {
    name: "Maureen McCreadie",
    quote:
      "I am very happy with this service. They arrived on schedule, did a great job, and left things tidy afterwards. I’ll be back.",
    town: "doylestown-pa",
  },
  {
    name: "Bob Shaffer",
    quote:
      "Great service, well-organized, very professional. . . Will use again and recommend to friends. Nico and crew - ask for them",
    town: "doylestown-pa",
  },
  {
    name: "Melanie Pennisi",
    quote:
      "Connor and his team did an amazing job on the mulch, I greatly appreciate their hard work.",
    town: "doylestown-pa",
    services: ["mulching"],
  },
  {
    name: "Alfred Ashton",
    quote:
      "Jacob and his crew did a fantastic job, I am very pleased with the work.",
    town: "doylestown-pa",
  },
  {
    name: "Michelle Laurilla",
    quote:
      "Varsity Mulching showed up on time, and Tyler’s crew did a truly amazing job. …",
    town: "doylestown-pa",
    services: ["bush-trimming"],
  },
  {
    name: "Frank Bolinski",
    quote:
      "On time as scheduled, courteous, respectful, good communication",
    town: "doylestown-pa",
    services: ["mulching"],
  },
  // newtown
  {
    name: "Thomas Reese",
    quote:
      "Crew arrived on time and date as agreed. All workers were courteous and attentive to our questions and concerns. Collected all debris and cleaned off excess mulch. Overall excellent work.",
    town: "newtown-pa",
    services: ["mulching"],
  },
  {
    name: "Joseph Fanelli",
    quote:
      "Szymon & Team was Awesome coordinating our request into reality. Professional, clean & organized. We will gladly recommend & use again for Fall cleanup.",
    town: "newtown-pa",
  },
  {
    name: "Jonathan Shain",
    quote:
      "Wow is all I can say! Varsity did fantastic and careful work on my relatively small bush and shrub trimming job. …",
    town: "newtown-pa",
    services: ["bush-trimming"],
  },
  {
    name: "Mike Kusters",
    quote:
      "Varsity guys Did a great job. I would definitely recommend them. They spend Some time listening before doing anything. Very professional",
    town: "newtown-pa",
    services: ["aeration-overseeding"],
  },
  {
    name: "Andrea Garberina",
    quote:
      "The gentlemen from Varsity who took care of my front and back garden did an amazing job! …",
    town: "newtown-pa",
  },
  {
    name: "Ed Birch III",
    quote:
      "I HIGHLY recommend Varsity Mulching. …",
    town: "newtown-pa",
    services: ["mulching"],
  },
  {
    name: "Richard Boats",
    quote:
      "We are very pleased with the results and would use again!",
    town: "newtown-pa",
  },
  // new-hope
  {
    name: "Claire Lankas",
    quote:
      "Connor and his crew were great! Very hardworking, polite and the landscaping looked beautiful when they were finished.",
    town: "new-hope-pa",
    services: ["mulching", "bush-trimming"],
  },
  {
    name: "Carole Borys",
    quote:
      "I called Varsity for a leaf cleanup estimate and within 10 days, the crew showed up as promised and did a great job. …",
    town: "new-hope-pa",
    services: ["fall-cleanup-leaf-removal"],
  },
  {
    name: "David C. Chen",
    quote:
      "Truly excellent planning, timeliness, ongoing communications, people who listen/ respond, and of course the work itself! …",
    town: "new-hope-pa",
    services: ["fall-cleanup-leaf-removal"],
  },
  {
    name: "Matthew Griffith",
    quote:
      "Fantastic job. Great group of hard working young men.",
    town: "new-hope-pa",
    services: ["mulching"],
  },
  // north-wales
  {
    name: "John Carney",
    quote:
      "The leaf removal from our property was superb. The guys listened when I showed them our boundary lines and were accommodating when I needed to chat with them. I highly recommend Varsity Mulching.",
    town: "north-wales-pa",
    services: ["fall-cleanup-leaf-removal"],
  },
  {
    name: "Marybeth Lambert",
    quote:
      "Connor and his crew did a great job. They arrived on time, did a stellar job mulching and cleaned up before they left. I will be hiring Varsity Mulching again.",
    town: "north-wales-pa",
    services: ["mulching"],
  },
  {
    name: "Donna Curry",
    quote:
      "Tyler and his team did an incredible job! I wish I had taken before pictures (it was really bad). I’m so happy with the job they did. They were quick, thorough, and super nice! 10 out of 10 - RECOMMEND!!",
    town: "north-wales-pa",
  },
  {
    name: "Ken Fine",
    quote:
      "Connol’s crew was great. Went right to work, walked the property with me to verify the work to be done. They answered all my questions and the work looks great. Could not ask for more!!!",
    town: "north-wales-pa",
  },
  {
    name: "Joe Kirsche",
    quote:
      "Good communication, fair pricing and professional work. Project lead was Collin. …",
    town: "north-wales-pa",
  },
  {
    name: "Susan Rotzal",
    quote:
      "Connor and his crew were excellent!! …",
    town: "north-wales-pa",
    services: ["mulching"],
  },
  {
    name: "Amy Springer",
    quote:
      "Varsity Mulching is AWESOME!!! Everyone is super nice! My yard looks awesome! I can’t thank them enough!!!",
    town: "north-wales-pa",
    services: ["mulching"],
  },
  {
    name: "Todd Li",
    quote:
      "Tyler’s team did great job. We are very satisfied. Keep going!",
    town: "north-wales-pa",
    services: ["mulching"],
  },
  {
    name: "Katie Michaleski",
    quote:
      "Great service and job well done.",
    town: "north-wales-pa",
    services: ["mulching", "bush-trimming"],
  },
  {
    name: "Nikki Freed",
    quote:
      "Super quick and friendly. Szymon and crew",
    town: "north-wales-pa",
    services: ["mulching"],
  },
  {
    name: "Sapan Patel",
    quote:
      "Niko handled the aeration and overseeding and did an excellent job. …",
    town: "north-wales-pa",
    place: "Hatfield",
    services: ["aeration-overseeding"],
  },
  // lansdale
  {
    name: "Mark McGarry",
    quote:
      "Tyler and crew were outstanding! Very personable, asked questions to assure the job was done the way I wanted. Tyler ran the work extremely efficiently and the end result was perfect! Highly recommend Varsity Mulching!",
    town: "lansdale-pa",
    services: ["mulching", "bush-trimming"],
  },
  {
    name: "Rachel Hoffman",
    quote:
      "My first time using Varsity and they will be my go to from now on! They did an incredible job, the edging looks so nice and they trimmed shrubs, cleaned ip a little. Great work!!",
    town: "lansdale-pa",
    services: ["mulching", "bush-trimming"],
  },
  {
    name: "Eugene Moyer",
    quote:
      "Excellent mulching service. They arrived as scheduled and did a great job. I would recommend.",
    town: "lansdale-pa",
    services: ["mulching"],
  },
  {
    name: "Kelly Firriolo",
    quote:
      "Very happy with Varsity Mulching! The guys were well mannered, thoughtful, and thorough. …",
    town: "lansdale-pa",
    services: ["fall-cleanup-leaf-removal"],
  },
  {
    name: "Keith Chin",
    quote:
      "Nico did an excellent job with the aeration and overseeding. Clearly explained the process and cleaned up it was completed.",
    town: "lansdale-pa",
    place: "Souderton",
    services: ["aeration-overseeding"],
  },
  {
    name: "Mike Stewart",
    quote:
      "Great job, courteous, good equipment, good turn-around time, nice guys, cleaned up good, great price for lawn aeration.",
    town: "lansdale-pa",
    place: "Souderton",
    services: ["aeration-overseeding"],
  },
  // buckingham
  {
    name: "Rachel Mauer",
    quote:
      "From start to finish my experience was top notch! Connor and his crew showed up today and did an amazing job. …",
    town: "buckingham-pa",
    services: ["mulching"],
  },
  {
    name: "Elinor Bagnato",
    quote:
      "Great company to work with. Responsive, respectful, showed up on time and exceeded expectations! Would definitely recommend and hire them again.",
    town: "buckingham-pa",
    place: "Furlong",
    services: ["mulching"],
  },
  {
    name: "Katie McGowan",
    quote:
      "Varsity mulching did an awesome job on our mulch this morning. …",
    town: "buckingham-pa",
    place: "Pipersville",
    services: ["mulching"],
  },
  {
    name: "Peggy Del Brocco",
    quote:
      "Very pleased with the quality of work, the speed and the young men were all very polite.",
    town: "buckingham-pa",
    place: "Doylestown",
  },
  // chalfont
  {
    name: "Bob Louderback",
    quote:
      "Varsity Mulch did a great job! Showed up on time and cleaned out our flower beds and weeded before laying down 4 yards of mulch. Cleaned up everything and our yard looks great! Thanks Klay!",
    town: "chalfont-pa",
    services: ["mulching", "weed-control"],
  },
  {
    name: "Paul Dotzman",
    quote:
      "A great local business. Smooth process from start to finish. On time with excellent service. Highly recommend!",
    town: "chalfont-pa",
  },
  {
    name: "William Catalano",
    quote:
      "The gentleman who did the work were very professional. They left my house very clean. I would recommend Varsity Mulching. I will be using them in the future.",
    town: "chalfont-pa",
    services: ["aeration-overseeding"],
  },
  {
    name: "Rich Nagle",
    quote:
      "Excellent professional work. We had Varsity do a yard debris clean-up, spread mulch and edge the beds. …",
    town: "chalfont-pa",
    services: ["mulching"],
  },
  {
    name: "Kimberly Pultro",
    quote:
      "Tyler’s team was top notch! They worked quickly and efficiently, weeding and mulching, while taking great care around my existing plants. I love the way my beds look! Thanks guys!",
    town: "chalfont-pa",
    place: "New Britain",
    services: ["mulching", "weed-control"],
  },
  // yardley
  {
    name: "Anne M Apple",
    quote:
      "Tyler’s crew came out to weed, mulch and remove a couple bushes and they did a great job. …",
    town: "yardley-pa",
    services: ["mulching", "weed-control"],
  },
  {
    name: "Peter Cunningham",
    quote:
      "Connor and his team did a great job. The work was excellent and all of the team were very courteous and respectful. I will certainly recommend you to others.",
    town: "yardley-pa",
    place: "Newtown",
    services: ["mulching"],
  },
  {
    name: "Brian Gearhart",
    quote:
      "Szymon and crew did an excellent job with cleanup and mulching, as was the case last year as well. Planning on continuing to use them again in the future for sure.",
    town: "yardley-pa",
    place: "Newtown",
    services: ["mulching"],
  },
  {
    name: "Lisa Strand",
    quote:
      "Tyler and Niko and team did an amazing job for me with weeding my property! …",
    town: "yardley-pa",
    place: "Langhorne",
    services: ["weed-control"],
  },
  // ambler
  {
    name: "Karen Cavallo",
    quote:
      "Conner and his crew did a great edging and mulching numerous beds on our property. They worked efficiently and paid attention to the particulars of the work. Thanks guys.",
    town: "ambler-pa",
    services: ["mulching"],
  },
  {
    name: "Doug Leavitt",
    quote:
      "Team at Varsity Mulching did a great job mulching the beds around the house. Collin and his crew were very concerned that they delivered exactly what was promised. Edging was fantastic!!",
    town: "ambler-pa",
    services: ["mulching"],
  },
  {
    name: "David Bell",
    quote:
      "Varisty Mulching and the team led by Connor did an excellent job on 6/8/26. …",
    town: "ambler-pa",
  },
  {
    name: "Leah Gaffney",
    quote:
      "Quick with a quote appointment and the team was on time, personable and did good work.",
    town: "ambler-pa",
  },
  // perkasie
  {
    name: "Mike Beans",
    quote:
      "The team showed up when they said they would and did an awesome job. I would highly recommend Varsity as they go above and beyond and all of their team is polite and diligent.",
    town: "perkasie-pa",
  },
  {
    name: "Chris Boyd",
    quote:
      "Amazing work! Super fast and professional, I’ll be using Varsity again in the future!",
    town: "perkasie-pa",
    services: ["mulching"],
  },
  {
    name: "Shawn Harr",
    quote:
      "On time and professional",
    town: "perkasie-pa",
    services: ["fall-cleanup-leaf-removal"],
  },
  {
    name: "Joseph Travaglini",
    quote:
      "Szymon and his team were prompt, efficient, and did a great job! Would highly recommend",
    town: "perkasie-pa",
    place: "Dublin",
  },
  {
    name: "Michael Papp",
    quote:
      "Tyler and his crew did an amazing job on our fall cleanup. I would highly recommend hiring Varsity Mulching for all your landscaping projects and needs.",
    town: "perkasie-pa",
    place: "Quakertown",
    services: ["fall-cleanup-leaf-removal"],
  },
  // furlong
  {
    name: "Antonio Cabal",
    quote:
      "Varsity Mulching did an outstanding job! …",
    town: "furlong-pa",
    services: ["mulching"],
  },
  // jamison
  {
    name: "David Sonnet",
    quote:
      "Varsity Mulch did a great job cleaning up my garden bed which got out of control. Weed and Mulch and ready for some new plants. Crew was nice, friendly, and helpful with my questions. Highly recommend.",
    town: "jamison-pa",
    services: ["mulching", "weed-control"],
  },
  {
    name: "Kerry Murphy",
    quote:
      "Smart, polite young men arrived on time, did excellent work and managed quickly through a small problem with my fence. HQ kept me well advised all along the way. I will use this company again when the need arises.",
    town: "jamison-pa",
  },
  {
    name: "Cathy Candando",
    quote:
      "Thank you Varsity Mulching! Our yard looks beautiful! Young men were professional and friendly. Highly recommend this company.",
    town: "jamison-pa",
  },
  {
    name: "Terri Mohapp",
    quote:
      "Varsity Mulching did a great job! They cut and edged and the flower beds look great! …",
    town: "jamison-pa",
    services: ["mulching", "bush-trimming"],
  },
  {
    name: "Denise Lannon",
    quote:
      "Very happy with how quick the whole process was from having estimate to appointment to schedule removal of a very large rose bush.",
    town: "jamison-pa",
  },
  {
    name: "Lynda Reese",
    quote:
      "Great communication, fair pricing, excellent work!",
    town: "jamison-pa",
  },
  {
    name: "Ken Kirkner",
    quote:
      "Job was done vet well, they were on time and efficient. Connor had a great team!",
    town: "jamison-pa",
    services: ["mulching"],
  },
  // warrington
  {
    name: "Joe Brett",
    quote:
      "We used Varsity Mulch for mulching ,bush trimming and removal services. We are very pleased with their fair pricing and excellent work.",
    town: "warrington-pa",
    services: ["mulching", "bush-trimming"],
  },
  {
    name: "Gregory Tomlinson",
    quote:
      "Fellas did great work! Organized, efficient and all around great job. Reasonably priced too!",
    town: "warrington-pa",
    services: ["mulching", "bush-trimming"],
  },
  {
    name: "Joe McKinley",
    quote:
      "Great job by Szymon and the team! Arrived on time and cleanup was excellent!",
    town: "warrington-pa",
  },
  {
    name: "Matthew Bendzlowicz",
    quote:
      "Got a great price and great service from Szymon and his crew. Nice work.",
    town: "warrington-pa",
  },
  {
    name: "John Spadaro",
    quote:
      "Chase and his crew did an excellent job. Would recommend!",
    town: "warrington-pa",
  },
  {
    name: "Dan Dunn",
    quote:
      "Hired these guys for aeration and seeding. They did a great job, I even had some special requests. Very pleased with the service and their technician was friendly and professional!",
    town: "warrington-pa",
    place: "Horsham",
    services: ["aeration-overseeding"],
  },
  {
    name: "Michael Mee",
    quote:
      "Prompt, professional and complete service. Good job and good price.",
    town: "warrington-pa",
    place: "Horsham",
    services: ["fall-cleanup-leaf-removal"],
  },
  // warminster
  {
    name: "Anne Crompton",
    quote:
      "The Varsity Mulching crew did an excellent job weeding and mulching our garden beds. Kudos to Tyler and his crew for working so hard under brutal heat conditions. It looks great!",
    town: "warminster-pa",
    services: ["mulching", "weed-control"],
  },
  {
    name: "Susan Fallon",
    quote:
      "Jacob, Tyler and their crew were all very professional, personable and did exactly what I was looking for! They all did a great job! Will definitely call them again!",
    town: "warminster-pa",
    services: ["mulching", "bush-trimming"],
  },
  {
    name: "Ray Garner",
    quote:
      "Tyler and his crew did a fantastic job. Very friendly, detailed and cleaned up well when they were done. Definitely recommend.",
    town: "warminster-pa",
  },
  {
    name: "Michael Jeronis",
    quote:
      "Chase and his crew did fantastic job, the Mulched Beds look great and they pulled a bunch of bushes and filled the area with top soil. Whole crew worked hard the whole time.",
    town: "warminster-pa",
    services: ["mulching"],
  },
  {
    name: "Claire Ginsburg",
    quote:
      "It was such a delightful experience to have szymon do my lawn. I asked him to do many tasks which he did very graciously Keep sending people like him.",
    town: "warminster-pa",
  },
  {
    name: "Heidi Hughes",
    quote:
      "I am highly pleased with Varsity Mulching. …",
    town: "warminster-pa",
  },
  {
    name: "Kelly J. Jennings",
    quote:
      "Super responsive phone calls and made their appointment to come visit me within days of my request. …",
    town: "warminster-pa",
  },
  {
    name: "Joseph El-Maqussi",
    quote:
      "Good work with aeration and overseading",
    town: "warminster-pa",
    services: ["aeration-overseeding"],
  },
]
