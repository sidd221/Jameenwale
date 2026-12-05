import fs from 'node:fs';
import path from 'node:path';

const BASE_URL = 'https://jameenwale.vercel.app';

const routes = [
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy | JameenWale Real Estate Patna',
    description:
      'Privacy Policy of JameenWale. Explains data protection practices, Google Ads compliance, DPDP Act 2023 compliance, and communication consent for real estate inquiries in Bihar.',
    ogImage: `${BASE_URL}/og-image.jpg`,
    ogType: 'website',
    h1: 'Privacy Policy & Advertising Disclosure',
    eyebrow: 'Legal & Privacy Compliance',
    summary:
      'At JameenWale (jameenwale.vercel.app), we respect your privacy and safeguard your personal data in accordance with the Digital Personal Data Protection (DPDP) Act, 2023 and Google Ads User Safety Policies.',
    sections: [
      {
        heading: '1. Scope & Information We Collect',
        body: 'We collect only direct contact details (name, 10-digit mobile number, email) and property preferences voluntarily submitted via inquiry forms or WhatsApp for plots in Patna, Danapur, Bihta, and Rajgir.',
      },
      {
        heading: '2. How We Use Your Information & Data Sharing',
        body: 'We use your contact details solely to share property layouts, arrange site visits, and provide bank loan documentation guidance. We never sell or rent your personal data to third parties.',
      },
      {
        heading: '3. Google Ads, Analytics & TRAI DND Consent',
        body: 'We use Google Analytics 4 and Google Tag Manager to measure site performance. Users may opt out via Google Ad Settings or the GA Opt-Out Add-on. Form submissions authorize JameenWale advisors to reach you via Call, SMS, WhatsApp (+91 7979098902), or Email.',
      },
      {
        heading: '4. Grievance Redressal Officer',
        body: 'Grievance Officer: Anish Patel | Office: 5th Floor, Leads Tower, Rupaspur, Digha Danapur Nahar Road, Patna 801503 | Helpline: +91 6287220163 | Email: Anish248patel@gmail.com.',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: `${BASE_URL}/privacy-policy` },
          ],
        },
        {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/privacy-policy#webpage`,
          url: `${BASE_URL}/privacy-policy`,
          name: 'Privacy Policy | JameenWale Real Estate Patna',
          description:
            'Privacy Policy of JameenWale covering DPDP Act 2023 compliance, Google Ads disclosures, and inquiry data handling.',
        },
      ],
    },
  },
  {
    slug: 'terms',
    title: 'Terms of Service | JameenWale Real Estate Patna',
    description:
      'Terms and Conditions of JameenWale. Outlines website usage guidelines, property inquiry terms, site visit booking policies, and advertising compliance in Patna, Bihar.',
    ogImage: `${BASE_URL}/og-image.jpg`,
    ogType: 'website',
    h1: 'Terms of Service & User Agreement',
    eyebrow: 'Website Terms & Conditions',
    summary:
      'By accessing or submitting inquiry forms on jameenwale.vercel.app, you agree to these Terms of Service, our Privacy Policy, and Real Estate Disclaimer.',
    sections: [
      {
        heading: '1. Free Consultation & Inquiry Scope',
        body: 'JameenWale operates as an independent real estate advisory service in Patna, Bihar. Submitting inquiries, downloading brochures, or booking physical site visits carries zero upfront obligation.',
      },
      {
        heading: '2. Plot Availability & Legal Allotment',
        body: 'Plot availability, base pricing, and dimensions are subject to prior sale and final Amin boundary demarcation. Formal allotment occurs solely upon execution of a registered Agreement for Sale or Sale Deed.',
      },
      {
        heading: '3. Governing Law & Jurisdiction',
        body: 'These Terms of Service are governed by Indian law under the jurisdiction of competent courts in Patna, Bihar. Office: 5th Floor, Leads Tower, Rupaspur, Digha Danapur Nahar Road, Patna 801503.',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Terms of Service', item: `${BASE_URL}/terms` },
          ],
        },
        {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/terms#webpage`,
          url: `${BASE_URL}/terms`,
          name: 'Terms of Service | JameenWale Real Estate Patna',
          description: 'Terms and Conditions governing use of the JameenWale real estate website.',
        },
      ],
    },
  },
  {
    slug: 'disclaimer',
    title: 'Real Estate & RERA Disclaimer | JameenWale Patna',
    description:
      'Statutory real estate and RERA disclaimer for JameenWale. Outlines information accuracy, legal title advisory, Google advertising compliance, and buyer due diligence in Bihar.',
    ogImage: `${BASE_URL}/og-image.jpg`,
    ogType: 'website',
    h1: 'Real Estate & Statutory Advertising Disclaimer',
    eyebrow: 'Statutory Consumer Notice',
    summary:
      'Content, starting price figures, dimensions, and images on jameenwale.vercel.app are provided for informational guidance and do not constitute a legally binding offer or guaranteed financial return.',
    sections: [
      {
        heading: '1. Advisory Role & RERA Portal Reference',
        body: 'JameenWale connects prospective buyers with plotted developments in Patna, Danapur, Bihta, and Rajgir. Buyers are advised to independently review project credentials and approvals on the official Bihar RERA portal (rera.bihar.gov.in).',
      },
      {
        heading: '2. Pricing, Statutory Charges & Bank Loans',
        body: 'Starting prices exclude Bihar state stamp duty, registration fees, and mutation charges. Bank loan sanctions remain solely at the discretion of lending banks based on applicant eligibility.',
      },
      {
        heading: '3. Independent Legal Due Diligence',
        body: 'Before making payments, buyers should inspect plots physically, review Kewala, Khatiyan, and online Jamabandi records on the Bihar Bhumi portal, and consult a qualified legal advocate.',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Disclaimer', item: `${BASE_URL}/disclaimer` },
          ],
        },
        {
          '@type': 'WebPage',
          '@id': `${BASE_URL}/disclaimer#webpage`,
          url: `${BASE_URL}/disclaimer`,
          name: 'Real Estate & RERA Disclaimer | JameenWale Patna',
          description: 'Statutory real estate disclaimer and buyer due diligence advisory for JameenWale.',
        },
      ],
    },
  },
  {
    slug: 'plots-for-sale-in-danapur',
    title: 'Plots for Sale in Danapur | Land for Sale in Danapur Patna | JameenWale',
    description:
      'Buy verified residential plots & land for sale in Danapur Patna (Shivala More). 7 mins from Saguna More, boundary walls, 30-40ft roads from ₹21L. Free site visit!',
    ogImage: `${BASE_URL}/embassy.webp`,
    ogType: 'website',
    h1: 'Plots for Sale in Danapur — Residential Plots & Land, Patna',
    eyebrow: '7 Mins from Saguna More & Danapur Station',
    summary:
      'Explore residential plots for sale in Danapur and Embassy Capital at Shivala More, featuring perimeter boundary walls, 30–40ft wide internal roads, starting from ₹21 Lakh for 800 sq.ft.',
    sections: [
      {
        heading: 'Danapur Location & Transit Connectivity',
        body: 'Situated along the Danapur-Bihta 4-lane corridor, just 7 minutes from Saguna More and Danapur Railway Station with quick access to Khagaul Road and Bailey Road.',
      },
      {
        heading: 'Available Plot Configurations',
        body: 'Plot sizes include 800–1,000 sq.ft (from ₹21 Lakh), 1,200–1,600 sq.ft (from ₹31.5 Lakh), and 2,000–2,400+ sq.ft configurations with clear title documentation and mutation assistance.',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Plots for Sale in Patna', item: `${BASE_URL}/plots-for-sale-in-patna` },
            { '@type': 'ListItem', position: 3, name: 'Plots for Sale in Danapur', item: `${BASE_URL}/plots-for-sale-in-danapur` },
          ],
        },
        {
          '@type': 'RealEstateListing',
          name: 'Residential Plots for Sale in Danapur Patna - Embassy Capital',
          url: `${BASE_URL}/plots-for-sale-in-danapur`,
          image: `${BASE_URL}/embassy.webp`,
          category: 'Residential Plot',
          offers: { '@type': 'Offer', price: '2100000', priceCurrency: 'INR', availability: 'https://schema.org/InStock' },
        },
      ],
    },
  },
  {
    slug: 'plots-for-sale-in-patna',
    title: 'Plots for Sale in Patna | Residential Plots & Land | JameenWale',
    description:
      'Find verified residential plots and land for sale in Patna starting ₹21L. Freehold gated townships with boundary walls, 30-40ft roads & bank loan at Shivala More & Bihta.',
    ogImage: `${BASE_URL}/embassy.webp`,
    ogType: 'website',
    h1: 'Plots for Sale in Patna: Residential Plots & Land',
    eyebrow: 'Patna Metropolitan Hub',
    summary:
      'Explore residential plots and land for sale across West Patna corridors including Shivala More, Danapur, Bihta, and Naubatpur starting from ₹21 Lakh with 800 to 3,200 sq.ft configurations.',
    sections: [
      {
        heading: 'Active Patna Residential Corridors',
        body: 'Embassy Capital at Shivala More (Danapur corridor, ₹21L onwards), IT Park opposite NIT Bihta (₹28L onwards), and Naubatpur near AIIMS Patna (₹20L onwards).',
      },
      {
        heading: 'Title Transparency & Site Visits',
        body: 'Guided daily site visits from our Rupaspur, Digha Danapur Nahar Road office with Registered Sale Deed (Kewala) and Bihar Bhumi Jamabandi record review.',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Plots for Sale in Patna', item: `${BASE_URL}/plots-for-sale-in-patna` },
          ],
        },
        {
          '@type': 'RealEstateListing',
          name: 'Residential Plots for Sale in Patna - JameenWale',
          url: `${BASE_URL}/plots-for-sale-in-patna`,
          image: `${BASE_URL}/embassy.webp`,
          category: 'Residential Plot',
          offers: { '@type': 'AggregateOffer', lowPrice: '2100000', highPrice: '5000000', priceCurrency: 'INR', offerCount: '3' },
        },
      ],
    },
  },
  {
    slug: 'plots-for-sale-in-bihar',
    title: 'Plots for Sale in Bihar | Residential Land & Plotted Townships | JameenWale',
    description:
      'Explore verified residential plots for sale in Bihar. Transparent freehold land in Patna, Bihta, Danapur, Naubatpur & Rajgir. 100% mutation & bank loan ready.',
    ogImage: `${BASE_URL}/embassy.webp`,
    ogType: 'website',
    h1: 'Plots for Sale in Bihar: Residential Land & Townships',
    eyebrow: 'Bihar Statewide Land Portfolio',
    summary:
      'JameenWale offers plotted residential communities across Bihar, covering the Patna Metropolitan Region (Danapur, Shivala More, Bihta, Naubatpur) and the Rajgir-Nalanda corridor.',
    sections: [
      {
        heading: 'Key Bihar Real Estate Growth Hubs',
        body: 'Choose from Danapur (₹21L+), Bihta opposite NIT (₹28L+), Naubatpur AIIMS belt (₹20L+), and Seven Crown in Silao, Rajgir (₹22L+).',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Plots for Sale in Bihar', item: `${BASE_URL}/plots-for-sale-in-bihar` },
          ],
        },
      ],
    },
  },
  {
    slug: 'plots-for-sale-in-bihta',
    title: 'Plots for Sale in Bihta | Residential Plots & Land | JameenWale',
    description:
      'Buy verified residential plots & land for sale in Bihta Patna opposite NIT campus. Close to IIT & Bihta Airport corridor. Starting ₹28L. Book free site visit!',
    ogImage: `${BASE_URL}/it.webp`,
    ogType: 'website',
    h1: 'Plots for Sale in Bihta — Residential Plots & Land, Patna',
    eyebrow: 'Opposite NIT Patna • Bihta Growth Corridor',
    summary:
      'IT Park offers residential and commercial plots directly opposite NIT Patna in Bihta, close to IIT Patna and the upcoming Bihta Civil Airport corridor, starting from ₹28 Lakh (1,000 sq.ft).',
    sections: [
      {
        heading: 'Bihta IT & Educational Corridor Advantage',
        body: 'Connected via the Danapur-Bihta elevated expressway, with proximity to IIT Patna, NIT Patna, ESIC Hospital, and the Bihta Airport expansion zone.',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Plots for Sale in Patna', item: `${BASE_URL}/plots-for-sale-in-patna` },
            { '@type': 'ListItem', position: 3, name: 'Plots for Sale in Bihta', item: `${BASE_URL}/plots-for-sale-in-bihta` },
          ],
        },
        {
          '@type': 'RealEstateListing',
          name: 'IT Park - Gated Community Plots in Bihta Patna',
          url: `${BASE_URL}/plots-for-sale-in-bihta`,
          image: `${BASE_URL}/it.webp`,
          category: 'Residential / Commercial Plot',
          offers: { '@type': 'Offer', price: '2800000', priceCurrency: 'INR', availability: 'https://schema.org/InStock' },
        },
      ],
    },
  },
  {
    slug: 'plots-for-sale-in-naubatpur',
    title: 'Plots for Sale in Naubatpur | Land for Sale in Naubatpur Patna | JameenWale',
    description:
      'Buy verified residential plots & land for sale in Naubatpur Patna near AIIMS & Bihta-Sarmera Expressway. 100% freehold clear title from ₹20L. Book site visit!',
    ogImage: `${BASE_URL}/embassy.webp`,
    ogType: 'website',
    h1: 'Plots for Sale in Naubatpur — Residential Plots & Land, Patna',
    eyebrow: 'AIIMS Patna & Outer Ring Road Belt',
    summary:
      'Explore residential plots in Naubatpur near AIIMS Patna and the Bihta-Sarmera 6-lane Outer Ring Road (SH-78), starting from ₹20 Lakh for 900 sq.ft.',
    sections: [
      {
        heading: 'Naubatpur Connectivity & Plot Options',
        body: 'Located 10–12 minutes from AIIMS Patna along the SH-78 Outer Ring Road corridor with 900 to 2,000 sq.ft demarcated plots.',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Plots for Sale in Patna', item: `${BASE_URL}/plots-for-sale-in-patna` },
            { '@type': 'ListItem', position: 3, name: 'Plots for Sale in Naubatpur', item: `${BASE_URL}/plots-for-sale-in-naubatpur` },
          ],
        },
      ],
    },
  },
  {
    slug: 'plots-for-sale-in-rajgir',
    title: 'Plots for Sale in Rajgir | Residential Plots & Land | JameenWale',
    description:
      'Buy verified residential plots for sale in Rajgir Bihar (Silao, Nalanda). Eco-living gated township with boundary walls, wide roads & clear title from ₹22L.',
    ogImage: `${BASE_URL}/rajgir.webp`,
    ogType: 'website',
    h1: 'Plots for Sale in Rajgir — Residential Plots & Land, Nalanda',
    eyebrow: 'Seven Crown • Silao, Rajgir, Bihar',
    summary:
      'Seven Crown offers eco-living residential plots for sale in Silao, Rajgir along the Nalanda-Rajgir tourism corridor starting from ₹22 Lakh for 900 sq.ft.',
    sections: [
      {
        heading: 'Why Consider Residential Land in Rajgir?',
        body: 'Close to Nalanda University, Rajgir Nature Safari, Glass Bridge, and the Bakhtiyarpur-Rajgir 4-lane highway—well-suited for second homes or long-term land investment.',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Plots for Sale in Bihar', item: `${BASE_URL}/plots-for-sale-in-bihar` },
            { '@type': 'ListItem', position: 3, name: 'Plots for Sale in Rajgir', item: `${BASE_URL}/plots-for-sale-in-rajgir` },
          ],
        },
        {
          '@type': 'RealEstateListing',
          name: 'Plots for Sale in Rajgir Bihar - Seven Crown Eco-Living',
          url: `${BASE_URL}/plots-for-sale-in-rajgir`,
          image: `${BASE_URL}/rajgir.webp`,
          category: 'Residential Plot',
          offers: { '@type': 'Offer', price: '2200000', priceCurrency: 'INR', availability: 'https://schema.org/InStock' },
        },
      ],
    },
  },
  {
    slug: 'plots-in-shivala-patna',
    title: 'Plots in Shivala More Patna | Embassy Capital Gated Society | JameenWale',
    description:
      'Buy verified gated community residential plots in Shivala More Bodhgawa Patna. 7 mins from Saguna More, boundary walls, 30-40ft roads, starting ₹21L. Free site visit!',
    ogImage: `${BASE_URL}/embassy.webp`,
    ogType: 'website',
    h1: 'Residential Plots in Shivala More, Patna — Embassy Capital',
    eyebrow: 'Embassy Capital • Shivala More Bodhgawa',
    summary:
      'Embassy Capital is a gated plotted society at Shivala More Bodhgawa, Patna, 7–10 minutes from Saguna More via the Danapur-Bihta elevated corridor, starting from ₹21 Lakh (800 sq.ft).',
    sections: [
      {
        heading: 'Township Highlights',
        body: 'Features perimeter boundary walls, 30–40ft wide internal roads, drainage channels, electricity transformers, and title documentation support.',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Properties', item: `${BASE_URL}/#properties` },
            { '@type': 'ListItem', position: 3, name: 'Plots in Shivala More Patna', item: `${BASE_URL}/plots-in-shivala-patna` },
          ],
        },
      ],
    },
  },
  {
    slug: 'land-buying-checklist-bihar',
    title: 'Land Buying Checklist Bihar | Documents to Check Before Buying Plot in Patna | JameenWale',
    description:
      'Comprehensive guide on documents to check before buying land in Bihar. Step-by-step verification of Kewala, Khatiyan, Jamabandi, Mutation & RERA approvals.',
    ogImage: `${BASE_URL}/og-image.jpg`,
    ogType: 'article',
    h1: 'Essential Land Buying Checklist for Bihar: Documents to Verify Before Buying Plots in Patna',
    eyebrow: 'Legal Due Diligence Guide',
    summary:
      'Step-by-step property document verification checklist for Bihar buyers covering Registered Sale Deed (Kewala), 30-year chain of deeds, Khatiyan, online Bihar Bhumi Jamabandi, LPC, and Dakhil-Kharij mutation.',
    sections: [
      {
        heading: '1. Registered Sale Deed (Kewala) & 30-Year Chain',
        body: 'Inspect original Sub-Registrar Office seals and verify the 30-year chain of deeds confirming uninterrupted title transfer.',
      },
      {
        heading: '2. Bihar Bhumi Jamabandi, Khatiyan & Mutation',
        body: 'Verify online Jamabandi records on biharbhumi.bihar.gov.in, current Lagaan revenue receipts, Land Possession Certificate (LPC), and Circle Office Dakhil-Kharij status.',
      },
    ],
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Land Buying Checklist Bihar', item: `${BASE_URL}/land-buying-checklist-bihar` },
          ],
        },
        {
          '@type': 'Article',
          headline: 'Complete Land Buying Checklist for Bihar: Documents to Verify Before Buying Plots in Patna',
          mainEntityOfPage: `${BASE_URL}/land-buying-checklist-bihar`,
        },
      ],
    },
  },
];

function escapeAttr(str) {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function buildFallbackRoot(route) {
  const sectionsHtml = route.sections
    .map(
      (s) => `
          <section style="margin-bottom: 2rem;">
            <h2 style="font-size: 1.375rem; font-weight: 700; color: #FFFFFF; margin: 0 0 0.5rem 0;">${s.heading}</h2>
            <p style="font-size: 0.95rem; color: rgba(255,255,255,0.8); line-height: 1.6; margin: 0;">${s.body}</p>
          </section>`
    )
    .join('\n');

  return `<div id="root">
      <a class="skip-link" href="#main-content">Skip to main content</a>
      <header style="padding: 1rem 1.5rem; border-bottom: 1px solid rgba(255,255,255,0.1); background-color: #0F172A; display: flex; justify-content: space-between; align-items: center; max-width: 80rem; margin: 0 auto;">
        <a href="/" style="font-weight: 800; font-size: 1.25rem; color: #FFFFFF; text-decoration: none; letter-spacing: 0.05em;">
          JAMEEN<span style="color: #D4AF37;">WALE</span>
        </a>
        <nav aria-label="Quick navigation" style="display: flex; gap: 1rem; font-size: 0.875rem;">
          <a href="/" style="color: #FFFFFF; text-decoration: none;">Home</a>
          <a href="/plots-for-sale-in-danapur" style="color: #FFFFFF; text-decoration: none;">Danapur</a>
          <a href="/plots-for-sale-in-patna" style="color: #FFFFFF; text-decoration: none;">Patna</a>
          <a href="/plots-for-sale-in-rajgir" style="color: #FFFFFF; text-decoration: none;">Rajgir</a>
          <a href="tel:+916287220163" style="color: #D4AF37; font-weight: 700; text-decoration: none;">Call +91 6287220163</a>
        </nav>
      </header>
      <main id="main-content" style="max-width: 64rem; margin: 0 auto; padding: 2rem 1.5rem;">
        <article>
          <header style="margin-bottom: 2rem;">
            <p style="color: #D4AF37; font-size: 0.875rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 0.5rem;">${route.eyebrow}</p>
            <h1 style="font-size: 2rem; font-weight: 800; color: #FFFFFF; line-height: 1.2; margin: 0 0 1rem 0;">${route.h1}</h1>
            <p style="font-size: 1.05rem; color: rgba(255,255,255,0.8); line-height: 1.6;">${route.summary}</p>
          </header>
          ${sectionsHtml}
          <footer style="border-top: 1px solid rgba(255,255,255,0.1); padding-top: 1.5rem; font-size: 0.875rem; color: rgba(255,255,255,0.6);">
            <p><strong>JameenWale Office:</strong> 5th Floor, Leads Tower, Rupaspur, Digha Danapur Nahar Road, Patna 801503, Bihar, India.</p>
            <p>Helpline: <a href="tel:+916287220163" style="color: #D4AF37;">+91 6287220163</a> | WhatsApp: <a href="https://wa.me/917979098902" style="color: #D4AF37;">+91 7979098902</a></p>
            <p><a href="/" style="color: #D4AF37;">Home</a> | <a href="/privacy-policy" style="color: rgba(255,255,255,0.7);">Privacy Policy</a> | <a href="/terms" style="color: rgba(255,255,255,0.7);">Terms of Service</a> | <a href="/disclaimer" style="color: rgba(255,255,255,0.7);">Disclaimer</a></p>
          </footer>
        </article>
      </main>
    </div>`;
}

export function prerenderDistRoutes(distDir = path.resolve(process.cwd(), 'dist')) {
  const indexPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexPath)) {
    throw new Error(`Cannot prerender routes: ${indexPath} not found.`);
  }

  const template = fs.readFileSync(indexPath, 'utf8');

  for (const route of routes) {
    const canonicalUrl = `${BASE_URL}/${route.slug}`;
    let html = template;

    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(route.title)}</title>`);
    html = html.replace(
      /<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapeAttr(route.description)}" />`
    );
    html = html.replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    );
    html = html.replace(
      /<meta property="og:title" content="[^"]*"\s*\/?>/,
      `<meta property="og:title" content="${escapeAttr(route.title)}" />`
    );
    html = html.replace(
      /<meta property="og:description" content="[^"]*"\s*\/?>/,
      `<meta property="og:description" content="${escapeAttr(route.description)}" />`
    );
    html = html.replace(
      /<meta property="og:type" content="[^"]*"\s*\/?>/,
      `<meta property="og:type" content="${route.ogType}" />`
    );
    html = html.replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    );
    html = html.replace(
      /<meta property="og:image" content="[^"]*"\s*\/?>/,
      `<meta property="og:image" content="${route.ogImage}" />`
    );
    html = html.replace(
      /<meta property="og:image:secure_url" content="[^"]*"\s*\/?>/,
      `<meta property="og:image:secure_url" content="${route.ogImage}" />`
    );
    html = html.replace(
      /<meta name="twitter:url" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:url" content="${canonicalUrl}" />`
    );
    html = html.replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`
    );
    html = html.replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`
    );
    html = html.replace(
      /<meta name="twitter:image" content="[^"]*"\s*\/?>/,
      `<meta name="twitter:image" content="${route.ogImage}" />`
    );

    html = html.replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">\n    ${JSON.stringify(route.schema)}\n    </script>`
    );

    html = html.replace(
      /<div id="root">[\s\S]*?<\/div>\s*(?=<\/body>|<script type="module")/,
      `${buildFallbackRoot(route)}\n  `
    );

    const outFile = path.join(distDir, `${route.slug}.html`);
    fs.writeFileSync(outFile, html, 'utf8');
  }

  console.log(`Prerendered ${routes.length} static route HTML files with self-referencing canonicals.`);
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}` || process.argv[1]?.endsWith('prerender-routes.mjs')) {
  prerenderDistRoutes();
}
