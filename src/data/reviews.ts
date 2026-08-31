export type ClientReview = {
  id: string;
  quote: string;
  name: string;
  company?: string;
  role?: string;
  service?: string;
  workSlug?: string;
  image?: string;
  published: boolean;
};

export const reviews: ClientReview[] = [
  {
    id: "ggoll66",
    quote:
      "Working with Raji Dewebs was an excellent experience from start to finish. From the very beginning, he took the time to truly understand my vision, goals, and brand, and translated that into a website that looks professional, modern, and perfectly aligned with what I wanted.",
    name: "ggoll66",
    company: "United States",
    service: "Web Design",
    published: true,
  },
  {
    id: "foxygenerators",
    quote:
      "We've been working with Raji Dewebs for a long time at foxygenerators.com. Raji Dewebs is very professional and easily understands how things work and what you need for your project. The results are fantastic. We will definitely work together again in the future.",
    name: "Foxygenerators",
    company: "foxygenerators.com",
    service: "Web Design / Development",
    workSlug: "foxygenerators",
    published: true,
  },
  {
    id: "izylosapps",
    quote:
      "Great Professional Project is done Just on time with high quality details on project which I liked a lot. Looking forward for next projects to work with Raji Dewebs team together.",
    name: "Izylosapps",
    company: "Turkey",
    service: "Web Design / Development",
    published: true,
  },
  {
    id: "kw004323",
    quote: "Great experience as always! The product turned out amazing!",
    name: "kw004323",
    company: "United States",
    service: "Web Design",
    published: true,
  },
];

export const publishedReviews = reviews.filter((review) => review.published);
