export const site = {
  name: "Accord Expo",
  tagline: "We link the world with you.",
  description: "A trade-promotion and exhibition support organisation connecting businesses, organisers and international market opportunities.",
  regions: ["Asia", "Africa", "Europe", "North America", "South America"],
  contact: {
    address: "34, Top Floor, Masihgarh, Sukhdev Vihar, New Delhi 110025, India",
    phone: "+91 88608 44476",
    email: "marketing@accordexpo.com",
  },
} as const;

export const mainNav = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Exhibitions", href: "/exhibitions" },
  { label: "Global network", href: "/global-network" },
  { label: "Contact", href: "/contact" },
] as const;

export const faqs = [
  { q: "What does Accord Expo do?", a: "Accord Expo supports businesses and exhibition organisers with international trade-promotion, participation planning and practical exhibition services. The precise service scope is confirmed for each enquiry, market and event." },
  { q: "Can Accord Expo help us choose an international trade fair?", a: "Yes. The starting point is your industry, target market, business objective, budget and timing. Accord Expo can help assess fit and identify the next due-diligence steps; participation or commercial outcomes are never guaranteed." },
  { q: "Do you organise visas or guarantee visa approval?", a: "Travel and visa assistance may include process guidance and document coordination where available. Decisions remain solely with the relevant embassy or authority, so approval cannot be guaranteed." },
  { q: "How do organisers partner with Accord Expo?", a: "Organisers can send an enquiry describing the event, target industries, markets, dates and the support required. Accord Expo will review representation, promotion or operational requirements before confirming any role." },
  { q: "How can Accord Expo help us find the right exhibition?", a: "Share your industry, priority market, target audience, timing and participation goals. Accord Expo can compare relevant opportunities and help you build a practical route from event selection to delivery." },
] as const;
