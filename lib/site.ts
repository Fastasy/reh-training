/**
 * Single source of truth for brand and contact details.
 *
 * Used by metadata (app/layout.tsx), structured data (lib/schema.ts) and any page or
 * component that needs the trading name, URLs or branch contact details. Update here
 * and every consumer follows, so the site cannot drift out of sync with what Google
 * reads in the schema.
 *
 * NOTE on the email: the trading name and domain are now rstlcentre.co.za. The
 * mailbox lives at info@rstlcentre.co.za via Migadu.
 */
export const SITE = {
  name: "RSTL Centre",
  tagline: "Accredited Health & Safety Training",
  url: "https://www.rstlcentre.co.za",
  email: "info@rstlcentre.co.za",
  /** Main switchboard, displayed and in E.164. */
  phoneDisplay: "078 045 2852",
  phone: "+277****2852",
  /** WhatsApp uses same number. */
  whatsapp: "27780452852",
  whatsappDisplay: "078 045 2852",
  social: {
    facebook: "https://www.facebook.com/rehtraining",
    tiktok: "https://www.tiktok.com/@rehsafetytraining",
  },
  /** Service area: national delivery, three training centres. */
  areaServed: ["South Africa", "Midrand", "Johannesburg", "Durban", "Mthatha", "Nelspruit", "Mpumalanga"],
  /** Prices on the site start here; helps Google render the price range. */
  priceRange: "R600 - R7,900",
  branches: [
    {
      id: "midrand",
      name: "RSTL Centre Midrand",
      street: "14 Douglas Road, Glen Austin",
      city: "Midrand",
      region: "Gauteng",
      postalCode: "1685",
      country: "ZA",
      phone: "+277****2852",
    },
    {
      id: "durban",
      name: "RSTL Centre Durban",
      street: "62 Lilian Ngoyi Street, Windermere",
      city: "Durban",
      region: "KwaZulu-Natal",
      country: "ZA",
      phone: "+277****2852",
    },
    {
      id: "mthatha",
      name: "RSTL Centre Mthatha",
      street: "CNR Leeds & York Road, 1st Floor Old Mutual",
      city: "Mthatha",
      region: "Eastern Cape",
      country: "ZA",
      phone: "+277****2852",
    },
    {
      id: "nelspruit",
      name: "RSTL Centre Nelspruit",
      street: "18 Tabak and Bester Street",
      city: "Nelspruit",
      region: "Mpumalanga",
      country: "ZA",
      phone: "+277****2852",
    },
  ],
} as const;

export type BranchId = (typeof SITE.branches)[number]["id"];