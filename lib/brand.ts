/**
 * Brand & content configuration — single source of truth for every visible
 * string. Edit this file to rebrand. See ../AGENTS.md.
 */

import type { SeedName } from "@cimplify/sdk/testing/suite";

export interface BrandSocial {
  label: string;
  href: string;
  icon?: "instagram" | "x" | "tiktok" | "facebook" | "youtube" | "linkedin" | "whatsapp";
}

export interface BrandFaqEntry { q: string; a: string }
export interface BrandFaqSection { title: string; items: BrandFaqEntry[] }
export interface BrandPolicySection {
  heading: string;
  body: string | { intro: string; bullets: string[] };
}
export interface BrandSitemapSection { title: string; links: { label: string; href: string }[] }

export interface Brand {
  name: string;
  shortName: string;
  microTag: string;
  description: string;
  schemaType:
    | "Store" | "Bakery" | "Restaurant" | "BeautySalon"
    | "GroceryStore" | "LocalBusiness" | "Organization";
  currency: string;
  locale: string;
  contact: {
    address: string; streetAddress: string; city: string; countryCode: string;
    phone: string; phoneTel: string; email: string; privacyEmail: string;
    supportEmail?: string; businessEmail?: string; hours: string;
  };
  socials: BrandSocial[];
  header: { nav: { label: string; href: string }[] };
  hero: {
    badge: string; title: string; subtitle: string;
    primaryCtaLabel: string;
    secondaryCtaLabel?: string; secondaryCtaHref?: string;
    /** One line per carousel slide, typed out with the typewriter effect. */
    slideTaglines?: string[];
  };
  trustItems?: { label: string; value: string; description: string; iconKey: string }[];
  brandStrip?: { headline: string; brands: string[] };
  promo?: { badge: string; title: string; body: string; ctaLabel: string; ctaHref: string };
  tradeIn?: {
    eyebrow: string; title: string; body: string;
    primaryCtaLabel: string; primaryCtaHref: string;
    secondaryCtaLabel: string; secondaryCtaHref: string;
    steps: { step: string; title: string; body: string }[];
  };
  newsletter: {
    eyebrow: string; title: string; body: string; placeholder: string;
    submitLabel: string; successLabel: string;
  };
  about: {
    eyebrow: string; title: string; paragraphs: string[];
    sections: { heading: string; body: string }[];
  };
  faq: {
    eyebrow: string; title: string; sections: BrandFaqSection[];
    contactPrompt: string; contactEmail: string;
  };
  terms: { eyebrow: string; title: string; lastUpdated: string; sections: BrandPolicySection[] };
  privacy: { eyebrow: string; title: string; lastUpdated: string; sections: BrandPolicySection[] };
  shipping: { eyebrow: string; title: string; lastUpdated: string; sections: BrandPolicySection[] };
  returns: { eyebrow: string; title: string; lastUpdated: string; sections: BrandPolicySection[] };
  accessibility: { eyebrow: string; title: string; lastUpdated: string; sections: BrandPolicySection[] };
  account: {
    loginEyebrow: string; loginTitle: string; loginSubtitle: string;
    signupEyebrow: string; signupTitle: string; signupSubtitle: string;
    accountEyebrow: string; accountTitle: string;
  };
  contactPage: {
    eyebrow: string; title: string; body: string;
    reasons: string[];
    directLines: { label: string; value: string; href: string }[];
  };
  measurements: {
    label: string; optionalTag: string; hint: string; placeholder: string;
    sizeGuidePrompt: string; sizeGuideLabel: string;
  };
  trackOrder: { eyebrow: string; title: string; body: string };
  footer: {
    blurb: string; sitemap: BrandSitemapSection[];
    poweredBy?: { label: string; href: string };
  };
  llms: { summary: string };
  mock: { seed: SeedName; businessId: string };
}

export const brand: Brand = {
  name: "Vian’s Clothing",
  shortName: "Vian’s",
  microTag: "KUMASI",
  description:
    "Contemporary everyday and corporate wear for women from Kumasi, Ghana. Simple, elegant, confident pieces — office looks, tailored suits, sets, tops, and dresses.",
  schemaType: "Store",

  currency: "GHS",
  locale: "en_GH",

  contact: {
    address: "Kumasi, Ghana",
    streetAddress: "Kumasi",
    city: "Kumasi",
    countryCode: "GH",
    phone: "+233 54 956 6442",
    phoneTel: "+233549566442",
    email: "viviangyangma@gmail.com",
    privacyEmail: "viviangyangma@gmail.com",
    supportEmail: "viviangyangma@gmail.com",
    hours: "Mon–Sat · 10am–7pm",
  },

  socials: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61573408475632",
      icon: "facebook",
    },
    { label: "WhatsApp", href: "https://wa.me/233549566442", icon: "whatsapp" },
  ],

  header: {
    nav: [
      { label: "New", href: "/categories/new-arrivals" },
      { label: "Office", href: "/categories/office" },
      { label: "Suits", href: "/categories/suits" },
      { label: "Dresses", href: "/categories/dresses" },
      { label: "Shop", href: "/shop" },
    ],
  },

  hero: {
    badge: "Vian’s Clothing · Kumasi",
    title: "Vian’s\nClothing",
    subtitle:
      "Contemporary everyday and corporate wear for women — simple, elegant, confident. Polished office pieces, tailored suits, sets, tops, and dresses.",
    primaryCtaLabel: "Shop new arrivals",
    secondaryCtaLabel: "Explore categories",
    secondaryCtaHref: "/shop",
    slideTaglines: [
      "Simple. Elegant. Confident.",
      "Corporate wear, cut for her.",
      "Every day, elegantly dressed.",
    ],
  },

  trustItems: [
    {
      label: "Shipping",
      value: "Ghana delivery",
      description: "Kumasi pickup and nationwide delivery.",
      iconKey: "delivery",
    },
    {
      label: "Returns",
      value: "Fit support",
      description: "Message us before checkout for sizing help.",
      iconKey: "warranty",
    },
    {
      label: "Sizing",
      value: "Tailored ease",
      description: "Clean silhouettes with room to move.",
      iconKey: "verified",
    },
    {
      label: "Made",
      value: "In Ghana",
      description: "Curated and styled from Kumasi.",
      iconKey: "support",
    },
  ],

  brandStrip: {
    headline: "Wardrobe codes",
    brands: ["OFFICE", "SUITS", "SETS", "TOPS", "DRESSES", "SIMPLE", "ELEGANT", "CONFIDENT"],
  },

  promo: {
    badge: "New edit",
    title: "Simple. Elegant. Confident.",
    body: "Tailored lines, effortless styling, and occasion-ready silhouettes for a wardrobe that works from the office to the evening.",
    ctaLabel: "Shop the edit",
    ctaHref: "/shop",
  },

  tradeIn: {
    eyebrow: "Private styling",
    title: "A wardrobe that works,\nmade personal.",
    body: "Book a Kumasi fitting for workwear, dinners, events, and everyday pieces that sit cleanly in your life.",
    primaryCtaLabel: "Book styling",
    primaryCtaHref: "/contact",
    secondaryCtaLabel: "Size guide",
    secondaryCtaHref: "/size-guide",
    steps: [
      { step: "01", title: "Choose your edit", body: "Office, suits, sets, tops, or dresses." },
      { step: "02", title: "Confirm the fit", body: "Use the size guide or message us for styling support." },
      { step: "03", title: "Wear it well", body: "Collect in Kumasi or ship across Ghana." },
    ],
  },

  newsletter: {
    eyebrow: "The list",
    title: "First access to the next edit.",
    body: "Receive new arrivals, styling notes, and early access to limited wardrobe releases from Vian’s Clothing.",
    placeholder: "you@email.com",
    submitLabel: "Join the list",
    successLabel: "On the list",
  },

  about: {
    eyebrow: "About Vian’s Clothing",
    title: "Everyday,\nelevated.",
    paragraphs: [
      "Vian’s Clothing is a womenswear destination based in Kumasi, Ghana. We design around the moments where polish matters: work, dinners, ceremonies, weekends, and the quiet transitions between them.",
      "The wardrobe is intentionally focused: contemporary everyday and corporate wear — office, suits, sets, tops, and dresses. Each edit favours clean lines and silhouettes that feel simple, elegant, and confident.",
      "Visit us in Kumasi for styling support, or shop online for delivery across Ghana.",
    ],
    sections: [
      {
        heading: "The wardrobe",
        body: "A disciplined edit keeps every piece easy to style. Simplicity does the work; silhouette, texture, and proportion carry the elegance.",
      },
      {
        heading: "Sizing",
        body: "Our pieces are cut for a polished, feminine fit. Use the size guide, then message us if you want help choosing between sizes.",
      },
      {
        heading: "Visit",
        body: "Kumasi · Mon–Sat, 10am–7pm. Styling and fittings are available by appointment.",
      },
    ],
  },

  faq: {
    eyebrow: "Q&A",
    title: "Things people ask.",
    sections: [
      {
        title: "Sizing & fit",
        items: [
          {
            q: "How do I find my size?",
            a: "Every product page includes sizing guidance. Our pieces are designed for a refined fit; message us before checkout if you are between sizes.",
          },
          {
            q: "Do you offer larger sizes?",
            a: "Most pieces run XS–XL depending on the style. Available sizes are shown before checkout.",
          },
          {
            q: "What if it doesn't fit?",
            a: "Contact us quickly after delivery. If the item is unworn with tags attached, we will help with an exchange where stock is available.",
          },
        ],
      },
      {
        title: "Shipping & delivery",
        items: [
          {
            q: "How fast is shipping?",
            a: "Kumasi pickup is available. Delivery timelines across Ghana depend on the destination and are confirmed at checkout.",
          },
          {
            q: "Do you ship outside Kumasi?",
            a: "Yes. We ship across Ghana. For international requests, contact us before placing an order.",
          },
          {
            q: "Can I pick up in Kumasi?",
            a: "Yes. Choose pickup at checkout or contact viviangyangma@gmail.com for styling and collection support.",
          },
        ],
      },
      {
        title: "New edits & restocks",
        items: [
          {
            q: "Will you restock my size?",
            a: "Selected pieces return, but many edits are limited. If your size is gone, message us and we will recommend the closest alternative.",
          },
          {
            q: "How do I find out about the next edit?",
            a: "Join the Vian’s Clothing list for early access to new office, suits, sets, tops, and dresses.",
          },
          {
            q: "Can I request styling help?",
            a: "Yes. Send us your event, measurements, and preferred fit. We will help you choose the right piece.",
          },
        ],
      },
      {
        title: "Returns",
        items: [
          {
            q: "What's your return policy?",
            a: "Items must be unworn, with original tags attached. Final-sale pieces are not returnable.",
          },
          {
            q: "How do I start a return?",
            a: "Email viviangyangma@gmail.com with your order number and we will confirm the next step.",
          },
        ],
      },
    ],
    contactPrompt: "Anything else? Email",
    contactEmail: "viviangyangma@gmail.com",
  },

  terms: {
    eyebrow: "Terms of service",
    title: "Terms of Service",
    lastUpdated: "5 July 2026",
    sections: [
      {
        heading: "1. Who we are",
        body: "Vian’s Clothing (\"we\", \"us\") is a womenswear store operating from Kumasi, Ghana. By placing an order on this site, you (\"you\", \"customer\") agree to these terms.",
      },
      {
        heading: "2. Product availability",
        body: "Products are available while stock lasts. Some edits are limited and may not return in every size.",
      },
      {
        heading: "3. Pricing and payment",
        body: "Prices are displayed in your local currency where supported (auto-detected at checkout). Payment is taken at the time of order via card or Mobile Money.",
      },
      {
        heading: "4. Shipping",
        body: "Kumasi pickup and Ghana delivery options are shown at checkout. International requests should be confirmed with us before ordering.",
      },
      {
        heading: "5. Returns",
        body: "Eligible items must be unworn with original tags attached. Final-sale and bespoke pieces are not returnable.",
      },
      {
        heading: "6. Intellectual property",
        body: "All product styling, campaign visuals, and brand materials are original works of Vian’s Clothing. Reproduction or commercial use without written permission is prohibited.",
      },
      {
        heading: "7. Liability",
        body: "Our maximum liability for any order is the value of that order. We're not liable for indirect or consequential losses.",
      },
      {
        heading: "8. Governing law",
        body: "These terms are governed by the laws of Ghana.",
      },
      {
        heading: "9. Contact",
        body: "Questions? Email viviangyangma@gmail.com.",
      },
    ],
  },

  privacy: {
    eyebrow: "Privacy",
    title: "Privacy Policy",
    lastUpdated: "5 July 2026",
    sections: [
      {
        heading: "What we collect",
        body: "Order details (name, address, phone, email), garment measurements if you fill our size finder, and payment data via our processors (Paystack, Stripe). We do not store payment cards on our servers.",
      },
      {
        heading: "How we use it",
        body: {
          intro: "We use your data to:",
          bullets: [
            "Fulfil and ship your order.",
            "Send order updates by SMS and email.",
            "Send new-edit announcements (only if you opted in).",
            "Improve sizing and styling recommendations across the catalogue.",
          ],
        },
      },
      {
        heading: "Who we share it with",
        body: "Delivery partners, payment processors, and our email/SMS providers. We do not sell or rent personal data.",
      },
      {
        heading: "Cookies",
        body: "Strictly-necessary cookies for cart and session, plus optional analytics (toggleable in our cookie banner).",
      },
      {
        heading: "Your rights",
        body: "Under the Ghana Data Protection Act, 2012 (Act 843), you have the right to access, correct, or delete your data. Email viviangyangma@gmail.com.",
      },
      {
        heading: "Retention",
        body: "Order records: 7 years (tax law). Marketing list: until you unsubscribe.",
      },
    ],
  },

  shipping: {
    eyebrow: "Shipping",
    title: "Shipping",
    lastUpdated: "5 July 2026",
    sections: [
      { heading: "Kumasi pickup", body: "Pickup is available in Kumasi during opening hours after your order is confirmed." },
      { heading: "Ghana delivery", body: "Delivery options and timelines are confirmed at checkout based on your location." },
      { heading: "International requests", body: "For delivery outside Ghana, contact viviangyangma@gmail.com before ordering." },
      { heading: "Tracking", body: "Tracking or dispatch updates are sent by email or SMS when available." },
    ],
  },

  returns: {
    eyebrow: "Returns",
    title: "Returns & Exchanges",
    lastUpdated: "5 July 2026",
    sections: [
      { heading: "Eligibility", body: "Items must be unworn, unaltered, and returned with original tags attached." },
      { heading: "Exchanges", body: "If another size is available, we will help arrange an exchange after review." },
      { heading: "Final sale", body: "Custom pieces and anything marked final-sale on the product page are non-returnable." },
      { heading: "How to start", body: "Email viviangyangma@gmail.com with your order number and reason for return." },
    ],
  },

  accessibility: {
    eyebrow: "Accessibility",
    title: "Accessibility Statement",
    lastUpdated: "5 July 2026",
    sections: [
      { heading: "Our commitment", body: "We aim for WCAG 2.1 AA on this site, tested on each release." },
      { heading: "What we've done", body: { intro: "Specifically, we've:", bullets: [
        "Maintained a minimum 4.5:1 contrast on body text.",
        "Ensured every interactive element is keyboard-reachable.",
        "Provided alt text on every image, including lookbook editorials.",
        "Respected `prefers-reduced-motion` for the homepage editorial transitions.",
      ] } },
      { heading: "Reporting issues", body: "Email viviangyangma@gmail.com. We respond within 5 business days." },
    ],
  },

  account: {
    loginEyebrow: "Welcome back",
    loginTitle: "Sign in to Vian’s Clothing",
    loginSubtitle: "Track orders, manage saved details, and view past purchases.",
    signupEyebrow: "Welcome",
    signupTitle: "Create your account",
    signupSubtitle: "Early access to new edits, faster checkout, and your size remembered.",
    accountEyebrow: "Your account",
    accountTitle: "Welcome back",
  },

  contactPage: {
    eyebrow: "Contact",
    title: "Talk to Vian’s Clothing.",
    body: "Order question, sizing help, styling request, or pickup support — message us and we'll reply within a business day.",
    reasons: ["General question", "An order issue", "Sizing help", "Styling help", "Returns / exchanges", "Wholesale"],
    directLines: [
      { label: "Email", value: "viviangyangma@gmail.com", href: "mailto:viviangyangma@gmail.com" },
      { label: "Phone", value: "+233 54 956 6442", href: "tel:+233549566442" },
      { label: "WhatsApp", value: "+233 54 956 6442", href: "https://wa.me/233549566442" },
    ],
  },

  trackOrder: {
    eyebrow: "Track an order",
    title: "Where's my order?",
    body: "Enter your order number and the email used at checkout. We'll show the latest order status.",
  },

  measurements: {
    label: "Custom measurements",
    optionalTag: "Optional",
    hint: "Share your bust, waist, hip, and preferred length — we'll tailor the piece to you. Your notes are attached to this item on your order.",
    placeholder: "e.g. Bust 36 in · Waist 29 in · Hips 40 in · Length 42 in",
    sizeGuidePrompt: "Not sure how to measure?",
    sizeGuideLabel: "See the size guide",
  },

  footer: {
    blurb:
      "Contemporary everyday and corporate wear for women from Kumasi, Ghana. Simple, elegant, confident — office, suits, sets, tops, and dresses.",
    sitemap: [
      {
        title: "Shop",
        links: [
          { label: "All products", href: "/shop" },
          { label: "Office", href: "/categories/office" },
          { label: "Suits", href: "/categories/suits" },
          { label: "Sets", href: "/categories/sets" },
          { label: "Tops", href: "/categories/tops" },
          { label: "Dresses", href: "/categories/dresses" },
        ],
      },
      {
        title: "Brand",
        links: [
          { label: "About", href: "/about" },
          { label: "Lookbook", href: "/lookbook" },
          { label: "Styling", href: "/contact" },
          { label: "Press", href: "mailto:viviangyangma@gmail.com" },
        ],
      },
      {
        title: "Help",
        links: [
          { label: "Contact", href: "/contact" },
          { label: "Track an order", href: "/track-order" },
          { label: "Size guide", href: "/size-guide" },
          { label: "Shipping", href: "/shipping" },
          { label: "Returns", href: "/returns" },
          { label: "FAQ", href: "/faq" },
        ],
      },
      {
        title: "Account",
        links: [
          { label: "Sign in", href: "/login" },
          { label: "Create account", href: "/signup" },
          { label: "Your orders", href: "/account/orders" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Terms of Service", href: "/terms" },
          { label: "Privacy Policy", href: "/privacy" },
          { label: "Accessibility", href: "/accessibility" },
          { label: "Sitemap", href: "/sitemap-page" },
        ],
      },
    ],
    poweredBy: { label: "Cimplify", href: "https://app.cimplify.io" },
  },

  llms: {
    summary:
      "Vian’s Clothing — contemporary everyday and corporate wear for women in Kumasi, Ghana. Simple, elegant, confident. Shop office pieces, tailored suits, sets, tops, and dresses with Ghana delivery and Kumasi pickup.",
  },

  mock: {
    seed: "fashion",
    businessId: "bus_studio_frx",
  },
};
