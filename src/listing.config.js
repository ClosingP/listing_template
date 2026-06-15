import {
  BedDouble,
  Bath,
  Maximize,
  Trees,
  Car,
  CalendarDays,
  Waves,
  Dumbbell,
  Shield,
  Sparkles,
} from "lucide-react";

/**
 * SINGLE-LISTING TEMPLATE CONFIG
 * ------------------------------------------------------------------
 * Edit this file to rebrand the entire site for a new listing.
 * No component code needs to be touched.
 */

export const listing = {
  // ── Branding ──
  name: "LISTING NAME",
  nameAccent: "01",
  tagline: "A Distinctive Private Residence",
  location: "Neighborhood · Region",
  price: "$0,000,000",

  // ── SEO ──
  seo: {
    title: "LISTING NAME — Neighborhood · $0,000,000",
    description:
      "A distinctive private residence. 0 bed · 0 bath · 000 m². By appointment only.",
  },

  // ── Hero ──
  heroUrl:
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80",
  heroAlt: "Listing exterior view",

  // ── Specs ──
  specs: [
    { icon: BedDouble, label: "Bedrooms", value: "0" },
    { icon: Bath, label: "Bathrooms", value: "0" },
    { icon: Maximize, label: "Interior", value: "000 m²" },
    { icon: Trees, label: "Land", value: "000 m²" },
    { icon: Car, label: "Garages", value: "0" },
    { icon: CalendarDays, label: "Built", value: "2026" },
  ],

  // ── Story ──
  story: {
    eyebrow: "The Property",
    headline: "A distinctive residence",
    headlineAccent: "where interior and landscape become one.",
    paragraphs: [
      "Presenting a unique residence defined by its thoughtful, open-concept design — interior spaces flow seamlessly to the outdoors.",
      "The main living area transitions to an expansive terrace, offering commanding views and an ideal setting for quiet relaxation or hosting guests.",
      "Located within an exclusive enclave, the home offers both privacy and convenient access to the surrounding culture and amenities.",
      "A private viewing is recommended to experience this exceptional property firsthand.",
    ],
  },

  features: [
    { icon: Waves, label: "Swimming Pool" },
    { icon: Dumbbell, label: "Gym" },
    { icon: Shield, label: "24/7 Security" },
    { icon: Sparkles, label: "Laundry" },
  ],

  appliances: ["Refrigerator", "Microwave", "Washer", "Dryer"],

  // ── Gallery ──
  gallery: [
    { src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80", alt: "Exterior view" },
    { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80", alt: "Terrace" },
    { src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80", alt: "Living area" },
    { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80", alt: "Kitchen" },
    { src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80", alt: "Bedroom" },
    { src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80", alt: "Bathroom" },
    { src: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80", alt: "Detail" },
    { src: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1600&q=80", alt: "Outdoor living" },
    { src: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1600&q=80", alt: "Architectural detail" },
    { src: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80", alt: "Interior" },
  ],

  // ── Location ──
  location_section: {
    eyebrow: "The Neighborhood",
    headline: "Neighborhood Name.",
    description:
      "A short paragraph describing the neighborhood, what surrounds the property, and why it stands out.",
    nearby: [
      { label: "Village center", detail: "5 min drive" },
      { label: "Waterfront", detail: "4 min drive" },
      { label: "Town center", detail: "15 min drive" },
      { label: "Int'l Airport", detail: "55 min drive" },
    ],
    // OpenStreetMap bbox: left,bottom,right,top (lon,lat,lon,lat)
    mapBbox: "-103.35,20.24,-103.18,20.34",
  },

  // ── Contact ──
  contact: {
    eyebrow: "Contact",
    headline: "Enquire about",
    blurb:
      "A private viewing is recommended to fully appreciate the residence. Submit your details and a representative will respond within 24 hours.",
    agencyName: "Your Agency",
    agencyDetail: "By appointment only · Neighborhood, Region",
  },

  footer: {
    representedBy: "Represented by Your Agency · By Appointment Only",
  },
};