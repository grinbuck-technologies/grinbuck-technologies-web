export const CLICKIT_HERO = {
  eyebrow: "A Grinbuck3D product line",
  tagline: "The click, engineered properly.",
  thesis:
    "A click is one of the most versatile behavioural tools ever made. Most people reach for ClickIT to keep their hands busy. Some use it to train a dog. It's the same clicker either way.",
  cta: "Shop the clicker",
  motionCaption: "Click · Click · Click",
};

export type ProductFact = { label: string; value: string };

export const PRODUCT_FACTS: ProductFact[] = [
  { label: "Material", value: "ABS plastic" },
  { label: "Made", value: "3D-printed and assembled in Victoria, BC" },
  { label: "Size", value: "Pocket-sized" },
  { label: "Sound", value: "Silent or audible" },
  { label: "Power", value: "No batteries, no screen, nothing to charge" },
];

export const VARIANT_BEATS = [
  "ClickIT ships in two variants: silent and audible. Same clicker, same build, different sound.",
  "Silent suits quiet spaces. Audible suits training. Neither is locked to one use, so pick whichever fits how you'll use it.",
];

export const FOCUS_EYEBROW = "Focus & Regulation";
export const FOCUS_HEADING = "For focus.";
export const FOCUS_LEAD =
  "ADHD is now the most commonly diagnosed long-term condition among children and youth in Canada.";
export const FOCUS_CONTEXT =
  "One in four Canadian children and youth, more than 1.6 million kids, now has at least one diagnosed long-term condition (Public Health Agency of Canada, Canadian Health Survey on Children and Youth, 2023).";

export type PrevalenceRow = { label: string; percent: number; isLatest: boolean };

/** Prevalence figures from the Public Health Agency of Canada, 2019 vs 2023. */
export const PREVALENCE: PrevalenceRow[] = [
  { label: "ADHD · 2019", percent: 6.7, isLatest: false },
  { label: "ADHD · 2023", percent: 8.4, isLatest: true },
  { label: "Autism · 2019", percent: 2.0, isLatest: false },
  { label: "Autism · 2023", percent: 3.0, isLatest: true },
];
export const PREVALENCE_SCALE_MAX = 10;
export const PREVALENCE_TITLE = "Prevalence, children & youth in Canada";
export const PREVALENCE_NOTE = "Scale: 0–10%. Source: Public Health Agency of Canada, 2023.";

export type ArgumentBlock = { label: string; lead: string; beats: string[] };

export const FOCUS_ARGUMENTS: ArgumentBlock[] = [
  {
    label: "The spinner problem",
    lead: "Fidget spinners answered that need badly enough to get banned.",
    beats: [
      "At the peak of the craze, about a third of the top 200 US schools banned fidgets outright.",
      "The research backs the bans, at least for spinners. Studies found they increased distracted behaviour in kids with ADHD and dragged down third-graders' math scores.",
      "One university lecture study found spinners cut retention substantially for the student using one, and measurably for students sitting nearby.",
    ],
  },
  {
    label: "Visual vs tactile",
    lead: "The problem is that spinners are visual. They demand hand-eye coordination.",
    beats: [
      "That pulls the user's eyes, and their neighbours' eyes, off whatever they're supposed to be doing.",
      "Occupational therapists have always recommended the opposite: something tactile, worked by feel, that never asks to be looked at.",
    ],
  },
  {
    label: "Volume",
    lead: "The other complaint is volume.",
    beats: [
      "Ask teachers and they're close to unanimous. The fidgets that survive in a classroom are the quiet ones.",
      "A clicking pen is the textbook example of what not to do.",
      "ClickIT is built to the constraint teachers actually name: feedback you can feel without looking, at a volume the room never hears.",
    ],
  },
];

export const HONESTY_LEAD = {
  plain: "Most fidget brands would rather you didn't look too closely at the research.",
  accent: "ClickIT is built assuming you will.",
};

export const RESEARCH_EYEBROW = "What the research actually shows";
export const RESEARCH_HEADING =
  "The evidence that fidget tools improve attention or grades is weak.";
export const RESEARCH_BEATS = [
  "A controlled classroom study of a leading tactile fidget, the Fidget Cube, found no improvement in on-task behaviour or math productivity. Its authors suggested schools consider phasing fidgets out entirely (Croley, Drevon & Decker, 2022).",
  "The honest summary across reviews: fidgeting doesn't reliably improve attention.",
  "At best, for some people in some contexts, it may displace more disruptive habits and support self-regulation (Edutopia, 2024).",
];
export const POSITIONING_BEATS = [
  "ClickIT doesn't claim to improve focus, attention, grades, or ADHD symptoms. We're saying that plainly, because it's true, and because this isn't a treatment.",
  "It's a self-regulation tool engineered to be the least disruptive option in the room.",
];
export const RESEARCH_CLOSER =
  "Teachers already settled this. Fidgets are fine when they're tools, not toys, which means quiet, tactile, and put away when they stop helping.";

export const PILOT_HEADING = "Bringing ClickIT to your space?";
export const PILOT_COPY =
  "ClickIT is built for schools, daycares, kindergartens, pediatric dental offices, and children's hospitals. Tell us your unit count and we'll follow up with a custom quote.";
export const PILOT_CTA = "Request a pilot kit";

export const TRAINING_HEADING = "It also works for training.";
export const TRAINING_BEATS = [
  "People also use ClickIT for dog training and marker-based training more broadly. It's a genuine second use case, not a separate product.",
  "A clicker is an event marker. The sound is short and identical every time, and unlike a spoken word, it lands at the exact instant a behaviour happens.",
  'Paired consistently with a reward, that sound becomes a conditioned reinforcer. The animal learns the click itself means "that, right there, was correct."',
];

export type TimelineEntry = { step: string; year?: string; text: string };

export const TIMELINE: TimelineEntry[] = [
  {
    step: "01",
    year: "1951",
    text: 'B.F. Skinner introduces the clicker as a conditioned reinforcer, in "How to Teach Animals" (Scientific American).',
  },
  { step: "02", text: "Marian and Keller Breland commercialize clicker training." },
  { step: "03", text: "Refined on dolphins in marine mammal parks through the 1950s and 60s." },
  { step: "04", text: "Karen Pryor popularizes clicker training beyond the marine mammal world." },
  { step: "05", text: "TAGteach adapts the same marker principle for people." },
  { step: "06", year: "Today", text: "ClickIT builds the mechanism into one pocket tool." },
];

export const BREADTH_BEATS = [
  "The breadth is what makes this interesting. Dogs and horses, obviously, but also zoos and aquariums, where accredited facilities use marker training so animals take part voluntarily in their own veterinary care: elephants presenting a foot for a pedicure, voluntary blood draws, tortoises and storks stepping onto a scale, macaws, primates, reptiles. Laboratory animal welfare programs use it too, and so do shelter and rescue rehabilitation programs.",
  "The human branch is called TAGteach, Teaching with Acoustical Guidance. It's the same marker principle applied to people, and it shows up in elite gymnastics and dance, professional golf instruction, yoga, orthopedic surgical technique, emergency nursing, physical therapy and gait retraining, speech therapy, special education and mainstream classrooms, and workplace safety training. A click can mark a body position a learner can't see themselves, toes pointed, back straight, at the exact moment it's correct, which spoken feedback always arrives too late for.",
];

export const TRAINING_HONESTY_BEATS = [
  'The training literature is mixed on whether a clicker actually outperforms other consistent markers, a verbal "yes," a whistle. We\'re not claiming it does.',
  "What's true and well documented is the consistency and the timing precision. This is the tool the field standardized on.",
];
export const TRAINING_CTA = "Training your dog? The same clicker works. Shop it";

export type AudienceGroup = { label: string; audience: string[] };

export const AUDIENCE_HEADING = "Who it's for.";
export const AUDIENCE_GROUPS: AudienceGroup[] = [
  {
    label: "Institutions and classrooms",
    audience: [
      "Schools",
      "Daycares & kindergartens",
      "Pediatric dental offices",
      "Children's hospitals",
      "OT clinics",
      "Offices",
    ],
  },
  {
    label: "Training and behavior work",
    audience: [
      "Dog trainers & owners",
      "Obedience clubs",
      "Shelters",
      "Stables",
      "Veterinary practices",
      "Coaches & instructors",
    ],
  },
];
export const AUDIENCE_SHOP_COPY = "For personal use, training, or a bulk order.";
export const AUDIENCE_PILOT_COPY = "Ordering for a school, clinic, or institution?";

export type Source = { label: string; url: string };

export const SOURCES_HEADING = "Sources & further reading";
export const SOURCES: Source[] = [
  {
    label: "Public Health Agency of Canada: chronic conditions in childhood, prevalence",
    url: "https://health-infobase.canada.ca/chronic-conditions/childhood/prevalence.html",
  },
  {
    label: 'Scientific American: "Fidget Toys Aren\'t Just Hype" (2017)',
    url: "https://www.scientificamerican.com/article/fidget-toys-arent-just-hype/",
  },
  {
    label: 'Edutopia: "Do Fidgets Help Students Focus?" (2024)',
    url: "https://www.edutopia.org/article/do-fidgets-help-students-focus/",
  },
  {
    label: "Croley, Drevon & Decker: Fidget Cube classroom study, Behavior Analysis in Practice (2022)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9388206/",
  },
  {
    label:
      "Fidget devices and disruptive behaviour in students with autism, Contemporary School Psychology (2025)",
    url: "https://link.springer.com/article/10.1007/s40688-025-00551-w",
  },
];
