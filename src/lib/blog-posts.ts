import { assetUrl } from "@/lib/asset-url";
import recAward from "@/assets/recognition/commitment_award_2026.jpeg.asset.json";
import abaRegistration from "@/assets/aba-north/registration.jpeg.asset.json";
import abaEyeScreening from "@/assets/aba-north/eye-screening.jpeg.asset.json";
import abaStoveKit from "@/assets/aba-north/recipient-stove.jpeg.asset.json";
import abaRecipientPointing from "@/assets/aba-north/recipient-pointing.jpeg.asset.json";
import abaRecipientStove from "@/assets/aba-north/stove-kit.jpeg.asset.json";
import abaRecipientSeated from "@/assets/aba-north/recipient-seated.jpeg.asset.json";

export type BlogImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  pos?: string;
};

export type BlogBlock =
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "image"; image: BlogImage }
  | { type: "imageGrid"; images: BlogImage[]; caption: string };

export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  date: string;
  dateLabel: string;
  subtitle: string;
  organisation?: string;
  image: string;
  imagePos: string;
  imageAlt: string;
  imageCaption?: string;
  body: (string | BlogBlock)[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "clean-cookstoves-aba-north-2026",
    title: "Thirty stoves, two days, one local government",
    category: "Clean Cookstoves for Enhanced Well-Being Programme, Aba North",
    date: "2026-12-11",
    dateLabel: "December 2026",
    organisation: "Aba North Local Government Area Council, Abia State",
    subtitle:
      "Ebron spent two days at the Aba North LGA Headquarters with free eye screening, health talks on firewood smoke, live cooking demonstrations, and thirty clean cookstoves handed to women who cook on firewood every day.",
    image: assetUrl(abaRecipientStove),
    imagePos: "center 30%",
    imageAlt:
      "A woman holding her new clean cookstove and a bag of wood pellets in front of the programme banner.",
    imageCaption:
      "A woman with her new clean cookstove and starter pellets.",
    body: [
      "On 10 and 11 December 2026, Ebron Sustainable Solution ran the Clean Cookstoves for Enhanced Well-Being Programme at the Aba North Local Government Area Headquarters in Eziama Aba, Abia State, in partnership with the Aba North Local Government Area Council.",
      "Most of the conversation about clean cooking in Nigeria happens in conference rooms. This one happened in a yard, under a canopy, with women who cook on firewood every single day.",
      { type: "heading", text: "Why this, and why here" },
      "A woman cooking over an open fire breathes smoke for several hours a day, every day, for most of her adult life. It settles in her lungs and it sits in her eyes. She is also the one who finds the firewood, which costs either money she would rather spend on something else or hours she does not have.",
      "None of that is news to the women in Aba North. What is usually missing is a stove they can actually use, someone to show them how it works, and a reason to trust that it is worth changing a way of cooking they have used their whole lives. That is what the two days were built around.",
      { type: "heading", text: "What the two days covered" },
      {
        type: "list",
        items: [
          "Registration and intake for everyone who came",
          "Free eye screening, with reading glasses dispensed on the spot to those who needed them",
          "A health talk on what firewood smoke does to the lungs and the eyes over years of exposure",
          "A live demonstration of how to light the cookstove, feed it and cook on it",
          "Handover of thirty clean cookstoves to thirty women",
        ],
      },
      {
        type: "image",
        image: {
          src: assetUrl(abaRegistration),
          alt: "A health worker filling in a form at a table while a group of women sit waiting.",
          width: 1080,
          height: 810,
          caption: "Registration and intake under the canopy at the LGA headquarters.",
          pos: "center center",
        },
      },
      "The eye screening was run by Pillars of Vision and Health. It matters more than it may look on paper. Years of cooking in smoke damages sight, and for most of the women who came through that tent it was the first time anyone had examined their eyes.",
      {
        type: "image",
        image: {
          src: assetUrl(abaEyeScreening),
          alt: "An optician examining a woman's eyes at a table with a trial lens case open.",
          width: 810,
          height: 1080,
          caption: "Free eye screening with Pillars of Vision and Health.",
          pos: "center center",
        },
      },
      "The demonstration mattered for a different reason. A stove that nobody has been taught to use is a stove that ends up in a corner of the compound within a month. Nobody went home unsure of how theirs works.",
      { type: "heading", text: "What each woman received" },
      "Thirty women left with a clean cookstove supplied by our technical partner, PowerStove NG, a cooking pot, and a starter supply of wood pellets to get going with. The pellets burn far cleaner than firewood, and the stove is built to use a fraction of the fuel an open fire swallows.",
      {
        type: "image",
        image: {
          src: assetUrl(abaStoveKit),
          alt: "A clean cookstove, a pot and bags of wood pellets displayed on a table in front of the programme banner.",
          width: 960,
          height: 1280,
          caption: "The cookstove, a cooking pot and a starter supply of wood pellets.",
          pos: "center center",
        },
      },
      "Thirty stoves is not a national programme. It is thirty kitchens, and the households behind them, where cooking is about to get a great deal less harmful. That is a real number, and it is the one we are starting from.",
      {
        type: "imageGrid",
        images: [
          {
            src: assetUrl(abaRecipientPointing),
            alt: "A woman smiling and pointing at the clean cookstove she has just received.",
            width: 810,
            height: 1080,
            pos: "center 30%",
          },
          {
            src: assetUrl(abaRecipientSeated),
            alt: "An older woman seated, holding her new clean cookstove and wood pellets.",
            width: 810,
            height: 1080,
            pos: "center 30%",
          },
        ],
        caption: "Some of the women who received a stove.",
      },
      { type: "heading", text: "Who made it possible" },
      "This programme was funded through the Commitment Award 2026, presented to our CEO by the Willy Brandt School of Public Policy at the University of Erfurt, Germany, with support from the Engagementpreis-Stiftung. It was hosted by the Aba North Local Government Area Council, with PowerStove NG as technical partner and Pillars of Vision and Health handling the eye screening.",
      "Our thanks to the Council for opening its headquarters to us, and to the women of Aba North who gave up two mornings to sit with us and try something new.",
      "A clean stove does not solve everything. But for thirty households in Aba North, cooking no longer has to cost a woman her health.",
    ],
  },
  {
    slug: "commitment-award-2026",
    title: "Commitment Award 2026 · University of Erfurt",
    category: "Awards",
    date: "2026-07-26",
    dateLabel: "July 2026",
    subtitle:
      "Our CEO received the Commitment Award 2026 at the Willy Brandt School of Public Policy, University of Erfurt, in recognition of sustainable work on clean energy and community development.",
    image: assetUrl(recAward),
    imagePos: "center 40%",
    imageAlt: "Commitment Award 2026 ceremony at the University of Erfurt",
    body: [
      "We're proud to share that our CEO has been honored with the Commitment Award 2026 at the Willy Brandt School of Public Policy, University of Erfurt, Germany. The award recognizes individuals whose work reflects a genuine, sustained commitment to social and environmental impact, not a single project, but a body of work built over years.",
      "That work has taken many forms: clean cookstove initiatives that reduce indoor air pollution and cut household energy costs, community development programs that put decision-making in the hands of the people they serve, and environmental protection efforts designed to scale far beyond any one region. What connects all of it is a simple belief: that sustainability and empowerment aren't separate goals. Communities thrive when they have both the tools and the agency to shape their own future.",
      "This recognition belongs to everyone who has contributed to that mission, our team, our partners, and the communities who trusted us to work alongside them. It's a meaningful milestone, and also a reminder of how much more there is to do.",
      "We're grateful to the Willy Brandt School of Public Policy for this honor. It strengthens our resolve to keep building solutions that are both scalable and genuinely rooted in the needs of the people they're meant to serve.",
    ],
  },
];

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
