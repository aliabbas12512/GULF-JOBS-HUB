export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: GuideSection[];
  relatedCategorySlug?: string;
  relatedCountrySlug?: string;
};

export const guides: Guide[] = [
  {
    slug: "how-to-find-a-job-in-saudi-arabia",
    title: "How to Find a Job in Saudi Arabia",
    description:
      "A practical, step-by-step guide to searching for and landing a job in Saudi Arabia, from where to look to how to apply.",
    intro:
      "Saudi Arabia's job market spans construction, oil and gas, engineering, healthcare and a growing services sector, with most roles concentrated in Riyadh, Jeddah and the Eastern Province (Dammam, Khobar, Jubail). Here's a practical approach to a focused job search.",
    sections: [
      {
        heading: "Know which sector and city fit your background",
        paragraphs: [
          "Different cities have different job markets. The Eastern Province (Dammam, Khobar, Jubail) is centered on oil, gas and petrochemical work, so it has heavy demand for HSE, QA/QC, mechanical and electrical roles. Riyadh has a broader mix, including construction, engineering and corporate roles tied to major infrastructure projects. Jeddah leans toward construction, logistics and hospitality given its port and coastal location.",
          "Matching your search to the right city for your field saves time and surfaces more relevant openings.",
        ],
      },
      {
        heading: "Search with the right keywords",
        paragraphs: [
          "Use your exact job title plus close variants (for example, both \"Safety Officer\" and \"HSE Officer\"), since employers word similar roles differently. Filter by location and category rather than scrolling every listing, and check back regularly since new postings go up daily.",
        ],
      },
      {
        heading: "Apply directly and quickly",
        paragraphs: [
          "Listings on this site let you apply straight to the employer via WhatsApp, email or phone, with no account or long form required. Have a short introduction ready (your role, years of experience, relevant certifications, and availability) so you can respond to an employer's message immediately.",
        ],
      },
      {
        heading: "Have your documents ready",
        paragraphs: [
          "Keep a digital copy of your CV, relevant certificates (trade certifications, safety qualifications, degrees) and passport details ready to share once an employer responds. Requirements vary by employer and by current Saudi labor regulations, so always confirm exact visa, sponsorship and documentation requirements directly with the employer or through official Saudi government channels rather than relying on general guidance.",
        ],
      },
    ],
    relatedCountrySlug: "saudi-arabia",
  },
  {
    slug: "how-to-write-a-cv-for-saudi-jobs",
    title: "How to Write a Professional CV for Saudi and Gulf Jobs",
    description:
      "What Gulf employers actually look for in a CV, and how to structure yours to get noticed for roles in Saudi Arabia and the wider region.",
    intro:
      "Gulf employers, especially in construction, oil and gas and engineering, tend to review CVs quickly and look for specific, verifiable information rather than long narrative descriptions. Here's how to structure a CV that gets read.",
    sections: [
      {
        heading: "Lead with the essentials",
        paragraphs: [
          "Put your full name, current location, nationality, contact number (with country code) and email at the top. Follow immediately with your target job title and years of relevant experience — Gulf recruiters typically scan for this in the first few seconds.",
        ],
      },
      {
        heading: "Certifications belong near the top",
        paragraphs: [
          "For technical and safety roles, certifications often matter as much as the job history itself. List industry certifications (such as NEBOSH for HSE roles, or CSWIP/API for welding and QC inspection roles) clearly, with the certifying body and, where relevant, the certificate number.",
        ],
      },
      {
        heading: "Describe experience by outcome, not just duty",
        paragraphs: [
          "Instead of only listing duties, briefly note the scale or context: the type of project, site size, or standards you worked to. \"Conducted daily safety inspections\" is fine; \"Conducted daily safety inspections across a 200-worker construction site, reporting into project HSE management\" tells an employer more in the same space.",
        ],
      },
      {
        heading: "Keep it factual and current",
        paragraphs: [
          "List employment history in reverse chronological order with clear start/end months and years — gaps are common in this industry and are not a problem if the timeline is clear. Avoid unverifiable claims. A one- to two-page CV is standard; longer is rarely read in full.",
        ],
      },
    ],
    relatedCategorySlug: "hse",
  },
  {
    slug: "saudi-arabia-job-interview-preparation-guide",
    title: "Saudi Arabia Job Interview Preparation Guide",
    description:
      "How to prepare for interviews with Gulf employers, including phone/WhatsApp screening calls, which are common for site-based roles.",
    intro:
      "Many roles advertised here are filled through a short phone or WhatsApp call before any formal interview, especially for site-based technical and safety positions. Preparation matters even for an informal-sounding call.",
    sections: [
      {
        heading: "Expect a short initial screening",
        paragraphs: [
          "The first contact is often brief: confirming your experience, certifications, availability, current location or visa status, and salary expectations. Have these answers ready and consistent with your CV so there's no mismatch.",
        ],
      },
      {
        heading: "Know your certifications and their validity",
        paragraphs: [
          "Be ready to state exactly which certifications you hold, their issuing body, and whether they're currently valid — this is one of the most common early questions for HSE, QA/QC and technical roles, since many Gulf employers (particularly in oil and gas) require approved certifications before mobilization.",
        ],
      },
      {
        heading: "Prepare project-specific examples",
        paragraphs: [
          "For technical interviews, be ready to describe one or two specific projects in detail: your exact responsibilities, the standards or codes you worked to, and a specific problem you handled. Concrete examples carry far more weight than general statements about experience.",
        ],
      },
      {
        heading: "Ask about the practical details",
        paragraphs: [
          "It's normal and expected to ask about accommodation, transportation, working hours, contract duration and reporting line. Gulf employers generally respect candidates who ask clear, practical questions early rather than after accepting an offer.",
        ],
      },
    ],
  },
  {
    slug: "how-to-apply-for-jobs-in-saudi-arabia",
    title: "How to Apply for Jobs in Saudi Arabia (Step by Step)",
    description:
      "The practical process for applying to a job posted on this platform, from finding the listing to following up after you apply.",
    intro:
      "Applying for a role listed here is intentionally simple — there's no account required to browse or apply. Here's the process end to end.",
    sections: [
      {
        heading: "1. Find a role that matches your profile",
        paragraphs: [
          "Use the search, category or location filters to narrow down listings to your field and preferred city. Open the full listing to review the responsibilities, requirements, salary range (where disclosed) and employer before applying.",
        ],
      },
      {
        heading: "2. Apply directly through the listed contact method",
        paragraphs: [
          "Each job page shows the employer's preferred contact method: WhatsApp, email or phone. Use whichever is provided — there's no separate application form to fill out. When messaging, reference the exact job title and reference number shown on the listing so the employer can immediately identify which role you mean.",
        ],
      },
      {
        heading: "3. Send a concise first message",
        paragraphs: [
          "A short message works best: your name, the role you're applying for, years of relevant experience, key certifications, and current location. Attach or offer to send your CV if asked.",
        ],
      },
      {
        heading: "4. Follow up appropriately",
        paragraphs: [
          "If you haven't heard back within a few working days, a brief, polite follow-up message is reasonable. Continue applying to other matching listings in parallel — most job seekers on this platform apply to several roles rather than waiting on one response.",
        ],
      },
    ],
  },
  {
    slug: "qc-welding-inspector-career-guide",
    title: "QC Welding Inspector Career Guide",
    description:
      "What the QC/Welding Inspector role involves in Gulf oil, gas and construction projects, and what qualifies you for it.",
    intro:
      "QC and welding inspection is one of the most consistently in-demand technical roles across Gulf oil, gas and industrial construction projects, particularly in Saudi Arabia's Eastern Province.",
    sections: [
      {
        heading: "What the role involves",
        paragraphs: [
          "Welding and QC inspectors verify that welded joints, piping, structural steel and fabricated components meet the project's quality standards and applicable codes before and after installation. Work typically includes visual inspection, reviewing non-destructive testing (NDT) results, checking welding procedure specifications (WPS), and documenting findings for the project's QC records.",
        ],
      },
      {
        heading: "Certifications that matter",
        paragraphs: [
          "Recognized certifications commonly requested by employers on projects in this region include CSWIP and AWS-CWI for welding inspection, and ASNT Level II for NDT methods (UT, RT, DPI). Aramco-approved status is frequently required for oil and gas contractor roles specifically — check each listing's requirements, since this varies by employer and project.",
        ],
      },
      {
        heading: "Typical career progression",
        paragraphs: [
          "Entry into QC inspection often follows hands-on trade experience (welding, fabrication or mechanical work) combined with formal inspection certification. From there, progression usually runs from Inspector to Senior Inspector or QC Supervisor, and on larger projects to QC Engineer or QA/QC Manager roles overseeing inspection teams.",
        ],
      },
    ],
    relatedCategorySlug: "qa-qc",
    relatedCountrySlug: "saudi-arabia",
  },
  {
    slug: "safety-officer-career-guide",
    title: "Safety Officer (HSE) Career Guide",
    description:
      "An overview of the HSE/Safety Officer role in the Gulf, common certification paths, and how the career typically develops.",
    intro:
      "HSE (Health, Safety and Environment) roles make up the largest single category of openings on this platform, reflecting how central safety compliance is to Gulf construction, oil and gas, and industrial operations.",
    sections: [
      {
        heading: "What the role involves day to day",
        paragraphs: [
          "A Safety or HSE Officer's core work is preventing incidents before they happen: conducting site inspections, identifying hazards, enforcing PPE and safety procedure compliance, delivering toolbox talks and training, and investigating incidents or near-misses when they occur. Documentation and reporting are a significant part of the role, since most large projects require detailed HSE records for compliance.",
        ],
      },
      {
        heading: "Certifications employers commonly ask for",
        paragraphs: [
          "NEBOSH (National Examination Board in Occupational Safety and Health) qualifications are widely recognized across the region and appear frequently in listings here. Depending on the sector, employers may also look for IOSH, OSHA-based training, or sector-specific certifications (for example, offshore safety training like BOSIET for oil and gas roles). Always check the specific listing, since requirements differ by project and employer.",
        ],
      },
      {
        heading: "Career progression in HSE",
        paragraphs: [
          "A typical path runs from Safety Officer to Senior Safety Officer or HSE Supervisor, then to HSE Manager overseeing a site or project's full safety program, and on larger organizations to a corporate HSE leadership role. Specializing in a sector — oil and gas, construction, healthcare or manufacturing — tends to open more senior opportunities within that sector specifically.",
        ],
      },
    ],
    relatedCategorySlug: "hse",
  },
  {
    slug: "mechanical-engineer-career-guide",
    title: "Mechanical Engineer Career Guide (Gulf Region)",
    description:
      "What mechanical engineering roles in the Gulf typically involve, from design offices to site-based maintenance and installation work.",
    intro:
      "Mechanical engineering roles across the Gulf split broadly into design/office-based work and site-based installation, commissioning and maintenance work — the two paths call for a different day-to-day skill set.",
    sections: [
      {
        heading: "Design and office-based roles",
        paragraphs: [
          "These roles focus on equipment selection, system design (such as HVAC or piping systems), technical documentation and CAD drafting. Proficiency in relevant design software and a strong grasp of applicable engineering codes are usually central requirements.",
        ],
      },
      {
        heading: "Site-based installation and maintenance roles",
        paragraphs: [
          "These positions involve hands-on equipment installation, commissioning, preventive maintenance and fault diagnosis on active project sites or operating facilities. Site experience in the Gulf — particularly on oil and gas or large industrial projects — is frequently a specific requirement, since standards and working conditions differ from other regions.",
        ],
      },
      {
        heading: "What strengthens a mechanical engineering application",
        paragraphs: [
          "A relevant engineering degree is the baseline requirement across almost all listings. Beyond that, employers weigh direct experience with the specific equipment or systems involved (rotating equipment, HVAC, piping, etc.), and for QC-adjacent mechanical roles, inspection or NDT certifications are a strong addition.",
        ],
      },
    ],
    relatedCategorySlug: "mechanical",
  },
  {
    slug: "civil-engineer-career-guide",
    title: "Civil Engineer Career Guide (Gulf Region)",
    description:
      "An overview of civil engineering career paths in the Gulf, from site engineering to structural design and project supervision.",
    intro:
      "Civil engineering demand in the Gulf is driven by large-scale infrastructure, residential and commercial construction projects, with roles ranging from graduate site positions to senior structural design and supervision.",
    sections: [
      {
        heading: "Entry-level and site engineering roles",
        paragraphs: [
          "Graduate and junior civil engineers typically start in site-based roles: supporting site supervision, coordinating with contractors, and preparing progress reports. These roles build the practical, on-the-ground experience that senior positions later require.",
        ],
      },
      {
        heading: "Design and structural roles",
        paragraphs: [
          "More senior or design-focused roles involve structural analysis, technical drawing review and design coordination across teams. These positions usually expect several years of experience and, for structural specialization, sometimes a relevant postgraduate qualification.",
        ],
      },
      {
        heading: "Supervisory and management progression",
        paragraphs: [
          "With site experience, civil engineers commonly progress into Site Engineer, then Civil Supervisor or Construction Manager roles, overseeing larger portions of a project's delivery, quality and safety compliance. On major projects, this can extend into Project Engineer or Project Manager positions.",
        ],
      },
    ],
    relatedCategorySlug: "civil",
  },
  {
    slug: "how-to-search-for-jobs-in-riyadh",
    title: "How to Search for Jobs in Riyadh",
    description:
      "What to know about the Riyadh job market and how to focus your search there across engineering, construction, HSE and corporate roles.",
    intro:
      "As Saudi Arabia's capital and largest city, Riyadh has one of the most diverse job markets in the Gulf, spanning major infrastructure and construction projects alongside a growing base of corporate and services roles.",
    sections: [
      {
        heading: "What drives hiring in Riyadh",
        paragraphs: [
          "Riyadh's ongoing infrastructure and urban development projects create sustained demand for civil and structural engineers, site supervisors, HSE officers and project management roles. Alongside construction, the city's role as Saudi Arabia's administrative and business center means steady demand for management, finance, HR and administrative positions as well.",
        ],
      },
      {
        heading: "Narrowing your search",
        paragraphs: [
          "On this platform, filter listings by Saudi Arabia and then by Riyadh specifically to see current openings in the city. Combine that with a category filter for your field (Engineering, HSE, Construction, Management, etc.) to cut down to genuinely relevant listings quickly.",
        ],
      },
      {
        heading: "Practical considerations",
        paragraphs: [
          "Riyadh is a large, spread-out city, so it's worth asking employers early about the specific project location and whether transportation or accommodation is provided, especially for site-based roles on the city's outskirts.",
        ],
      },
    ],
    relatedCountrySlug: "saudi-arabia",
    relatedCategorySlug: "engineering",
  },
  {
    slug: "how-to-search-for-jobs-in-dammam-and-jubail",
    title: "How to Search for Jobs in Dammam, Khobar and Jubail",
    description:
      "An overview of the Eastern Province job market — centered on oil, gas and petrochemicals — and how to focus a search there.",
    intro:
      "Saudi Arabia's Eastern Province — Dammam, Khobar and Jubail — is the country's industrial and energy heartland, and consistently has the highest concentration of oil, gas, petrochemical and related technical listings on this platform.",
    sections: [
      {
        heading: "The Eastern Province job market",
        paragraphs: [
          "This region's economy centers on Saudi Aramco and its extensive network of contractors and service companies, along with major petrochemical operations. That translates into strong, ongoing demand for HSE officers, QA/QC and welding inspectors, mechanical and electrical technicians, and engineers with oil and gas project experience.",
        ],
      },
      {
        heading: "Aramco-approved status",
        paragraphs: [
          "Many listings in this region specifically require \"Aramco approval\" or Aramco-approved certification for certain trades and inspection roles. This is a specific vendor/contractor qualification process tied to Saudi Aramco projects, distinct from general trade certifications — check each listing for whether it's required and confirm the exact process directly with the employer, since Aramco's own requirements and procedures are set and updated by Aramco itself.",
        ],
      },
      {
        heading: "City-to-city differences",
        paragraphs: [
          "Dammam is the administrative and commercial center of the province. Khobar has a significant concentration of contractor offices and support services. Jubail is home to one of the world's largest industrial cities, with petrochemical plants driving much of its labor demand. Filtering by city (not just country) on this platform helps target the right cluster of listings.",
        ],
      },
    ],
    relatedCountrySlug: "saudi-arabia",
    relatedCategorySlug: "oil-gas",
  },
  {
    slug: "understanding-employment-types-in-the-gulf",
    title: "Understanding Employment Types and Contracts in the Gulf",
    description:
      "What Full Time, Contract and other employment types typically mean in Gulf job listings, and what to check before accepting an offer.",
    intro:
      "Gulf job listings, including those on this platform, commonly use a handful of standard employment types. Understanding what each typically implies helps you evaluate an offer accurately.",
    sections: [
      {
        heading: "Full Time",
        paragraphs: [
          "Generally a direct, ongoing employment relationship with the hiring company, usually the most stable arrangement and most likely to include standard benefits such as medical insurance and annual leave. Exact terms still vary by employer, so confirm specifics before accepting.",
        ],
      },
      {
        heading: "Contract",
        paragraphs: [
          "Typically tied to a specific project or a fixed period (common in oil, gas and large construction projects), often through a contracting or manpower company rather than the end client directly. Contract roles can offer strong compensation for in-demand technical skills, but it's worth clarifying contract length, renewal terms, and what happens at project completion.",
        ],
      },
      {
        heading: "Questions worth asking before accepting any offer",
        paragraphs: [
          "Regardless of employment type, it's reasonable to ask about: exact salary and currency, whether it's paid monthly, what benefits are included (housing, transport, medical, annual flight), probation period terms, and notice period for either side. Get key terms confirmed in writing where possible before making a final decision.",
        ],
      },
    ],
  },
  {
    slug: "relocating-for-work-in-the-gulf",
    title: "Relocating for Work in the Gulf: What to Expect",
    description:
      "Practical, general guidance on what to prepare for when relocating for a job in Saudi Arabia or elsewhere in the Gulf.",
    intro:
      "Relocating for a Gulf job involves more than accepting an offer — a bit of preparation before you travel makes the transition considerably smoother.",
    sections: [
      {
        heading: "Documentation to prepare",
        paragraphs: [
          "Keep your passport (with sufficient remaining validity), educational and professional certificates, and any required attestations organized and easily accessible. Requirements for visas, work permits and document attestation are set and updated by the relevant government authorities and can change — always confirm current requirements directly with your employer or the official government source rather than relying on general guidance, including this one.",
        ],
      },
      {
        heading: "What employers commonly provide",
        paragraphs: [
          "Many listings on this platform show benefits such as housing allowance, annual flight tickets and medical insurance where the employer offers them — check each listing's Benefits section, since this varies significantly by employer and isn't standard across every role.",
        ],
      },
      {
        heading: "Before you travel",
        paragraphs: [
          "Confirm in writing: your exact start date, who is responsible for visa costs and processing, whether accommodation is arranged on arrival, and your reporting contact for your first day. Having these confirmed reduces the most common sources of confusion for new arrivals.",
        ],
      },
      {
        heading: "Adjusting on arrival",
        paragraphs: [
          "Basics that help early on: keep both physical and digital copies of key documents, note your employer's HR or admin contact for any issues, and give yourself a few days to adjust to the climate and schedule (many outdoor and site roles shift working hours seasonally to manage summer heat).",
        ],
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
