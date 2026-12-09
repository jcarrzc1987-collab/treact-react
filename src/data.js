// All page content lives here, so components stay focused on layout and behavior.

export const navLinks = [
  { label: "About", href: "#features" },
  { label: "Blog", href: "#quality" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact Us", href: "#footer" },
];

export const customers = ["NORTHWIND", "Brightline", "ATLAS CO."];

export const features = [
  {
    icon: "shield",
    title: "Secure",
    text: "Built on modern React with dependencies kept up to date, so your site starts on a solid, secure foundation.",
  },
  {
    icon: "headset",
    title: "24/7 Support",
    text: "Stuck on setup? Our support team answers questions any time, day or night, usually within a few hours.",
  },
  {
    icon: "sliders",
    title: "Customizable",
    text: "Change colors, fonts and layouts from one theme file, and every page updates to match.",
  },
];

export const steps = [
  { title: "Register", text: "Create an account with us using Google or Facebook." },
  { title: "Download", text: "Browse and download the template that you like from the marketplace." },
  { title: "Run", text: "Follow the instructions to set up and customize the template to your needs." },
];

export const values = [
  {
    icon: "dollar",
    color: "green",
    title: "Affordable",
    text: "We promise to offer you the best rate we can, at par with the industry standard.",
  },
  {
    icon: "briefcase",
    color: "red",
    title: "Professionalism",
    text: "We assure you that our templates are designed and created by professional designers.",
  },
];

// Yearly billing takes this much off the monthly price.
export const YEARLY_DISCOUNT = 0.2;

export const plans = [
  {
    name: "Personal",
    audience: "For Individuals",
    monthly: 17.99,
    accent: "teal",
    perks: ["30 Templates", "7 Landing Pages", "12 Internal Pages", "Basic Assistance"],
  },
  {
    name: "Business",
    audience: "For Small Businesses",
    monthly: 37.99,
    accent: "featured",
    perks: ["60 Templates", "15 Landing Pages", "22 Internal Pages", "Priority Assistance"],
  },
  {
    name: "Enterprise",
    audience: "For Large Companies",
    monthly: 57.99,
    accent: "red",
    perks: ["90 Templates", "27 Landing Pages", "37 Internal Pages", "Personal Assistance"],
  },
];
