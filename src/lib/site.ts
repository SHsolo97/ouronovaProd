export const site = {
  url: "https://ouronova.in",
  name: "Ouronova",
  product: "Ouronova ON-MINI-1A Kitchen Waste Processor",
  /** Every buy button on the site points here. */
  amazonUrl: "https://www.amazon.in/dp/B0GTHS3B7N",
  phone: "+91 62389 04600",
  phoneHref: "tel:+916238904600",
  email: "ourosupport@solwearth.com",
  company: "Solwearth Ecotech Private Limited",
  address:
    "Sy No. 123-A, Heelalige Road, Chandapura PO, Bangalore, Karnataka, India - 560 099",
  /** Optional. Set NEXT_PUBLIC_META_PIXEL_ID to turn on Meta Pixel tracking. */
  metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID,
};

export const steps = [
  {
    image: "/images/toss.png",
    alt: "Banana peel being dropped into the Ouronova bucket",
    title: "Toss in your scraps",
    text: "Fill the 3.8 L bucket with your kitchen waste.",
  },
  {
    image: "/images/press.png",
    alt: "Finger pressing the start button on the control panel",
    title: "Press to process",
    text: "Choose Auto or Quick. The machine dries, grinds and cools.",
  },
  {
    image: "/images/feed.png",
    alt: "Dark, dry residue being added to a potted plant",
    title: "Feed your plants",
    text: "Just 10% is left, ready to use as an organic soil supplement.",
  },
];

export const features = [
  { title: "90% less waste", text: "High heat and precision grinding shrink a full bucket to a handful." },
  { title: "Advanced odour filtration", text: "A replaceable triple-carbon filter system keeps smells out of your kitchen." },
  { title: "Whisper-quiet, ≤ 56 dB", text: "Run it while you cook, work or sleep." },
  { title: "Senses moisture itself", text: "Auto-detects how wet the waste is and picks the optimal cycle." },
  { title: "Kills 99.9% of pathogens", text: "High-temperature cycles sterilise what goes in." },
  { title: "Cleans itself", text: "Hold one button for 3 seconds to start the self-cleaning cycle." },
];

export const specs = [
  ["Model", "ON-MINI-1A"],
  ["Bucket capacity", "3.8 L"],
  ["Size (L × W × H)", "34.0 × 26.6 × 33.5 cm"],
  ["Noise", "≤ 56 dB"],
  ["Modes", "Auto, Quick, self-clean"],
  ["Filter", "Replaceable triple-carbon"],
] as const;

export const gallery = [
  { src: "/images/ouro-nova-waste-converter-1.jpg", alt: "Ouronova ON-MINI-1A in white, seen from the front corner" },
  { src: "/images/ouro-nova-waste-converter-4.jpg", alt: "Ouronova on a countertop: 34.0 cm long, 26.6 cm wide, 33.5 cm high" },
  { src: "/images/ouro-nova-waste-converter-3.jpg", alt: "Control panel with self-cleaning cycle and easy-touch controls" },
  // The source file has a clipped line of text along its top edge; object-bottom hides it.
  { src: "/images/ouro-nova-waste-converter-2.jpg", alt: "Top view showing the sleek lid and intuitive controls", crop: true },
];

export const faqs = [
  {
    q: "Will it smell?",
    a: "It is designed not to. Air passes through a triple-carbon filtration system, and the filters are replaceable.",
  },
  {
    q: "How loud is it?",
    a: "It runs at 56 dB or less, about the level of a normal conversation.",
  },
  {
    q: "Will it fit on my countertop?",
    a: "It measures 34.0 cm long, 26.6 cm wide and 33.5 cm high, so it sits on a standard kitchen counter.",
  },
  {
    q: "What do I do with what comes out?",
    a: "About 10% of the original mass is left. Use it as a soil supplement for your garden or potted plants.",
  },
  {
    q: "How do I clean it?",
    a: "Press and hold the Functions button for 3 seconds to start the self-cleaning cycle.",
  },
  {
    q: "Where can I buy it?",
    a: "On Amazon. Price, delivery dates, payment options and returns are all shown on the Amazon listing.",
  },
];
