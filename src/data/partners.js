import { encodeImageSrc, homePlacement } from "./imageCatalog";

/**
 * Confirmed Business Network Companies for SS BROS CO
 * Listed neutrally as provided by the client.
 * Logo/brand artwork is attached only when a client image identifies that company.
 */
export const partners = [
  {
    id: "a-one",
    name: "A-One Pvt. Ltd.",
    country: "India",
    countryCode: "IN",
    region: "South Asia",
    category: "Food Processing & Packaged Goods",
    logo: encodeImageSrc("/images/client/WhatsApp Image 2026-09-23 at 10.08.58 AM.jpeg")
  },
  {
    id: "siddhi-foods",
    name: "Siddhi Food Products",
    country: "Nepal",
    countryCode: "NP",
    region: "South Asia",
    category: "Food & Consumer Goods",
    logo: encodeImageSrc("/images/client/WhatsApp Image 2026-09-23 at 10.09.00 AM (2).jpeg")
  },
  {
    id: "ibm-limited",
    name: "IBM Limited",
    country: "India",
    countryCode: "IN",
    region: "South Asia",
    category: "Industrial & Manufacturing",
    logo: encodeImageSrc("/images/client/WhatsApp Image 2026-09-23 at 10.09.10 AM.jpeg")
  },
  {
    id: "hawaii-group",
    name: "Hawaii Group SARL",
    country: "Cameroon",
    countryCode: "CM",
    region: "Central Africa",
    category: "Commercial Distribution",
    logo: encodeImageSrc(homePlacement.partners["hawaii-group"])
  },
  {
    id: "aanzi-industries",
    name: "AANZI Industries, SU, LDA",
    country: "Mozambique",
    countryCode: "MZ",
    region: "Southern Africa",
    category: "Diversified Industrial Products",
    logo: encodeImageSrc("/images/partners/aanzi-industries.jpg")
  },
  {
    id: "mohib-khan-sahak",
    name: "Mohib Khan Sahak Food Production Company",
    country: "Afghanistan",
    countryCode: "AF",
    region: "South Asia",
    category: "Food Processing & Packaged Goods",
    logo: encodeImageSrc("/images/partners/mohib-khan-sahak.jpg")
  }
];
