import type { ImageKey } from "./images";

export const PROGRAMS: {
  slug: string;
  title: string;
  summary: string;
  details: string[];
  image: ImageKey;
  position: string;
}[] = [
  {
    slug: "food-nutrition",
    title: "Food and nutrition",
    summary:
      "We provide nutritious food to vulnerable children to support healthy growth and wellbeing.",
    details: [
      "Nutritious food for children in need",
      "Support for healthy growth",
      "Better wellbeing at home and at school",
    ],
    image: "child",
    position: "object-center",
  },
  {
    slug: "education-support",
    title: "Education support",
    summary:
      "We give children what they need to stay in school, from uniforms to textbooks.",
    details: [
      "School uniforms and shoes",
      "Exercise books and pens",
      "Textbooks",
    ],
    image: "school",
    position: "object-center",
  },
  {
    slug: "health-protection",
    title: "Health and protection",
    summary:
      "We promote children’s rights, healthcare and safe environments free from abuse and discrimination.",
    details: [
      "Promoting children’s rights",
      "Access to healthcare",
      "Safe environments, free from abuse and discrimination",
    ],
    image: "protection",
    position: "object-[50%_30%]",
  },
];

export const OBJECTIVES = [
  "Providing livelihood support to children living with HIV/AIDS.",
  "Advocating, lobbying and promoting children’s rights.",
  "Supporting children born and growing up in prison cells, refugee camps and on the streets of Malawi.",
  "Promoting early childhood education (ECD).",
  "Assisting young mothers to return to school and remain in education.",
  "Empowering poverty-stricken families to support their children’s education and care.",
  "Raising awareness about social media dangers, substance and drug abuse, sexual exploitation and child trafficking.",
];

export const DISTRICTS = [
  "Mulanje",
  "Thyolo",
  "Phalombe",
  "Blantyre",
  "Chiradzulu",
  "Zomba",
  "Mwanza",
];
