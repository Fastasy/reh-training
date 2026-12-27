/**
 * Article content store for RSTL Centre.
 *
 * GENERATED FILE - do not edit by hand. Regenerate with:
 *     python3 scripts/build-articles.py
 *
 * Source of truth is the reviewed markdown in the vault at
 * "REH Training/Articles/Drafts". Articles are only listed here once they have been
 * fact-checked against the regulatory notes and published to the site.
 *
 * Inline text uses two markdown-ish conventions, rendered by <InlineText>:
 *   [anchor text](/courses/some-course)  -> internal <Link>
 *   **emphasis**                          -> <strong>
 */

export type ArticleFaq = { q: string; a: string };

export type ArticleTable = { head: string[]; rows: string[][] };

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  list?: string[];
  table?: ArticleTable;
};

export type Article = {
  slug: string;
  title: string;
  /** Without the brand: the root layout title template appends " | RSTL Centre". */
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  category: string;
  /** Publication date, ISO. */
  date: string;
  readMinutes: number;
  excerpt: string;
  intro: string[];
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  closingHeading: string;
  closing: string[];
  /** Courses mentioned in the copy, for the related-links block. */
  courseLinks: { href: string; label: string }[];
};

export const ALL_ARTICLES: Article[] = [
  {
    slug: "safety-training-mthatha",
    title: "Safety Training in Mthatha: What Local Employers Actually Need in 2026",
    metaTitle: "Safety Training in Mthatha: Employer Guide",
    metaDescription: "Safety training in Mthatha by employer type: construction, retail, government, health, education and forestry, plus the legal duty each sector carries.",
    primaryKeyword: "safety training mthatha",
    secondaryKeywords: ["health and safety training mthatha", "safety courses mthatha", "training centre mthatha", "SHE Rep course Mthatha"],
    category: "Mthatha",
    date: "2026-09-10",
    readMinutes: 7,
    excerpt: "A sector by sector guide to safety training in Mthatha, covering the legal duty each local employer carries and the course most of them book.",
    intro: [
      "Safety training in Mthatha is mostly booked through providers from other provinces, and the wait for a class date shows it. The duty sits with the employer, not the trainer, so every business in the OR Tambo District carries an obligation whether or not a suitable provider is nearby.",
      "That mismatch costs time. A construction team cannot start on a site without a fall protection plan and trained people behind it. A retail floor needs a first aider readily available during working hours. A contractor chasing municipal work needs accreditation letters and certificates attached to the tender.",
      "RSTL Centre runs training centres in Midrand, Durban, Mthatha and Nelspruit, and delivers daily classes at a centre, on site, or online where the course allows. Machine operator courses are the one exception — they are delivered in Johannesburg and Midrand only. This guide sets out which local employers need which training, what the law asks of each, and how to book.",
    ],
    closing: [
      "To book SHE Rep, first aid, working at heights or any other course, email the branch through the [contact page](/contact) and the team will confirm a date. Start with the [full course list](/courses) if you are not sure which course fits, or go straight to the [SHE Rep course](/courses/health-and-safety-representative) that most Mthatha employers book first.",
    ],
    sections: [
      {
        heading: "Which Mthatha employers carry a legal training duty",
        paragraphs: [
          "Every employer in the district falls under the Occupational Health and Safety Act, but the specific duty turns on headcount and sector. Once a business passes 20 employees it must designate health and safety representatives in writing, and any workplace with more than 10 employees must keep a trained first aider readily available.",
          "Government, retail, health, education and services employ most of the Mthatha workforce. Construction employs roughly 10% of it, yet carries the heaviest set of obligations, because the Construction Regulations add appointments, plans and competent persons on top of the general Act.",
          "The practical result is that a retail group with 200 staff and a road contractor with 40 staff can end up booking the same SHE Rep course, but for different reasons and against different deadlines. Knowing which category you fall into is the first step.",
        ],
      },
      {
        heading: "What the law asks of construction employers",
        paragraphs: [
          "A construction contractor has to show far more than attendance registers. Under the Construction Regulations a fall protection plan is compulsory wherever there is a fall risk, scaffolding work needs a competent person appointed in writing, and machine operators must be trained and certificated.",
          "The N2 Wild Coast Road has pulled a large contractor presence into the region. Package Four is led by the WBHO-Edwin Construction Joint Venture and Package Five by the WBHO-H&I Joint Venture, and SANRAL ran a contractor development programme session in Mthatha for local firms. Subcontractors working under those main contractors inherit the same proof requirements.",
          "The district water and sanitation programme compounds it. With about 122 projects running, the civil tender documents require contractors to run a quarterly training needs analysis, so the training plan has to be documented and refreshed rather than done once at the start of a contract. [Working at Heights](/courses/working-at-heights) and [scaffolding erector](/courses/scaffolding-erector) are the courses this sector books most.",
        ],
      },
      {
        heading: "What the law asks of retail, government, health and education",
        paragraphs: [
          "Public sector buyers in Mthatha purchase safety training directly. The Eastern Cape Department of Public Works and Infrastructure issued quotation ORT5-25/26-0017 for the training of 34 employees on health and safety (SHE Rep) across the O.R. Tambo District over three days.",
          "Headcount drives the rest. OR Tambo District has 652 schools on record, plus a large early childhood development sector, and each school with more than 10 employees needs a trained first aider on site. Nelson Mandela Academic Hospital, Walter Sisulu University with about 30,000 students and 1,800 staff, King Sabata Dalindyebo Local Municipality and OR Tambo District Municipality all run representative structures under the Act.",
          "Retail carries a different ratio. In shops and offices the rule is one representative per 100 employees, so the Mall of Mthatha retail cluster needs fewer representatives per head than a warehouse of the same size, though it still needs [first aid cover](/courses/first-aid-level-1) and evacuation training that suit a public building. Government departments and larger employers usually add the [OHS Act course](/courses/ohs-act) for their safety staff.",
        ],
      },
      {
        heading: "What the law asks of agriculture, forestry and industry",
        paragraphs: [
          "Agriculture and forestry fall into the \"other workplace\" category, where the representative ratio is tighter at one per 50 employees, and where machinery training becomes the main cost line. Chain saw operators and tractor drivers need operator training, and the sawmill and forestry operations around Langeni and Singisi fall into that bracket. Chain saw and hand-tool training runs everywhere; tractor and plant operator courses are delivered in Johannesburg and Midrand only.",
          "Industrial employers cluster at Vulindlela Heights Industrial Park, where about 866 people are employed across the tenants. Transkei Quarries' Mthatha Quarry adds a further layer, with drilling, crushing and mobile plant that all call for competent operators and documented medical fitness.",
          "Every one of these workplaces, whatever the sector, also needs the general building blocks: a risk assessment, an incident reporting process, and people who know what to do when something goes wrong. On a forestry or agricultural site, [chain saw operator training](/courses/chain-saw-operator) is usually the first booking.",
        ],
      },
      {
        heading: "Training by employer type",
        paragraphs: [
          "The training a Mthatha employer actually books follows the sector. Construction buys heights and scaffolding certificates, retail and government buy the SHE Rep course and first aid, and forestry buys machine operator training. The table below maps each type of employer to the trigger that applies and the courses usually booked, with RSTL Centre's published prices.",
          "Machine operator courses (forklift, TLB, excavator and other plant) are delivered in Johannesburg and Midrand only. Every other course in the table runs at our centres, on site or online.",
        ],
        table: {"head": ["Employer type", "Typical trigger", "Training usually booked", "RSTL price"], "rows": [["Construction contractor", "Any site with a fall risk", "Working at Heights, Fall Protection Planning, Scaffolding Erector or Inspector", "R700 each"], ["Retail group or shopping centre", "More than 20 staff", "SHE Rep, First Aid Level 1, Emergency Evacuation", "R600, R650, R650"], ["Government department or municipality", "More than 20 staff", "SHE Rep, OHS Act, Risk Assessment (HIRA)", "R600, R650, R700"], ["Clinic, hospital or care centre", "More than 10 staff", "First Aid Level 1 or 2, Basic Firefighting", "R650 each"], ["School or crèche", "More than 10 staff", "First Aid Level 1, Basic Firefighting, Evacuation", "R650 each"], ["Sawmill, forestry or farm", "More than 20 staff", "Chain Saw Operator, Hand and Power Tools, First Aid", "R1250, R800, R650"], ["Quarry or industrial plant", "Mobile plant on site", "Forklift or TLB Operator, Working at Heights, Incident Investigation", "R1500, R4500, R700"]]},
      },
      {
        heading: "Why local employers wait longer than they should",
        paragraphs: [
          "Search for health and safety training in Mthatha and the results are dominated by national providers with no branch in the Eastern Cape. The searches are being answered from other provinces, so a local employer who books online waits for a trainer to travel down, or sends staff away for a week.",
          "That delay is avoidable when the provider already has a centre in town. RSTL Centre trains Monday to Friday, 08:00 to 16:30, with Saturday classes by arrangement, and runs daily classes with no waiting period. On site delivery suits teams that cannot leave the premises, and blended or online delivery is offered where the course has no practical component.",
        ],
      },
      {
        heading: "Where RSTL Centre trains in Mthatha",
        paragraphs: [
          "RSTL Centre has branches in Midrand, Durban, Mthatha and Nelspruit. Call 078 045 2852 for quotes and bookings at any branch.",
          "Local employers can book any course at the Mthatha branch, and staff from Butterworth, Libode, Ngqeleni, Qumbu and Mount Frere can travel in for a class without crossing a provincial border. The full course list is on the [courses page](/courses), and the centre also runs occupational medicals through [medicals](/medicals).",
          "Training can be delivered in isiXhosa where the site expects it, which matters on construction and municipal work around the district.",
          "One qualification applies to machine operator training. Forklift, TLB, excavator, grader and other machine courses are delivered in Johannesburg and Midrand only — at our Midrand centre or on site in the Johannesburg/Midrand area — so a Mthatha employer books those operators onto a Midrand class. Every other course in the catalogue runs at the Mthatha branch, on site, or online.",
        ],
      },
    ],
    faqs: [
      { q: "What safety training do Mthatha employers need most?", a: "The most common bookings in the district are the one day SHE Rep course, First Aid Level 1, and Working at Heights. Construction contractors add fall protection planning and scaffolding, while schools and clinics concentrate on first aid and firefighting. The right mix always starts with a risk assessment of the specific site." },
      { q: "How many SHE Reps does my Mthatha business need?", a: "A workplace with more than 20 employees must appoint representatives in writing. The minimum is one per 100 employees in shops and offices, and one per 50 employees in other workplaces. The appointment has to happen within four months of passing 20 employees." },
      { q: "Is safety training available on site in Mthatha?", a: "Yes. RSTL Centre delivers courses at its Mthatha centre, on site at the client's premises, or online where the course has no practical component. Machine and practical courses have to be delivered in person, and machine operator courses such as forklift and TLB are delivered in Johannesburg and Midrand only. Working at heights and the other practical courses run at the Mthatha centre or on site." },
      { q: "Where can Mthatha employers do forklift or machine operator training?", a: "Machine operator courses are delivered in Johannesburg and Midrand only — at our Midrand centre or on site in the Johannesburg/Midrand area. They are not offered at our Durban, Mthatha or Nelspruit centres, because the machines and the assessor are based in Gauteng. A Mthatha employer books those operators onto a Midrand class; every other course in the catalogue runs at the Mthatha branch." },
      { q: "How much does safety training cost in Mthatha?", a: "RSTL Centre publishes its prices. The one day SHE Rep course is R600, First Aid Level 1, 2 or 3 is R650 each, Working at Heights, Fall Protection Planning and both scaffolding courses are R700 each, and the ten day Safety Officer Skills Programme is R7,900." },
      { q: "Do municipal tenders require accredited training?", a: "OR Tambo District Municipality requires accreditation letters as a mandatory condition on its training quotations. Buyers should verify a provider's accreditation before booking, and RSTL Centre states its accreditation on its course pages." },
      { q: "How soon can staff be trained?", a: "RSTL Centre runs daily classes with no waiting period, Monday to Friday from 08:00 to 16:30, with Saturday classes by arrangement. Booking is by email through the contact page, and a team can usually be placed quickly." },
      { q: "Which courses matter for contractors on the N2 Wild Coast Road?", a: "Working at Heights, Fall Protection Planning, Scaffolding Erector and Scaffolding Inspector are the courses main contractors ask for. Subcontractors also need a documented training plan, because the district's civil tenders require a quarterly training needs analysis." },
    ],
    closingHeading: "Book your Mthatha safety training",
    courseLinks: [
      { href: "/courses/working-at-heights", label: "Working at Heights" },
      { href: "/courses/scaffolding-erector", label: "scaffolding erector" },
      { href: "/courses/first-aid-level-1", label: "first aid cover" },
      { href: "/courses/ohs-act", label: "OHS Act course" },
      { href: "/courses/chain-saw-operator", label: "chain saw operator training" },
      { href: "/courses/health-and-safety-representative", label: "SHE Rep course" },
    ],
  },
  {
    slug: "traffic-safety-officer-training-roadworks-teams",
    title: "Traffic Safety Officer Training for Roadworks Teams",
    metaTitle: "Traffic Safety Officer Training for Roadworks Teams",
    metaDescription: "Traffic safety officer training for roadworks teams: what the course covers, how the role differs from a flagman, the three-day cost, and how to book your crew.",
    primaryKeyword: "traffic safety officer course",
    secondaryKeywords: ["traffic safety officer training", "roadworks traffic management", "flagman training", "roadworks safety"],
    category: "Business",
    date: "2026-12-27",
    readMinutes: 7,
    excerpt: "A traffic safety officer course equips your roadworks team to plan, set up and control traffic so the crew and the public stay safe on a live road.",
    intro: [
      "A traffic safety officer course prepares your roadworks team to plan, set up and control traffic through a work site so that both the crew and the public stay safe. On any road, the biggest risk to your team is a vehicle that does not know what the site is doing. When an employer books this training, the aim is a site where the layout, the signage and the control points are managed by someone trained to do it. This guide covers the role, the course and how to book.",
    ],
    closing: [
    ],
    sections: [
      {
        heading: "What is a traffic safety officer course?",
        paragraphs: [
          "It is training that equips a person to manage traffic on and around a roadworks site. The course covers traffic management planning, the placement of signs and devices, the control of vehicles and pedestrians, and the legal duties that apply when your team works in or near a live road.",
          "The role sits with the employer as much as the individual. When your team works on a public road, you carry a duty to protect both your workers and the road users passing them. A trained officer is how that duty is turned into a plan, and a plan is what an inspector or a client will ask to see.",
        ],
      },
      {
        heading: "Why does a traffic safety officer matter on a roadworks site?",
        paragraphs: [
          "On a roadworks site the traffic is the hazard, and it does not stop for your team. A trained traffic safety officer plans the layout before work starts, positions the signs and barriers correctly, and adjusts the arrangement as the work moves along the road.",
          "That planning is what keeps a vehicle out of the workspace. Most serious roadworks incidents involve a moving vehicle entering an area the crew believed was protected. The protection only holds if the layout is designed for the speed and volume of the road, and reviewed as the work progresses.",
          "A traffic safety officer also manages the human side: briefing the crew on the layout, checking that devices are still in place through the day, and closing the site down safely when the shift ends.",
        ],
      },
      {
        heading: "What does the traffic safety officer course cover?",
        paragraphs: [
          "The traffic safety officer course covers how to plan a traffic management scheme for a work site, how to position signs, cones and barriers, how to control vehicles and pedestrians, and the legal duties that apply to work on or near a road.",
          "Content typically runs through the following areas:",
          "Teams that also place permanent markings benefit from [road signage and markings training](/courses/road-signage-and-markings), and crews building the road surface often pair this with [roadworks training](/courses/roadworks).",
        ],
        list: [
          "Traffic management planning for the road, the speed and the volume.",
          "Signage, delineation and the correct spacing of devices.",
          "Stop and go control, and managing a single lane under traffic.",
          "Protecting pedestrians, cyclists and access to properties.",
          "Managing plant movements in and out of the site.",
          "Record keeping for the traffic management plan.",
        ],
      },
      {
        heading: "What is the difference between a traffic safety officer and a flagman?",
        paragraphs: [
          "A traffic safety officer plans and manages the whole traffic management scheme for a site, while a flagman controls traffic at a single point under direction. The officer designs the layout and monitors it through the day; the flagman holds and releases traffic at one position. The table below sets out the difference.",
          "Both roles matter, and a roadworks team usually needs both. See the [flagman course](/courses/flagman) for the shorter control role, or the [traffic safety officer course](/courses/traffic-safety-officer) for the planning role.",
        ],
        table: {"head": ["Aspect", "Traffic safety officer", "Flagman"], "rows": [["Main job", "Plans and manages the traffic scheme for the site", "Controls traffic at a single point"], ["Scope", "The whole site, for the duration of the work", "One position, at one time"], ["Typical duty", "Designs the layout, places devices, monitors and adjusts", "Holds and releases traffic, warns of movements"], ["Training", "Traffic safety officer course, R2,800, three days", "Flagman training, quoted per group"]]},
      },
      {
        heading: "How long does the course take and what does it cost?",
        paragraphs: [
          "The traffic safety officer course runs for three days at a cost of R2,800 per delegate. That covers the planning and control content a roadworks team needs. Flagman training is shorter and is quoted per group, and group rates on any course are negotiable for larger bookings.",
          "For an employer, the three days are an investment in the plan rather than a formality. A team that has done the training sets up faster, argues less about where the signs go, and produces the paperwork that clients and inspectors expect to see.",
        ],
      },
      {
        heading: "Why does this matter for municipal and provincial tenders?",
        paragraphs: [
          "Municipalities and provincial roads departments let substantial roadworks contracts, and they set traffic management as a condition of the work. A contractor bidding for that work needs trained people on the team, because the tender and the site inspection both look for evidence that traffic can be managed safely.",
          "Sending a supervisor and a couple of team members on the course gives you named people who can draw up and run the scheme. For a contractor regularly working for public clients, that is a routine part of being able to bid at all.",
        ],
      },
      {
        heading: "Booking training for your roadworks team",
        paragraphs: [
          "If your team is setting up traffic control without a trained officer behind the plan, the fix is a booking rather than a wider coning-off zone. RSTL Centre runs traffic safety officer training at its centres in Midrand, Durban and Mthatha, or on site at your premises anywhere in the country. Group rates are negotiable.",
          "See the [traffic safety officer course](/courses/traffic-safety-officer) page for detail, or [contact us](/contact) to request a quote for your team.",
        ],
      },
    ],
    faqs: [
      { q: "What is a traffic safety officer?", a: "A traffic safety officer is a trained person who plans and manages traffic on and around a roadworks site. The role covers the layout, the signage and devices, the control of vehicles and pedestrians, and the records that show the scheme was run properly." },
      { q: "How long is the traffic safety officer course?", a: "The course runs for three days. That time covers traffic management planning, device placement, stop and go control, and the legal duties that apply to work on or near a live road, so a delegate leaves able to run a scheme." },
      { q: "How much does the traffic safety officer course cost?", a: "The traffic safety officer course costs R2,800 per delegate for the three days. Flagman training is shorter and is quoted per group. Group rates on any course are negotiable for larger bookings, so request a quote for your team." },
      { q: "What is the difference between a traffic safety officer and a flagman?", a: "A traffic safety officer plans and manages the whole traffic scheme for a site, while a flagman controls traffic at a single point under direction. The officer designs and monitors the layout; the flagman holds and releases traffic at one position." },
      { q: "Is traffic safety officer training required for municipal tenders?", a: "Public clients set traffic management as a condition of roadworks contracts, and both the tender and the site inspection look for trained people. Having named, trained officers on the team is a routine part of being able to bid for that work." },
      { q: "Can the training be delivered on site for our team?", a: "Yes. RSTL Centre delivers on site at your premises, at its centres in Midrand, Durban and Mthatha, or online. On site delivery lets you train a whole roadworks team in one visit, and group rates are negotiable for larger bookings." },
      { q: "Do we need flagmen as well as a traffic safety officer?", a: "Usually, yes. The officer plans and manages the scheme, and the flagmen operate the control points within it. A roadworks team is generally strongest when the officer and the flagmen are all trained to the same standard and understand each other's role." },
    ],
    closingHeading: "",
    courseLinks: [
      { href: "/courses/road-signage-and-markings", label: "road signage and markings training" },
      { href: "/courses/roadworks", label: "roadworks training" },
      { href: "/courses/flagman", label: "flagman course" },
      { href: "/courses/traffic-safety-officer", label: "traffic safety officer course" },
    ],
  },
  {
    slug: "ladder-inspector-training-employer-guide",
    title: "Ladder Inspector Training: An Employer Guide to Ladder Safety",
    metaTitle: "Ladder Inspector Training: An Employer Guide",
    metaDescription: "Ladder inspector training for employers: why ladders cause so many falls, what the employer inspection duty requires, the checklist, and how to book your team.",
    primaryKeyword: "ladder inspector training",
    secondaryKeywords: ["ladder inspection training", "ladder safety course", "ladder inspection checklist", "working at heights"],
    category: "Business",
    date: "2026-12-27",
    readMinutes: 7,
    excerpt: "Ladder inspector training gives one of your team the competence to check every ladder, record the result and take unsafe equipment out of service.",
    intro: [
      "Ladder inspector training gives one of your team the competence to inspect ladders and step ladders and to decide whether each one is safe to use. Ladders cause a large share of the falls that happen at low height, and most of those incidents are preventable. When an employer books ladder inspector training, the aim is a simple one: a named person who checks the equipment, records the result and takes the unsafe ladder out of service. This guide covers the duty, the course and how to book.",
    ],
    closing: [
    ],
    sections: [
      {
        heading: "What is ladder inspector training?",
        paragraphs: [
          "It is training that equips a person to inspect ladders and step ladders against a defined checklist and to judge whether each item is fit for use. The course covers the common defects, the inspection routine and the records that show your business has managed the equipment it issues.",
          "It is a short course, and that is part of the point. A single trained inspector can keep a whole store of ladders in a known condition, which is far more practical than expecting every user to make a confident judgement on the spot.",
        ],
      },
      {
        heading: "Why are ladders such a common height risk?",
        paragraphs: [
          "Ladders are involved in a large share of workplace falls because they are used so often and treated as simple. A short climb feels low risk, so the ladder is not checked, not footed, not secured and not set at the right angle. Most of those falls start with a defect or a habit that inspection would catch.",
          "The equipment makes it worse. Ladders live on the back of a bakkie, in a workshop corner or against a wall, and they take knocks that are easy to miss. A bent stile, a missing non-slip foot or a rung that has started to crack all weaken the ladder before anyone notices.",
          "That is why the risk is high even though the work feels routine. The height is low, but the frequency is high, and the same faults appear across every industry where a ladder is used.",
        ],
      },
      {
        heading: "What does the employer inspection duty require?",
        paragraphs: [
          "The OHS Act 85 of 1993 places a general duty on employers to provide and maintain safe equipment, and the General Safety Regulations deal with the use of ladders. In practice that means your business must ensure ladders are inspected, fit for the job and used by people who know how to use them.",
          "The duty sits with you as the employer, not with the person at the top of the ladder. If a business issues ladders to teams, it must be able to show that the equipment was checked and that someone competent made the call on whether it was safe to use.",
          "A trained inspector is the practical way to meet that duty. They work to a fixed checklist rather than memory, and they produce a record for each ladder, which is exactly what a safety file or an inspector will look for.",
        ],
      },
      {
        heading: "What does the ladder inspector course cover?",
        paragraphs: [
          "The ladder inspector course covers how to inspect a ladder against a checklist, the defects that put a ladder out of service, the difference between a user check and a formal inspection, and the records an employer should keep for each ladder.",
          "Content typically runs through the following areas:",
          "Crews who work at height regularly benefit from [working at heights training](/courses/working-at-heights), and the [fall arrest techniques course](/courses/fall-arrest-techniques) covers the equipment that takes over where a ladder stops.",
        ],
        list: [
          "The parts of a ladder and step ladder, and how each one fails.",
          "The defects that take a ladder out of service straight away.",
          "User checks before use against a formal, documented inspection.",
          "Setting up safely: angle, footing and securing the top.",
          "Tagging, quarantining and disposing of unsafe equipment.",
          "The inspection record an employer should keep for each ladder.",
        ],
      },
      {
        heading: "What should a ladder inspection checklist include?",
        paragraphs: [
          "A usable checklist is short, visible and hard to skip. It should cover the parts of the ladder that actually fail: the stiles, the rungs and steps, the feet, the locking mechanism on a step ladder, and the labels that show the load rating. The table below is a starting point.",
        ],
        table: {"head": ["Check", "What to look for"], "rows": [["Stiles and rails", "Cracks, bends and corrosion"], ["Rungs and steps", "Loose, worn, missing or bent rungs"], ["Feet", "Missing, worn or damaged non-slip feet"], ["Locking mechanism", "Step ladders that do not lock open securely"], ["Labels", "Load rating and warning labels still legible"], ["General condition", "Clean, dry and free of oil or paint build-up"]]},
      },
      {
        heading: "How often should ladders be inspected?",
        paragraphs: [
          "The law does not set a fixed inspection period for ladders, so do not treat any number as a legal requirement. Good practice is a check by the user before each use, plus a documented inspection at intervals your own risk assessment sets, and an immediate inspection after any incident, repair or long period in storage.",
          "The interval is a decision for your business, based on how often the ladder is used and where it is kept. What matters is that the interval is written down, that the inspection is recorded, and that a ladder is removed from service the moment it fails a check.",
        ],
      },
      {
        heading: "Booking training for your team",
        paragraphs: [
          "If your ladders are issued without a named inspector behind them, the fix is a booking rather than a taller risk register. RSTL Centre runs ladder inspector training at its centres in Midrand, Durban and Mthatha, or on site at your premises anywhere in the country. Group rates are negotiable.",
          "See the [ladder inspector course](/courses/ladder-inspector) page for detail, or [contact us](/contact) to request a quote for your team.",
        ],
      },
    ],
    faqs: [
      { q: "What is ladder inspector training?", a: "It is training that equips a person to inspect ladders and step ladders against a checklist and judge whether each item is fit for use. It covers the common defects, the inspection routine and the records an employer should keep." },
      { q: "How much does the ladder inspector course cost?", a: "The ladder inspector course costs R700 per delegate. It is a short course, and group rates are negotiable for larger bookings, so request a quote if you are sending several people." },
      { q: "Is ladder inspection a legal requirement?", a: "The OHS Act 85 of 1993 places a general duty on employers to provide and maintain safe equipment, and the General Safety Regulations deal with ladder use. That means your business must ensure ladders are inspected, fit for purpose and used safely." },
      { q: "How often must ladders be inspected by law?", a: "The law does not set a fixed inspection period for ladders, so no specific number is a legal requirement. Good practice is a check by the user before each use, plus a documented inspection at intervals your own risk assessment sets." },
      { q: "What defects take a ladder out of service?", a: "Cracks, bends or corrosion in the stiles, loose or missing rungs, missing or worn non-slip feet, and a step ladder locking mechanism that will not hold open safely. Any one of these means the ladder should be removed from use at once." },
      { q: "Who should attend the ladder inspector course?", a: "The person your business makes responsible for issuing and checking ladders, usually a storekeeper, a supervisor or a safety officer. One trained inspector can keep a whole store of ladders in a known, documented condition." },
      { q: "Does ladder inspector training replace working at heights training?", a: "No. Ladder inspector training covers the inspection and condition of the equipment. Working at heights training covers how the work itself is planned, controlled and carried out safely, and the two are usually booked together." },
    ],
    closingHeading: "",
    courseLinks: [
      { href: "/courses/working-at-heights", label: "working at heights training" },
      { href: "/courses/fall-arrest-techniques", label: "fall arrest techniques course" },
      { href: "/courses/ladder-inspector", label: "ladder inspector course" },
    ],
  },
  {
    slug: "water-tanker-operator-training",
    title: "Water Tanker Operator Training for Construction and Municipal Teams",
    metaTitle: "Water Tanker Operator Training for Employers",
    metaDescription: "Water tanker operator training for construction and municipal teams: who must be trained, what the law expects, and how to book a group course for your site.",
    primaryKeyword: "water tanker operator training",
    secondaryKeywords: ["water tanker operator course", "water bowser operator training", "municipal water tanker training", "dust suppression training"],
    category: "Business",
    date: "2026-12-27",
    readMinutes: 7,
    excerpt: "Water tanker operator training for construction and municipal teams, covering who must be trained, what the law expects and how to book a group course.",
    intro: [
      "Water tanker operator training prepares the people who drive and operate water bowsers on construction sites, mines and municipal roads. It is not only about driving the truck. The course covers filling, carting and spray patterns, dust suppression, safe positioning and the daily checks that keep a heavy vehicle roadworthy. For an employer, this training is how you put a competent operator behind the wheel, cut dust and spillage complaints, and show that you took reasonable steps to protect your team and the public.",
    ],
    closing: [
    ],
    sections: [
      {
        heading: "What does water tanker operator training cover?",
        paragraphs: [
          "Water tanker operator training covers the safe operation of a water bowser from the pre-trip inspection through to filling, carting and spraying. It includes load and stability limits, dust suppression technique, spray-bar and water cannon control, safe reversing and positioning, and the site and road rules for a heavy vehicle carrying a moving load.",
          "The practical side of the job is where most incidents start. A partially filled tank shifts its weight as the truck moves, and a driver who has never been shown how that behaves can lose control on a slope or a camber. The course walks through the daily pre-use inspection, the sign-off checks a driver does each morning, and positioning the vehicle so the spray reaches the working face without soaking the wrong people or creating a mud hazard on a public road.",
          "For municipal teams, the same skills sit alongside the duty to keep roads safe. Spraying onto a busy road at the wrong pressure creates a slick surface, so knowing where to set up, how to warn traffic and how to work with a flagman or traffic safety officer keeps the task lawful and reduces the chance of a collision.",
        ],
      },
      {
        heading: "Who must be trained as a water tanker operator?",
        paragraphs: [
          "A water tanker operator must be trained before operating the vehicle on a site. The employer carries the general duty under the OHS Act 85 of 1993 to provide a safe working environment, and the Construction Regulations 2014 require plant to be operated only by a competent person. Any employee who drives, fills or sprays from a bowser sits inside that duty.",
          "Competence here means more than a driver's licence. The licence proves the person can drive a heavy vehicle on a public road. It does not prove that they understand dust suppression, load movement on a construction site, or the way the truck behaves when the tank is half full on uneven ground. Training fills that gap and gives the employer a record to show that the operator was assessed.",
          "This matters most where a site is inspected or where a client audits contractors before allowing them on site. A contractor who cannot produce operator training records for a water bowser often cannot start the dust suppression work at all, no matter how busy the programme is. Building the training into your onboarding removes that block before it costs you a day.",
        ],
      },
      {
        heading: "Why do dusty sites and municipalities need this training?",
        paragraphs: [
          "Dusty sites and municipalities need this training because water carts are the main tool for dust suppression, and an untrained operator can create as many problems as they solve. Over-spraying turns haul roads into mud, under-spraying leaves dust that neighbours and regulators complain about, and both outcomes point straight back to the employer.",
          "Dust is a health and nuisance issue at the same time. Airborne dust settles on workers' lungs and on nearby homes, and residents near quarries, mines and roadworks are quick to raise it with the municipality or the provincial authority. A trained operator understands spray rates, watering frequency and the way wind and vehicle speed change how much water is needed.",
          "Municipal teams also work on public roads, where the audience includes ordinary drivers who never agreed to share space with a water truck. The training gives an operator the discipline to set up safely, manage the spray, and work with the people controlling traffic around the task.",
        ],
      },
      {
        heading: "What does the law require for water tanker operators?",
        paragraphs: [
          "The law requires the employer to keep the vehicle safe and to make sure only a competent, trained person operates it. Under the OHS Act 85 of 1993 the employer must provide and maintain a safe working environment, and the Construction Regulations 2014 add specific duties for plant and for competence on construction sites.",
          "Those duties are general, not a tick-box for one certificate. The employer has to identify the hazards of the task, put controls in place, and make sure the people doing the work are trained and supervised. For a water tanker this means a roadworthy vehicle, a driver who has been trained on the machine, and a plan for dust suppression that matches the site conditions.",
          "The table below shows who in a typical team needs which course. It is a starting point, not a substitute for looking at your own risk assessment.",
        ],
        table: {"head": ["Role", "Why the training applies", "Course to book"], "rows": [["Water tanker driver", "Operates the bowser, manages the load, controls the spray", "Water tanker operator"], ["Site supervisor", "Assigns the task and checks operator competence", "Construction supervisor"], ["Plant and TLB operators", "Shared dust suppression and reversing duties on site", "TLB operator"], ["Municipal roads crew", "Dust suppression on public roads with live traffic", "Water tanker operator"]]},
      },
      {
        heading: "How much does water tanker operator training cost for your team?",
        paragraphs: [
          "Water tanker operator training is quoted per booking, because group sizes and delivery change the price. RSTL Centre publishes group rates that are negotiable, runs daily classes with no waiting period, and delivers in Johannesburg and Midrand only, at our Midrand centre or on site in the Johannesburg/Midrand area. For a firm figure for your team, request a quote and we will price the delivery that suits you.",
          "The related TLB operator course is listed at R1,500, which gives you a useful comparison point for plant-operator training in the same family. Where a team needs more than one course, combining them into a single booking usually works out cheaper than sending people one at a time.",
          "If dust suppression is only one part of a larger programme, it is worth mapping the whole team at once. The [TLB operator course](/courses/tlb-operator) and the water tanker course often sit next to each other on the same site, and booking them together saves time.",
        ],
      },
      {
        heading: "How do you book water tanker operator training for your team?",
        paragraphs: [
          "You book water tanker operator training by contacting RSTL Centre with the number of operators, the site location and the dates you have in mind. Machine operator courses run in Johannesburg and Midrand only, at our Midrand centre or on site in the Johannesburg/Midrand area, so the booking can follow your programme rather than the other way round.",
          "Bring the basics to the conversation: how many operators need training, whether it is on site or at a centre, and whether the work is construction, mining or municipal roads. That is enough for the team to shape a quote and suggest a delivery window.",
          "The full catalogue runs to 94 courses, so it is worth checking what else your team needs while you are arranging this one. See the [water tanker operator course](/courses/water-tanker-operator) page for the outline, and the [OHS Act course](/courses/ohs-act) if you want supervisors grounded in the duties behind the task.",
        ],
      },
      {
        heading: "Request a quote for your water tanker operator team",
        paragraphs: [
          "Dust suppression is a daily duty on most sites, and the operator behind the wheel carries it. RSTL Centre trains those operators at our Midrand centre or on site in the Johannesburg/Midrand area, so you can build a competent team without taking people off the programme for long. Start with the [water tanker operator course](/courses/water-tanker-operator), then send your numbers and dates through the [contact page](/contact) for a quote.",
          "RSTL Centre delivers accredited health and safety, technical and operator training for South African companies at Midrand, Durban, Mthatha and Nelspruit, and on site nationally. Machine operator courses are delivered in Johannesburg and Midrand only. Group rates are negotiable and classes run daily with no waiting period.",
        ],
      },
    ],
    faqs: [
      { q: "Is water tanker operator training a legal requirement?", a: "The employer must ensure plant is operated only by a competent person, and untrained operation is hard to defend as competent. The training is how you evidence that competence. The duty to provide a safe working environment under the OHS Act 85 of 1993 applies to the task whether or not a specific certificate is named." },
      { q: "Who should attend a water tanker operator course?", a: "Anyone who drives, fills or sprays from a water bowser, plus the supervisor who assigns the task and checks the work. In larger teams, plant operators who share dust suppression duties also benefit. The rule is simple: if the person operates the vehicle, they should be trained and assessed before doing so." },
      { q: "How long does the course take?", a: "Most operator courses run for a full day, and the water tanker outline is delivered the same way, from the pre-trip inspection to the practical spray work. Exact timing depends on the number of operators and whether it is delivered on site or at a centre. Request a quote and the team will confirm the schedule." },
      { q: "Can the training be delivered on our site?", a: "Yes, within Johannesburg and Midrand. Water tanker operator training runs at our Midrand centre or on site in the Johannesburg/Midrand area, not at the Durban, Mthatha or Nelspruit centres. On-site delivery suits teams that need to keep people near the work, and it lets the trainer use your actual vehicles and working conditions. Group rates are negotiable." },
      { q: "What is the difference between a water tanker operator and a TLB operator?", a: "A water tanker operator drives a bowser and manages dust suppression, load movement and spray control on site or on public roads. A TLB operator runs a combined loader, backhoe and digger. They are separate courses, and many construction teams need both, which is why the two are often booked together." },
      { q: "Does dust suppression fall under health and safety law?", a: "Dust that affects workers or the public is a health matter, and the employer has a duty to control it. Water carts are the usual control, and an operator who applies water properly reduces both the health risk and the nuisance complaints. Poor spray control can create new hazards such as mud or slick roads." },
      { q: "How do we get a price for our team?", a: "Contact RSTL Centre with the number of operators, the location and your preferred dates. Group rates are negotiable and daily classes mean there is no waiting period. The team will confirm the price and the delivery option, whether that is a centre or your own site." },
    ],
    closingHeading: "",
    courseLinks: [
      { href: "/courses/tlb-operator", label: "TLB operator course" },
      { href: "/courses/water-tanker-operator", label: "water tanker operator course" },
      { href: "/courses/ohs-act", label: "OHS Act course" },
    ],
  },
  {
    slug: "formwork-and-steel-fixing-training",
    title: "Formwork and Steel Fixing Training for Contractors",
    metaTitle: "Formwork and Steel Fixing Training for Contractors",
    metaDescription: "Formwork and steel fixing training for contractors: who needs it, what the Construction Regulations require, and how to book group courses for your crews.",
    primaryKeyword: "formwork and steel fixing training",
    secondaryKeywords: ["formwork training", "steel fixing course", "reinforcement training", "concrete construction training"],
    category: "Business",
    date: "2026-12-27",
    readMinutes: 7,
    excerpt: "Formwork and steel fixing training for contractors, covering who needs it, what the Construction Regulations require and how to book group courses for your crews.",
    intro: [
      "Formwork and steel fixing training gives contractors the two skills that carry almost every concrete structure: the carpenters who build and strip the moulds, and the fixers who place and tie the reinforcement. For a contractor, the training is how you put competent hands on the deck, cut the risk of a formwork collapse, and show a client or an inspector that your team was assessed. It is booked for teams, not one person at a time.",
    ],
    closing: [
      "Concrete work depends on the form holding and the steel sitting right, and both depend on a trained crew. RSTL Centre trains formwork carpenters, steel fixers and the supervisors who check their work, at its centres and on your site. Start with the [formwork course](/courses/formwork) and the [steel fixing course](/courses/steel-fixing), then send your numbers and dates through the [contact page](/contact) for a group quote.",
      "RSTL Centre delivers accredited health and safety, technical and operator training for South African companies at Midrand, Durban and Mthatha, and on site nationally. Group rates are negotiable and classes run daily with no waiting period.",
    ],
    sections: [
      {
        heading: "What is formwork and steel fixing training?",
        paragraphs: [
          "Formwork and steel fixing training covers the two trades that support concrete work. Formwork training deals with building, bracing, striking and inspecting the moulds that shape concrete. Steel fixing training deals with cutting, bending, placing and tying the reinforcement steel. Both focus on the safety and quality duties a contractor must meet on site.",
          "The formwork side is about more than carpentry. A form is a temporary structure that carries the full weight of wet concrete until it cures, and it has to be propped, braced and checked before the pour starts. A form that is under-braced or overloaded can fail while workers are underneath it. The course teaches the sequence that keeps the structure sound and the people clear.",
          "The steel fixing side is about the reinforcement cage that gives concrete its strength in tension. The bar has to be the right size, in the right place, at the right spacing, and tied so it stays put while the concrete is placed. Getting the cover and spacing wrong is a quality problem. Getting the standing and the handling wrong is a safety problem.",
        ],
      },
      {
        heading: "Who needs formwork and steel fixing training?",
        paragraphs: [
          "Anyone who builds, braces or strikes formwork, and anyone who cuts, bends, places or ties reinforcement, needs this training. That includes formwork carpenters, steel fixers, and the site supervisors who check their work. The Construction Regulations 2014 make competence a legal duty for the people doing the task, so the training backs up the appointment.",
          "Contractors across KwaZulu-Natal and nationally book these courses because the skills travel with the crew. A team that has been trained on one site can be moved to the next with the competence already in place, and the supervisor has records to show a client during pre-qualification. That paperwork often decides whether a contractor gets onto a site at all.",
          "The larger the structure, the more the training matters. On a multi-storey pour, several trades depend on the formwork holding and the steel sitting correctly. A weak link anywhere in that chain is a risk to everyone on the deck, not only to the person who made the mistake.",
        ],
      },
      {
        heading: "What do the Construction Regulations require for formwork?",
        paragraphs: [
          "The Construction Regulations 2014 require that formwork and its supports are designed, erected, braced and struck under the supervision of a competent person, and that the structure is inspected before and during the pour. A contractor must be able to show that the people carrying out this work are trained and that the temporary works are checked.",
          "Temporary works sit at the centre of this duty. Formwork is a temporary structure, and the regulations treat it as one that needs proper design and a responsible appointment. Before a pour, the supporting structure should be looked at by someone who understands load paths, so that props and braces are where the design says they should be.",
          "Steel fixing carries its own duties. Reinforcement has to be stored, cut and placed so that it cannot topple onto workers, and the reinforcement cage has to be stable while people are working inside it. A competent supervisor who has been trained on the task is how a contractor keeps both the quality and the safety side under control.",
        ],
      },
      {
        heading: "What is the difference between formwork and steel fixing?",
        paragraphs: [
          "Formwork training is about the mould that shapes concrete, and steel fixing training is about the reinforcement that strengthens it. They are separate trades with separate skills, though they meet on every concrete pour. A crew often needs both, which is why contractors book them as a pair rather than in isolation.",
          "The table below sets out the main crews on a concrete job and the course that closes the gap for each.",
        ],
        table: {"head": ["Crew", "Skill gap this fills", "Course"], "rows": [["Formwork carpenters", "Building, bracing and striking moulds safely", "Formwork"], ["Steel fixers", "Cutting, placing and tying reinforcement", "Steel fixing"], ["Concrete hands", "Placing, compacting and finishing concrete", "Concrete works"], ["Site supervisors", "Checking temporary works competence", "Construction supervisor"]]},
      },
      {
        heading: "How much does formwork and steel fixing training cost?",
        paragraphs: [
          "The formwork course is listed at R2,500 and the steel fixing course at R3,800. RSTL Centre publishes group rates that are negotiable, runs daily classes with no waiting period, and delivers at its centres or on your site. Where a crew needs both courses, booking them together is the practical way to cover the trades.",
          "Those figures are course prices, not a total project cost, and the final booking depends on how many people you send and where the training is delivered. For a firm price for your team, request a quote with the numbers and the site location and the team will shape the delivery around your programme.",
          "If the work continues into concrete placement, the [concrete works course](/courses/concrete-works) sits alongside these two and covers the pour itself.",
        ],
      },
      {
        heading: "How do contractors book formwork and steel fixing training for a team?",
        paragraphs: [
          "Contractors book these courses by contacting RSTL Centre with the number of people, the site location and the dates. RSTL Centre trains at Midrand, Durban and Mthatha and delivers on site nationally, so a crew in KwaZulu-Natal or anywhere else can be trained without losing days to travel.",
          "Bring three things to the booking: how many formwork carpenters and how many steel fixers you need trained, whether it is on site or at a centre, and the window in your programme when the crew can be released. That is enough for the team to confirm a price and a date, and daily classes mean you are not waiting for an intake to fill.",
          "The full catalogue holds 94 courses, so it is worth checking what else the crew needs while you are arranging this one. See the [formwork course](/courses/formwork) and the [steel fixing course](/courses/steel-fixing) pages for the outlines, then send the details through the [contact page](/contact).",
        ],
      },
    ],
    faqs: [
      { q: "Is formwork and steel fixing training a legal requirement?", a: "The Construction Regulations 2014 require formwork to be erected, braced and struck under a competent person, and reinforcement work to be carried out safely. The training is how a contractor evidences that competence. The duty applies to the task regardless of whether a single named certificate is specified for it." },
      { q: "Who should attend a formwork course?", a: "Anyone who builds, braces, inspects or strikes formwork, plus the supervisors who check the work before a pour. Formwork carpenters are the core group, but site supervisors benefit because they sign off the temporary works. If a person is responsible for the form holding, they should be trained." },
      { q: "Who should attend a steel fixing course?", a: "Anyone who cuts, bends, places or ties reinforcement steel, and the supervisor who checks spacing, cover and stability. Steel fixing is a recognised trade, so the course suits both new fixers and experienced hands who need their competence recorded. The cage has to be safe to work in as well as correctly placed." },
      { q: "What is the difference between formwork and steel fixing?", a: "Formwork is the mould that shapes the concrete and carries its weight while it cures. Steel fixing is the reinforcement cage that gives the finished concrete its tensile strength. They are separate trades, taught on separate courses, though they meet on every pour and are often booked together by the same crew." },
      { q: "How much do the courses cost?", a: "The formwork course is R2,500 and the steel fixing course is R3,800. Group rates are negotiable and daily classes mean there is no waiting period. The final booking depends on the number of people and the delivery location, so request a quote for a firm figure for your team." },
      { q: "Can the training be done on our site?", a: "Yes. RSTL Centre delivers at its Midrand, Durban and Mthatha centres and on site nationally. On-site delivery suits contractors who need the crew near the work and want the trainer to use the actual conditions. Group rates are negotiable, and the schedule can follow your programme." },
      { q: "Do supervisors also need this training?", a: "Supervisors who check formwork or reinforcement should understand the task well enough to judge it. Many contractors send a supervisor on the same course so the sign-off is grounded in the work. The [construction supervisor course](/courses/construction-supervisor) is a useful companion for the broader site duties." },
    ],
    closingHeading: "Book formwork and steel fixing training for your crews",
    courseLinks: [
      { href: "/courses/concrete-works", label: "concrete works course" },
      { href: "/courses/formwork", label: "formwork course" },
      { href: "/courses/steel-fixing", label: "steel fixing course" },
      { href: "/courses/construction-supervisor", label: "construction supervisor course" },
    ],
  },
  {
    slug: "first-aid-regulations-for-employers",
    title: "First Aid Regulations for Employers in South Africa: What the Law Requires",
    metaTitle: "First Aid Regulations for Employers in SA",
    metaDescription: "First aid regulations for employers in South Africa: how many first aiders you need, what to provide, and how to book group training for your team.",
    primaryKeyword: "first aid regulations for employers south africa",
    secondaryKeywords: ["first aid requirements for employers", "how many first aiders do i need", "workplace first aid kit requirements", "first aid training for employees"],
    category: "Business",
    date: "2026-12-27",
    readMinutes: 7,
    excerpt: "The first aid regulations for employers in South Africa, covering the Regulation 3 duty, how many first aiders you need and what each workplace must provide.",
    intro: [
      "Under the first aid regulations for employers in South Africa, every workplace must have first aid available, with trained people and a stocked kit on hand. The duty comes from the General Safety Regulations under the OHS Act 85 of 1993. Understanding what those regulations actually require helps an employer work out how many first aiders to train and what to put in the kit, without guessing or over-spending.",
    ],
    closing: [
      "First aid provision is a legal duty, and the people who carry it are your team. RSTL Centre trains first aiders at its centres and on your site, so you can build the cover the regulations expect without pulling people off the job for long. Start with the [First Aid Level 1 course](/courses/first-aid-level-1), then send your numbers and dates through the [contact page](/contact) for a group quote.",
      "RSTL Centre delivers accredited health and safety, technical and operator training for South African companies at Midrand, Durban and Mthatha, and on site nationally. Group rates are negotiable and classes run daily with no waiting period.",
    ],
    sections: [
      {
        heading: "What do the first aid regulations require of employers?",
        paragraphs: [
          "The General Safety Regulations require an employer to make first aid provision at the workplace. That means at least one trained first aider available, a first aid kit that is stocked and accessible, and, where the workforce is large, enough trained people to cover shifts and absences. The duty is ongoing, not a one-off purchase.",
          "The regulation is short, and that is the point. It places the duty on the employer rather than naming a single form or brand, so the employer has to look at the actual workplace and decide what first aid means there. A small office and a busy construction site can fall under the same regulation and still need very different provision.",
          "What matters is that the provision matches the risk. The employer should be able to show why the number of first aiders and the contents of the kit suit the work being done. That reasoning is what stands up if an inspector asks, or if something goes wrong and the response is reviewed afterwards.",
        ],
      },
      {
        heading: "How many first aiders does a workplace need?",
        paragraphs: [
          "The General Safety Regulations require at least one first aider to be available, and the amended guidance sets that as one first aider for every group of up to 50 employees. Shops and offices are treated more lightly, at one for every 100. Employers should check the current scope against their own headcount and shift pattern.",
          "The count is not only about how many people work there. It is about how many are on site at one time, across how many shifts, and how far away the nearest help is. A site with three shifts needs cover on each shift, not one first aider somewhere in the building during the day.",
          "The table below shows how the requirement tends to fall in practice, as a starting point to check against your own risk assessment.",
        ],
        table: {"head": ["Workplace", "Indicative first aider requirement"], "rows": [["General workplace", "One trained first aider for every group of up to 50 employees"], ["Shop or office", "One trained first aider for every 100 employees"], ["Multi-shift operation", "Enough first aiders to cover every shift and absence"], ["Higher-risk site", "Extra cover matched to the findings of the risk assessment"]]},
      },
      {
        heading: "What must an employer provide for first aid?",
        paragraphs: [
          "An employer must provide a stocked first aid kit, trained first aiders and clear access to both. The kit has to be kept up to date and placed where it can be reached quickly, and the first aiders must be identifiable so that people know who to call. Signage and a known procedure complete the basic provision.",
          "The kit is the easy part to buy and the easy part to neglect. Items expire, get used, and are not replaced. Someone in the business should own the kit and check it on a set cycle, so that bandages and dressings are there when they are needed rather than after the fact.",
          "Trained people are the part that takes planning. First aiders move on, go on leave and change shifts, so the employer has to keep the number topped up. Booking training for a small group, rather than one person, is how most businesses keep cover in place across the year.",
        ],
      },
      {
        heading: "Does a first aid certificate expire?",
        paragraphs: [
          "The law does not fix a first aid certificate validity period, so there is no single legal expiry date to quote. The three year cycle many providers use is a convention, not a statutory rule. Employers should treat refresher training as good practice and check their own needs rather than relying on one number.",
          "Because there is no fixed legal period, the practical question becomes what your workplace and your clients expect. Many contractors and corporate clients ask for current first aid certificates as part of pre-qualification, and those clients often set their own refresh cycle. Planning refreshers around those expectations keeps your team and your paperwork in step.",
          "The sensible approach is to diarise a refresh well before it lapses in your clients' eyes, and to keep a simple record of who trained, when, and who is due. That record is what you produce when a client or an inspector asks.",
        ],
      },
      {
        heading: "Is first aid training a legal duty under the OHS Act?",
        paragraphs: [
          "First aid provision is a duty under the General Safety Regulations made under the OHS Act 85 of 1993, and it sits alongside the employer's general duty to provide a safe working environment. Training your people is how the employer meets the duty. The [OHS Act course](/courses/ohs-act) covers these employer duties in plain language.",
          "The OHS Act frames the employer's obligations broadly, and the regulations add the detail. First aid is one of those details, and it is not optional. An employer who has no trained first aider and no kit is not meeting the regulation, however small the workplace.",
          "First aid also supports the rest of the safety system. A trained person who can respond in the first minutes of an incident often makes the difference to the outcome, and a workplace that has planned its response is easier to defend than one that improvised.",
        ],
      },
      {
        heading: "How do employers book first aid training for a team?",
        paragraphs: [
          "Employers book first aid training by contacting RSTL Centre with the number of people and the dates that suit the operation. RSTL Centre runs First Aid Level 1, Level 2 and Level 3 at its centres and on site nationally, and the entry course is listed at R650 per person, with group rates negotiable.",
          "First Aid Level 1 suits the people you want to act as your first aiders, while Level 2 and Level 3 go further for supervisors and higher-risk sites. Daily classes with no waiting period mean you can train a group without a long lead time, and on-site delivery keeps the team near the work.",
          "See the [First Aid Level 1 course](/courses/first-aid-level-1) page for the outline, or the [First Aid Level 2 course](/courses/first-aid-level-2) if your supervisors need more depth, then send your numbers through the [contact page](/contact).",
        ],
      },
    ],
    faqs: [
      { q: "How many first aiders must an employer have?", a: "The General Safety Regulations require at least one first aider, and the amended guidance sets one for every group of up to 50 employees. Shops and offices are treated at one for every 100. Check the current scope against your own headcount, shifts and risk assessment rather than relying on a single number." },
      { q: "What must a workplace first aid kit contain?", a: "The kit must be stocked and accessible, with the contents matched to the risks of the work. There is no single prescribed brand, so the employer decides what is needed and keeps it in date. The rule is that the kit should be there, complete and reachable when an injury happens." },
      { q: "Does a first aid certificate have a legal expiry date?", a: "No fixed expiry period is set in law. The three year cycle many providers use is convention, not statute. Employers should still plan refreshers, because clients and pre-qualification checks often expect current certificates. Treat the refresh as good practice and diarise it before it lapses." },
      { q: "Is first aid training a legal requirement?", a: "First aid provision is a duty under the General Safety Regulations made under the OHS Act 85 of 1993. Training your people is how you meet that duty. The employer has to make sure first aid is available, which in practice means trained first aiders and a stocked kit on site." },
      { q: "Who should attend first aid training?", a: "The people you rely on to respond first, plus supervisors and team leaders who are on site across shifts. First Aid Level 1 covers the core skills, while Levels 2 and 3 suit supervisors and higher-risk operations. Training a small group, rather than one person, keeps cover in place." },
      { q: "Can first aid training be done on our premises?", a: "Yes. RSTL Centre delivers at its Midrand, Durban and Mthatha centres and on site nationally. On-site delivery suits employers who want to train a group together without losing travel time, and group rates are negotiable. Daily classes mean there is no waiting period to start." },
      { q: "How much does first aid training cost?", a: "The First Aid Level 1 course is listed at R650 per person. Group rates are negotiable, and the final booking depends on numbers and whether the training is delivered on site or at a centre. Request a quote for a firm figure for your team." },
    ],
    closingHeading: "Book first aid training for your workforce",
    courseLinks: [
      { href: "/courses/ohs-act", label: "OHS Act course" },
      { href: "/courses/first-aid-level-1", label: "First Aid Level 1 course" },
      { href: "/courses/first-aid-level-2", label: "First Aid Level 2 course" },
    ],
  },
  {
    slug: "ohs-act-duties-of-employers",
    title: "OHS Act Duties of Employers: A Plain-Language Guide",
    metaTitle: "OHS Act Duties of Employers: A Simple Guide",
    metaDescription: "OHS Act duties of employers explained in plain language: the section 8 general duty, what it requires on site, the penalties, and how to train your team.",
    primaryKeyword: "ohs act duties of employers",
    secondaryKeywords: ["employer duties occupational health and safety act", "ohs act section 8", "health and safety responsibilities of employers", "ohs act training"],
    category: "Business",
    date: "2026-12-27",
    readMinutes: 7,
    excerpt: "The OHS Act duties of employers in plain language, covering the section 8 general duty, what it requires on site, the penalties and how to train your team.",
    intro: [
      "The OHS Act duties of employers are set out in section 8 of the OHS Act 85 of 1993, and they come down to one idea: provide and maintain a working environment that is safe and without risk to health. The section then lists what that involves in practice, from safe plant to trained staff. This guide translates the language into what a business actually has to do.",
    ],
    closing: [
      "The employer's duties under the OHS Act are broad, but they start with understanding the risks and training the people who face them. RSTL Centre trains management teams on the Act and on risk assessment, at its centres and on your site, so you can build the system the law expects. Start with the [OHS Act course](/courses/ohs-act), then send your numbers and dates through the [contact page](/contact) for a group quote.",
      "RSTL Centre delivers accredited health and safety, technical and operator training for South African companies at Midrand, Durban and Mthatha, and on site nationally. Group rates are negotiable and classes run daily with no waiting period.",
    ],
    sections: [
      {
        heading: "What is the employer's general duty under the OHS Act?",
        paragraphs: [
          "Section 8 of the OHS Act 85 of 1993 sets the general duty. Every employer must provide and maintain a working environment that is safe and without risk to the health of employees. The section then lists specific duties that flow from that, covering plant, systems of work, training, supervision and reporting. The general duty anchors everything else.",
          "The word to notice is maintain. The duty is not met by a once-off clean-up or a single safety file. It is an ongoing obligation to keep the workplace safe as conditions, people and tasks change. Putting up a poster does not meet it. Running a system that keeps risks under control does.",
          "That is why the general duty sits at the front of the Act and the regulations add the detail. The employer is responsible for the whole picture, even where a supervisor or a manager handles part of it in practice. Responsibility does not move down the line just because a task is delegated.",
        ],
      },
      {
        heading: "What are the duties of employers in plain English?",
        paragraphs: [
          "In plain English, the employer must give people equipment that is safe to use, a method of working that is safe, the training and supervision to do the job properly, and a way to raise and record hazards. The employer must also know the risks of the work through a risk assessment and act on what it finds.",
          "The duties in section 8 are broad, but they follow a pattern. The employer has to look at the work, spot the hazards, put controls in place, make sure people are trained to follow them, and keep records that show the system was running. Each of those steps is something an inspector will look for.",
          "The table below puts the main section 8 duties into plain language and shows what each looks like on a real site.",
        ],
        table: {"head": ["Section 8 duty", "In plain English", "What it looks like on site"], "rows": [["Safe plant and machinery", "Equipment must be safe to use", "Maintenance, guarding and inspections"], ["Safe systems of work", "The way work is done must be safe", "Written procedures and permits"], ["Training and supervision", "People must know how to work safely", "Induction, task training and supervision"], ["Reporting and records", "Hazards and incidents must be logged", "Registers, reports and audits"]]},
      },
      {
        heading: "What are the penalties under the OHS Act?",
        paragraphs: [
          "Under the 1993 principal Act, a general offence carries a maximum fine of R50,000 or imprisonment of up to one year, or both. An act causing injury or death carries a maximum fine of R100,000 or imprisonment of up to two years, or both. The OHS Amendment Bill proposes increases but is not yet law.",
          "Those are maximums, and they are set by the principal Act that is still in force. It is worth noting that the Amendment Bill has been discussed for years, and some summaries online quote its proposed figures as if they were already law. Until it is passed, the figures above are the ones that apply.",
          "The penalties are only part of the risk. A workplace injury also brings compensation claims, lost production, damage to reputation, and often a harder time winning contracts that ask for a clean safety record. The cost of poor compliance rarely shows up as a single fine.",
        ],
      },
      {
        heading: "Does the employer have to train employees?",
        paragraphs: [
          "Yes. Training is part of the general duty, because a safe system of work is only safe if the people using it know how. The employer must provide the information, instruction, training and supervision that employees need to do their work without risking their health and safety. That duty is ongoing as tasks change.",
          "Training is not a formality to be ticked off a list. It is how the employer turns a written procedure into a habit on the floor. A risk assessment that nobody understands, or a procedure nobody follows, does not reduce the risk at all.",
          "For managers and supervisors, the training needs to go further, because they are the ones applying the system day to day. Understanding the duties behind the paperwork is what lets a supervisor spot a hazard before it becomes an injury.",
        ],
      },
      {
        heading: "What should employers do first?",
        paragraphs: [
          "Employers should start with a risk assessment, because it tells them where the real hazards are and what controls are needed. From there, the priorities are to put those controls in place, train the people who face the hazards, and set up records that show the system is working. Everything else follows from that.",
          "A risk assessment is not a document to file and forget. It should reflect what the site actually does, and it should be reviewed when the work changes. That is why the HIRA course and the OHS Act course are often booked together: one shows how to find the hazards, and the other sets out the duties that flow from them.",
          "Once the assessment is done, the training plan becomes clear. The people who face a hazard need the training for that hazard, and the supervisors need the training to keep it under control. The [Risk Assessment HIRA course](/courses/risk-assessment-hira) covers how to run an assessment that survives an audit.",
        ],
      },
      {
        heading: "How do employers book OHS Act training for a team?",
        paragraphs: [
          "Employers book OHS Act training by contacting RSTL Centre with the number of people and the dates that suit the operation. The OHS Act course is listed at R650 and the Risk Assessment HIRA course at R700, with group rates negotiable. RSTL Centre runs at its centres and on site nationally, so the booking can follow your programme.",
          "Those two courses are the natural starting point for a management team that needs to understand its duties and then act on them. Daily classes with no waiting period mean you can train a group without a long lead time, and on-site delivery keeps people near the work.",
          "See the [OHS Act course](/courses/ohs-act) page for the outline, then send your numbers and dates through the [contact page](/contact) for a group quote. For managers who carry legal responsibility for site decisions, the [legal liability and compliance course](/courses/legal-liability-and-compliance-training) is a useful companion.",
        ],
      },
    ],
    faqs: [
      { q: "What does section 8 of the OHS Act require?", a: "Section 8 sets the employer's general duty to provide and maintain a working environment that is safe and without risk to health. It then lists specific duties covering safe plant, safe systems of work, training and supervision, and reporting. The general duty is the anchor for the detail in the regulations." },
      { q: "What are the maximum penalties under the OHS Act?", a: "Under the 1993 principal Act, a general offence carries a maximum fine of R50,000 or up to one year in prison, or both. An act causing injury or death carries a maximum fine of R100,000 or up to two years, or both. The OHS Amendment Bill proposes increases but is not yet law." },
      { q: "Must an employer train employees on health and safety?", a: "Yes. Training is part of the general duty, because a safe system of work only works if the people using it know how. The employer must give employees the information, instruction, training and supervision they need. The duty continues as tasks and conditions change over time." },
      { q: "Does the employer have to do a risk assessment?", a: "Yes. Understanding the hazards of the work is how the employer knows what controls and training are needed. A risk assessment should reflect what the site actually does, and it should be reviewed when the work changes. It is the starting point for the rest of the safety system." },
      { q: "Do supervisors and managers need OHS Act training too?", a: "They do, and often more than the people they supervise, because they apply the system day to day. Understanding the employer's duties lets a supervisor spot a hazard and act before it becomes an injury. The OHS Act course covers these duties in plain language for the management team." },
      { q: "What is the difference between the OHS Act and the Amendment Bill?", a: "The OHS Act 85 of 1993 is the law in force, and its penalties are the ones that apply. The OHS Amendment Bill proposes changes, including higher penalties, but it is not yet law. Treat the principal Act as the current position and check for updates before relying on proposed figures." },
      { q: "How much does OHS Act training cost?", a: "The OHS Act course is listed at R650 and the Risk Assessment HIRA course at R700. Group rates are negotiable, and the final booking depends on numbers and whether the training is delivered on site or at a centre. Request a quote for a firm figure for your team." },
    ],
    closingHeading: "Book OHS Act training for your team",
    courseLinks: [
      { href: "/courses/risk-assessment-hira", label: "Risk Assessment HIRA course" },
      { href: "/courses/ohs-act", label: "OHS Act course" },
      { href: "/courses/legal-liability-and-compliance-training", label: "legal liability and compliance course" },
    ],
  },
  {
    slug: "risk-assessment-hira-for-business",
    title: "Risk Assessment (HIRA) for Your Business: How to Run One That Survives an Audit",
    metaTitle: "Risk Assessment (HIRA) for Business: Survive an Audit",
    metaDescription: "How to run a risk assessment (HIRA) that holds up to an audit: the OHS Act duty, the five steps, who to train and what the training costs for a team.",
    primaryKeyword: "risk assessment training for companies",
    secondaryKeywords: ["hira risk assessment", "ohs act risk assessment", "hazard identification training", "workplace risk assessment course"],
    category: "Business",
    date: "2026-12-27",
    readMinutes: 8,
    excerpt: "How to run a risk assessment (HIRA) that survives an audit, from the OHS Act duty to the five steps, who to train and what it costs.",
    intro: [
      "Risk assessment training for companies is what turns a legal duty into a working document rather than a folder nobody opens. Under the OHS Act 85 of 1993, every employer must identify the hazards in its workplace and assess the risk those hazards pose to employees. A HIRA, or hazard identification and risk assessment, is the method that duty is built on. This guide sets out the five steps, who in your team should be trained to run them, and the details an auditor looks for when your file lands on their desk.",
    ],
    closing: [
      "If your risk assessments are out of date or were never written in a form an auditor would accept, the fix is training. The [Risk Assessment HIRA course](/courses/risk-assessment-hira) runs one day at R700 and takes your supervisors through the method step by step. It pairs well with the [OHS Act course](/courses/ohs-act) at R650, which sets out the legal duties behind the assessment. RSTL Centre trains at its Midrand, Durban and Mthatha centres and on site nationally. See the full [course list](/courses) or [contact us](/contact) to request a quote for your team.",
    ],
    sections: [
      {
        heading: "Why does the OHS Act require a risk assessment?",
        paragraphs: [
          "The OHS Act 85 of 1993 places a general duty on every employer to provide a working environment that is safe and without risk to health. To meet that duty you first have to know what the hazards are. A risk assessment is how the Act's general duty becomes specific, written and reviewable for your site, your tasks and your people.",
        ],
      },
      {
        heading: "What is the HIRA method?",
        paragraphs: [
          "HIRA stands for hazard identification and risk assessment. It is a structured way to find the hazards in a task or area, work out how likely each one is to cause harm, judge how serious that harm could be, and then set controls in a fixed order of priority. The result is a dated, owned document rather than a one off conversation.",
        ],
      },
      {
        heading: "What are the five steps of a risk assessment?",
        paragraphs: [
          "A practical HIRA runs in five steps: identify the hazards, decide who might be harmed and how, evaluate the risk and decide on controls, record your findings, and review and update the assessment. The steps are deliberately simple, so a trained supervisor can run them on a site without a specialist.",
        ],
        table: {"head": ["Step", "What you do", "What it produces"], "rows": [["1. Identify hazards", "Walk the task, area and equipment and list what could cause harm", "A hazard list for the activity"], ["2. Who is harmed", "Name the people exposed and how", "Groups at risk"], ["3. Evaluate and control", "Rate likelihood and severity, then apply controls from elimination down", "A rating and a control set"], ["4. Record", "Write the assessment down with owners and dates", "A signed, dated document"], ["5. Review", "Re-check after changes, incidents and at set intervals", "An updated assessment"]]},
      },
      {
        heading: "What is the difference between a hazard and a risk?",
        paragraphs: [
          "A hazard is anything that could cause harm, such as an open floor hatch, a rotating machine or a chemical store. A risk is the chance that the hazard actually causes harm, weighed against how serious that harm would be. You cannot remove every hazard, so the assessment rates the risk and then decides which controls bring it down to a level your business can defend.",
        ],
      },
      {
        heading: "Who should be trained to run a risk assessment?",
        paragraphs: [
          "The people who own the work should own the assessment. In most businesses that means supervisors, team leaders, health and safety representatives and the safety officer, with a manager accountable for sign off. Whoever writes it needs the authority to change the work and the knowledge to question it, because an assessment nobody can act on is just paperwork.",
        ],
      },
      {
        heading: "What does an auditor look for in a risk assessment?",
        paragraphs: [
          "An auditor reads for evidence, not intention. They look for a dated assessment that names the task, the hazards and the controls, a risk rating that matches the site, records showing the people doing the work were trained, and proof that controls were put in place. A generic template with your logo on it fails the first question.",
        ],
      },
      {
        heading: "What are the common mistakes that fail an audit?",
        paragraphs: [
          "Most failed assessments fail for the same handful of reasons, and none of them is the fault of a form. The document is a generic template that never mentions the site, the controls are listed but never implemented, nobody is named as the owner, the rating does not match the actual work, or the review date has long passed. Any one of these tells an auditor the assessment was produced for the file rather than for the work.",
        ],
        list: [
          "The assessment does not name the task, area or equipment.",
          "Controls are listed but there is no evidence they were put in place.",
          "No one is named as the owner and no review date is set.",
          "The workers doing the job were never consulted or trained on it.",
          "The rating is wildly inconsistent between similar tasks.",
        ],
      },
      {
        heading: "How much does risk assessment training cost?",
        paragraphs: [
          "The Risk Assessment HIRA course at RSTL Centre runs one day and costs R700 per delegate. It is delivered at the Midrand, Durban and Mthatha centres or on site at your premises, which lets you train a whole supervision team together and standardise how your site completes the form. Group booking rates are negotiable.",
        ],
      },
    ],
    faqs: [
      { q: "What is a HIRA?", a: "HIRA stands for hazard identification and risk assessment. It is the structured method an employer uses to find hazards in the workplace, judge how likely and how serious the harm could be, and set controls in order of priority. It is the working form of the OHS Act general duty." },
      { q: "Does the OHS Act require a written risk assessment?", a: "The OHS Act 85 of 1993 requires the employer to identify hazards and assess risk, and supporting regulations such as the General Safety Regulations and the Construction Regulations 2014 expect the assessment to be recorded. In practice, an assessment that is not written down cannot be shown to an inspector, a client or a court." },
      { q: "Who should carry out a risk assessment at work?", a: "The people who own the work should lead it: supervisors, team leaders and health and safety representatives, with a manager accountable for sign off. Someone trained in the HIRA method should guide the process so the rating and the controls stay consistent across every site and department." },
      { q: "How often should a risk assessment be reviewed?", a: "Review it on a set interval, and immediately after any incident, near miss, change in equipment or method, or new hazard. The common convention is an annual review, but the trigger that matters is change. A stale assessment that does not match the current site is a weak point in any audit." },
      { q: "What order should controls follow?", a: "Controls follow a fixed order of priority: eliminate the hazard, substitute something safer, apply engineering controls, then administrative controls such as procedure and training, and finally personal protective equipment. PPE is the last line, not the first, because it protects one person rather than removing the risk." },
      { q: "Who should attend risk assessment training?", a: "Supervisors, team leaders, health and safety representatives, safety officers and the managers who sign the assessment off. For most businesses the value is in training a group together, so the rating scale, the controls and the format are the same across every site and department." },
      { q: "How long does it take to train a team?", a: "The Risk Assessment HIRA course runs one day. A whole supervision team can be trained in a single session, at an RSTL Centre in Midrand, Durban or Mthatha, or on site at your premises. Group rates are negotiable, so book for the team rather than one person at a time." },
    ],
    closingHeading: "Booking risk assessment training for your team",
    courseLinks: [
      { href: "/courses/risk-assessment-hira", label: "Risk Assessment HIRA course" },
      { href: "/courses/ohs-act", label: "OHS Act course" },
    ],
  },
  {
    slug: "incident-investigation-for-employers",
    title: "Incident Investigation for Employers: The Process, the Law and the Paperwork",
    metaTitle: "Incident Investigation for Employers: Process and Law",
    metaDescription: "Incident investigation for employers: the OHS Act reporting duty, the COIDA timelines, how to run an investigation and what to document after an injury.",
    primaryKeyword: "incident investigation training for employers",
    secondaryKeywords: ["incident investigation process", "accident investigation course", "ohs act section 24 reporting", "workplace incident report"],
    category: "Business",
    date: "2026-12-27",
    readMinutes: 8,
    excerpt: "Incident investigation training for employers, covering the OHS Act reporting duty, the COIDA timelines, the process and the paperwork to keep.",
    intro: [
      "Incident investigation training for employers starts with a duty most managers only discover after an accident has already happened. When an employee is hurt at work, the OHS Act and COIDA both set reporting obligations that fall on the business, not the employee. An investigation that is run properly protects the injured person, keeps the claim on track and gives you evidence that your systems worked. This guide covers the law, the process, the root cause method and the paperwork your file needs.",
    ],
    closing: [
      "If your team handles injuries without a clear process, the fix is training. The [Accident and Incident Investigation course](/courses/accident-and-incident-investigation) runs one day at R700 and takes your supervisors through the method, the evidence and the report. The [COIDA course](/courses/coida) runs one day at R650 and covers the reporting duties and the Compensation Fund process. RSTL Centre delivers at its Midrand, Durban and Mthatha centres and on site nationally. See the full [course list](/courses) or [contact us](/contact) to request a quote for your team.",
    ],
    sections: [
      {
        heading: "What does the law require after a workplace incident?",
        paragraphs: [
          "The OHS Act 85 of 1993 requires the employer to report certain incidents to the Department of Employment and Labour, and section 24 sets out which ones. COIDA 130 of 1993 adds its own reporting duties to the Compensation Fund. Together they mean an employer cannot treat an injury as an internal matter, and the reporting clocks start when the business is told, not when the injury occurred.",
        ],
      },
      {
        heading: "How do you run an incident investigation?",
        paragraphs: [
          "Run the investigation in stages: make the scene safe and get medical care first, secure and photograph the area before anything moves, gather evidence and documents, interview witnesses separately and soon, separate the immediate cause from the root cause, then write corrective actions with owners and dates. The report is signed off and kept in the safety file.",
        ],
      },
      {
        heading: "What are the COIDA reporting timelines?",
        paragraphs: [
          "An injury on duty must be reported to the Compensation Fund within 7 days of the employer receiving notice of it, and an occupational disease within 14 days. Claims go through the Compensation Fund online claim system, and the claim number is generated once the injury is reported and the information uploaded. The employer registrars and reports, not the injured employee.",
        ],
      },
      {
        heading: "What is the difference between immediate cause and root cause?",
        paragraphs: [
          "The immediate cause is the event that produced the injury, such as a fall, a contact with machinery or a release of energy. The root cause is the condition that allowed it, such as an unguarded opening, a task with no risk assessment, or training that never covered the method. The report needs both, because fixing the immediate cause alone means the same incident returns.",
        ],
        table: {"head": ["Stage", "What happens", "Who owns it"], "rows": [["Day of incident", "Medical care, scene safety, notice recorded", "Supervisor on shift"], ["First 24 hours", "Scene secured, photos taken, witnesses identified", "Appointed investigator"], ["Evidence gathering", "Documents, records and separate witness statements collected", "Investigation team"], ["Cause analysis", "Immediate cause and root cause separated", "Investigation team"], ["Report writing", "Findings, corrective actions, owners and dates", "Appointed investigator"], ["Sign off and filing", "Report signed and added to the safety file", "Employer"]]},
      },
      {
        heading: "What should the investigation report document?",
        paragraphs: [
          "A report should record the incident details, the people involved, a factual account of what happened, the scene and conditions, the evidence gathered, the witness statements, the immediate cause, the root cause, the risk assessment that was in place, the corrective actions with owners and dates, and the sign off. Each section should be dated and the report signed by the investigator and the employer.",
        ],
      },
      {
        heading: "Who should be trained and what does it cost?",
        paragraphs: [
          "The people who run investigations need to know the method and be able to question the work without protecting a supervisor. In most businesses that means supervisors, safety officers and health and safety representatives. The Accident and Incident Investigation course runs one day at R700, and the COIDA course that covers reporting runs one day at R650.",
        ],
      },
      {
        heading: "Why is the first hour so important?",
        paragraphs: [
          "The first hour sets the quality of everything that follows. Make the area safe, get the injured person medical care, then secure the scene and record the position of equipment and people before anything is moved. Equipment often has to be moved to reach someone, which is fine, provided you photograph and mark it first. Write down the time of the incident and the time help arrived.",
        ],
      },
      {
        heading: "What evidence should you gather after an incident?",
        paragraphs: [
          "Gather broad, careful evidence before memory fades. Take photographs and sketches, keep the equipment involved, and collect the documents that describe the task: the risk assessment, training records, maintenance records and inspection logs. Interview witnesses separately and soon, ask open questions, and write their answers in their own words rather than yours. A clean evidence pack is what lets the report stand up later.",
        ],
        list: [
          "Photographs and sketches of the scene as found.",
          "The equipment involved, kept and labelled.",
          "The risk assessment and the method statement for the task.",
          "Training and competency records for the people involved.",
          "Maintenance and inspection logs for the plant.",
          "Separate, dated statements from each witness.",
        ],
      },
    ],
    faqs: [
      { q: "What must an employer do after a workplace injury?", a: "Get the injured person medical care, make the scene safe, record what happened and when, and start the reporting clock. An injury on duty must be reported to the Compensation Fund within 7 days of the employer receiving notice, and an investigation should begin while the facts are still fresh." },
      { q: "How soon must an injury on duty be reported?", a: "An injury on duty must be reported to the Compensation Fund within 7 days of the employer receiving notice of it. The claim is submitted through the Compensation Fund online claim system, and the claim number is generated once the injury is reported and the information uploaded." },
      { q: "How soon must an occupational disease be reported?", a: "An occupational disease must be reported within 14 days of the employer receiving notice. That is a longer window than an injury on duty, which is 7 days. Both are employer duties, so the clock starts when the employer is told, not when the condition itself began." },
      { q: "What is the difference between immediate cause and root cause?", a: "The immediate cause is the event that produced the injury, such as a fall or contact with machinery. The root cause is the condition that allowed it, such as an unguarded opening, missing training or an inspection that never happened. A useful report names both." },
      { q: "Who should carry out the investigation?", a: "The person leading it needs to know the work and be able to question it without protecting a supervisor. Many workplaces use a small team: a supervisor from the area, a health and safety representative, and someone from outside the department. That mix reduces the risk of a narrow conclusion." },
      { q: "What records should be kept after an incident?", a: "Keep the notice of injury, the investigation report, witness statements, photographs, medical reports, the uploaded claim details, the claim number and any corrective action records. Store them together in the safety file so the whole picture can be produced from one place." },
      { q: "What are the penalties for an OHS Act offence?", a: "Under section 38 of the 1993 principal Act, a general offence carries a maximum fine of R50,000 or up to one year in prison, or both. An act causing injury or death carries a maximum fine of R100,000 or up to two years, or both. The OHS Amendment Bill proposes increases but is not yet law." },
    ],
    closingHeading: "Booking incident investigation training for your team",
    courseLinks: [
      { href: "/courses/accident-and-incident-investigation", label: "Accident and Incident Investigation course" },
      { href: "/courses/coida", label: "COIDA course" },
    ],
  },
  {
    slug: "legal-liability-training-supervisors",
    title: "Legal Liability Training for Supervisors and Managers",
    metaTitle: "Legal Liability Training for Supervisors",
    metaDescription: "Legal liability training for supervisors and managers: why they carry personal liability under the OHS Act, the section 16 appointments and who should attend.",
    primaryKeyword: "legal liability training",
    secondaryKeywords: ["ohs act legal liability", "section 16(2) appointment", "supervisor liability south africa", "legal liability course"],
    category: "Business",
    date: "2026-12-27",
    readMinutes: 8,
    excerpt: "Legal liability training for supervisors and managers, explaining personal liability under the OHS Act, section 16 appointments and the business case.",
    intro: [
      "Legal liability training matters because the people who run your site carry duties of their own, not just the business. Under the OHS Act 85 of 1993 a supervisor or manager can be held personally liable for a failure that causes harm, and a section 16 appointment puts that duty in writing. This guide explains why supervisors carry liability, how the section 16 and 16(2) appointments work, who should attend, and the business case for training your management layer.",
    ],
    closing: [
      "If your supervisors run work without understanding their own liability, the fix is training. The [Legal Liability and Compliance Training course](/courses/legal-liability-and-compliance-training) runs one day at R700 and sets out the duties that sit with the employer, the appointee and the supervisor. It pairs with the [OHS Act course](/courses/ohs-act) at R650 for the underlying law. RSTL Centre trains at its Midrand, Durban and Mthatha centres and on site nationally. See the full [course list](/courses) or [contact us](/contact) to request a quote for your management team.",
    ],
    sections: [
      {
        heading: "Why do supervisors carry personal liability under the OHS Act?",
        paragraphs: [
          "The OHS Act places duties on the employer, but it also reaches the people who act for the employer. A supervisor who knows about a risk and does nothing can be held personally answerable, and the Act carries penalties for offences. That is the reason a supervisor needs to understand their own duty, not only the company's, before they sign off on work.",
        ],
      },
      {
        heading: "What is a section 16(2) appointment?",
        paragraphs: [
          "Section 16 of the OHS Act lets an employer assign its health and safety duties to a competent person through a written appointment. A section 16(2) appointment is that written assignment. Once appointed, the person carries the duty in their own name, which is why the appointment letter must describe the role, the authority and the responsibility clearly and in writing.",
        ],
      },
      {
        heading: "Who should attend legal liability training?",
        paragraphs: [
          "Anyone who supervises people or controls work should attend: line supervisors, team leaders, foremen, site managers and the managers who appoint them. The training is most effective when a whole management layer attends together, because the duty is shared up the line and everyone needs the same understanding of where liability sits.",
        ],
      },
      {
        heading: "What is the business case for training supervisors?",
        paragraphs: [
          "Trained supervisors make fewer questionable decisions, and they document what they did. That shows up as fewer incidents and a site that can show a reasonable system if something goes wrong. In a tender or an inspection, a business that can prove its supervisors were trained to understand their duties is in a far stronger position than one that cannot.",
        ],
        table: {"head": ["Who", "Their duty", "Why training helps"], "rows": [["Employer", "Provide a safe working environment", "Sets the system and the appointments"], ["Section 16(2) appointee", "Carry assigned health and safety duties", "Knows the scope of the written duty"], ["Supervisor", "Control the work and act on known risks", "Understands personal liability"], ["Manager", "Oversee the system and the appointments", "Makes defensible decisions"], ["Health and safety rep", "Represent workers and raise concerns", "Can support or challenge decisions"]]},
      },
      {
        heading: "What does legal liability training cost?",
        paragraphs: [
          "The Legal Liability and Compliance Training course runs one day at R700 per delegate. It can be paired with the OHS Act course at R650 for the underlying law. RSTL Centre trains at its Midrand, Durban and Mthatha centres or on site at your premises, so a management team can be trained together and standardised in one session.",
        ],
      },
      {
        heading: "What does the OHS Act say about managers and supervisors?",
        paragraphs: [
          "The OHS Act 85 of 1993 puts the main duty on the employer, but it also creates duties for anyone who has authority over work. A manager or supervisor who is aware of a risk and fails to act can be held personally answerable. The Act carries penalties for offences, so the person in charge of a task needs to understand their own position, not only the company's.",
        ],
      },
      {
        heading: "How should a section 16(2) appointment be written?",
        paragraphs: [
          "A section 16(2) appointment should be in writing, name the appointee and the position, describe the health and safety duties being assigned, and set out the authority that goes with them. It should be signed and dated by the employer and the appointee. A vague letter that simply says the person is appointed does little to protect either party when the duty is tested.",
        ],
        list: [
          "Name the appointee and their position.",
          "Describe the specific health and safety duties assigned.",
          "Set out the authority and resources that go with the role.",
          "Record the date and the signatures of both parties.",
          "Review the appointment when the role changes.",
        ],
      },
      {
        heading: "Does training replace the appointment?",
        paragraphs: [
          "No. Training and appointment do different jobs. The appointment assigns the duty in writing, while training gives the appointee the knowledge to carry it. A business needs both: a signed appointment for the record, and a trained person who understands what the duty means in practice. One without the other leaves an obvious gap in the file.",
        ],
      },
    ],
    faqs: [
      { q: "Can a supervisor be held personally liable under the OHS Act?", a: "Yes. The OHS Act places duties on the employer, but a supervisor who acts for the employer can be held personally answerable for a failure that causes harm. The Act carries penalties for offences, so a supervisor needs to understand their own duty, not only the company's." },
      { q: "What is a section 16(2) appointment?", a: "Section 16 of the OHS Act lets an employer assign its health and safety duties to a competent person through a written appointment. A section 16(2) appointment is that written assignment. Once appointed, the person carries the duty in their own name, so the letter must be clear." },
      { q: "Who should attend legal liability training?", a: "Line supervisors, team leaders, foremen, site managers and the managers who appoint them. Because duty is shared up the line, training a whole management layer together gives everyone the same understanding of where liability sits and how it is meant to be carried." },
      { q: "What is the difference between section 16 and section 16(2)?", a: "Section 16 creates the employer's right to assign its duties to a competent person. Section 16(2) is the specific written assignment of those duties. The appointment must be in writing and describe the role, the authority and the responsibility so the appointee knows the scope." },
      { q: "Does training remove an employer's liability?", a: "No. Training does not remove the employer's duty, which always remains. What it does is give supervisors the knowledge to make defensible decisions and gives the business evidence that it took its duties seriously, which matters in a tender, an inspection or a court." },
      { q: "What records should be kept for appointments?", a: "Keep the written appointment letter for each section 16(2) appointee, the training certificates for supervisors and managers, and proof of what each person was trained on. Store them with the safety file so the structure of responsibility can be shown from one place." },
      { q: "How long is the legal liability course?", a: "The Legal Liability and Compliance Training course runs one day. It can be delivered at an RSTL Centre in Midrand, Durban or Mthatha, or on site at your premises, so a management team can be brought to the same standard in a single session." },
    ],
    closingHeading: "Booking legal liability training for your team",
    courseLinks: [
      { href: "/courses/legal-liability-and-compliance-training", label: "Legal Liability and Compliance Training course" },
      { href: "/courses/ohs-act", label: "OHS Act course" },
    ],
  },
  {
    slug: "coida-registration-for-employers",
    title: "COIDA Registration and Claims for Employers: A Practical Guide",
    metaTitle: "COIDA Registration and Claims for Employers",
    metaDescription: "COIDA registration for employers made practical: the registration duty, the letter of good standing for tenders, the claim process and the records to keep.",
    primaryKeyword: "coida registration for employers",
    secondaryKeywords: ["coida letter of good standing", "register with compensation fund", "coida claim process", "coida course"],
    category: "Business",
    date: "2026-12-27",
    readMinutes: 8,
    excerpt: "COIDA registration for employers, covering the registration duty, the letter of good standing for tenders, the claim process and the records to keep.",
    intro: [
      "COIDA registration for employers is a legal duty, not an optional safety net, and it is the first thing a tender often checks. The Compensation for Occupational Injuries and Diseases Act 130 of 1993 requires every employer to register with the Compensation Fund once it employs its first worker. This guide explains the registration duty, the letter of good standing, the claim process when an employee is injured, and the records your business needs to keep.",
    ],
    closing: [
      "If your business is unsure of its registration status or handles injuries without a clear process, the fix is training. The [COIDA course](/courses/coida) runs one day at R650 and covers registration, reporting and the claim process. It pairs with the [Accident and Incident Investigation course](/courses/accident-and-incident-investigation) at R700, which produces the report a claim leans on. RSTL Centre trains at its Midrand, Durban and Mthatha centres and on site nationally. See the full [course list](/courses) or [contact us](/contact) to request a quote for your team.",
    ],
    sections: [
      {
        heading: "Must every employer register with COIDA?",
        paragraphs: [
          "Yes. COIDA 130 of 1993 requires an employer to register with the Compensation Fund within 7 days of employing a first employee. Registration creates the account that any future claim attaches to, so it should be done before the first person starts work. Until you are registered, there is no account for a claim to land on.",
        ],
      },
      {
        heading: "How do you register as an employer?",
        paragraphs: [
          "Register through the Compensation Fund using the employer registration process, supplying the business details, the industry classification and the payroll information the Fund needs. Once registered, you file the Return of Earnings form, W.As.8, each year so the Fund can calculate the assessment you owe. Payment of the assessment is then due within 30 days of invoice.",
        ],
      },
      {
        heading: "What is a letter of good standing and why does it matter?",
        paragraphs: [
          "A letter of good standing is proof that your business is registered with the Compensation Fund and that its assessments are up to date. Clients and tender panels often require it before awarding work, because it shows the business can cover injuries without shifting the cost to them. An expired account means a stalled tender, so treat the letter as a live document.",
        ],
      },
      {
        heading: "How does a claim work when an employee is injured?",
        paragraphs: [
          "When an employee is injured on duty, the employer reports the injury to the Compensation Fund within 7 days of receiving notice, and an occupational disease within 14 days. The report goes through the online claim system and a claim number is generated. The Fund then assesses and pays the claim, which is why the reporting duties sit with the employer.",
        ],
        table: {"head": ["Step", "What the employer does", "Deadline"], "rows": [["1. Register", "Register with the Compensation Fund as an employer", "Within 7 days of first employee"], ["2. Report injury", "Report the injury on duty through the online system", "Within 7 days of notice"], ["3. Report disease", "Report an occupational disease", "Within 14 days of notice"], ["4. File the W.As.8", "Submit the Return of Earnings", "Not later than 31 March"], ["5. Pay the assessment", "Settle the assessment invoice", "Within 30 days of invoice"], ["6. Keep the letter", "Maintain a current letter of good standing", "Ongoing for tenders"]]},
      },
      {
        heading: "What happens if the account is not settled?",
        paragraphs: [
          "If the assessment is not paid within 30 days of invoice, a 10 percent penalty applies. Late filing and unpaid assessments also put the letter of good standing at risk, which can block tenders and client contracts. The businesses that run into trouble are usually the ones that filed late and then let the invoice sit, so treat both dates as diary items.",
        ],
      },
      {
        heading: "What does the COIDA course cover and cost?",
        paragraphs: [
          "The COIDA course runs one day at R650 and covers the registration duty, the reporting timelines, the Return of Earnings, the letter of good standing and the claim process. It is delivered at RSTL Centre's Midrand, Durban and Mthatha centres or on site, and pairs with the Accident and Incident Investigation course at R700, which produces the report the claim leans on.",
        ],
      },
      {
        heading: "Why does COIDA matter to the business?",
        paragraphs: [
          "COIDA shifts the cost of a workplace injury from the employer to the Compensation Fund, provided the employer meets its registration and reporting duties. That protects the business from direct injury claims, keeps the injured employee covered, and gives a tender panel proof that the business is a safe pair of hands. The system only works if the employer keeps the account current.",
        ],
      },
      {
        heading: "How do you keep the letter of good standing current?",
        paragraphs: [
          "The letter of good standing stays valid only while your account is in order. File the Return of Earnings by 31 March, pay the assessment within 30 days of invoice, and check the status of the letter before you submit a tender. If a payment is missed or an assessment is queried, resolve it before the tender closes, because an expired letter is one of the quickest ways to lose a contract.",
        ],
        list: [
          "File the W.As.8 by 31 March each year.",
          "Pay the assessment within 30 days of invoice.",
          "Check the letter of good standing before every tender.",
          "Keep proof of payment with the account records.",
        ],
      },
    ],
    faqs: [
      { q: "Must every employer register with COIDA?", a: "Yes. COIDA 130 of 1993 requires an employer to register with the Compensation Fund within 7 days of employing a first employee. Registration creates the account any future claim attaches to, so it should be done before the first worker starts rather than at the first injury." },
      { q: "What is a letter of good standing?", a: "A letter of good standing is proof that your business is registered with the Compensation Fund and that its assessments are up to date. Clients and tender panels often require it before awarding work, so an expired account can stall a tender or a contract award." },
      { q: "How long does an employer have to report an injury on duty?", a: "Seven days from receiving notice of the injury. The clock starts when someone in the business learns about it, not when the injury occurred. Report through the Compensation Fund online claim system and keep the confirmation and the claim number." },
      { q: "When is the Return of Earnings due?", a: "The Return of Earnings form, W.As.8, is due not later than 31 March. It declares your payroll so the Fund can calculate what you owe for the year, and it has to be filed even in a year with no injuries at all." },
      { q: "What is the penalty for a late payment?", a: "If the assessment is not paid within 30 days of invoice, a 10 percent penalty applies. Late filing and unpaid assessments also put the letter of good standing at risk, which can block tenders, so keep both the filing date and the payment date." },
      { q: "What is a claim number and when is it generated?", a: "The claim number is the reference the Fund creates for the claim. It is generated once the injury is reported and the information uploaded on the online claim system. Every medical account and query is tied to it, so keep it safe." },
      { q: "What records should an employer keep for COIDA?", a: "Keep the registration details, the notice of injury, the investigation report, medical reports, the claim number correspondence, the Return of Earnings and proof of assessment payment. Store them together so the file can be produced from one place when a client or the Fund asks." },
    ],
    closingHeading: "Booking COIDA training for your team",
    courseLinks: [
      { href: "/courses/coida", label: "COIDA course" },
      { href: "/courses/accident-and-incident-investigation", label: "Accident and Incident Investigation course" },
    ],
  },
  {
    slug: "first-aid-training-for-employees",
    title: "First Aid Training for Your Workforce: Level 1, 2 or 3?",
    metaTitle: "First Aid Training: Level 1, 2 or 3?",
    metaDescription: "Compare First Aid Level 1, 2 and 3 for your workforce, how many first-aiders your business needs, and what the law requires at R650 per learner each.",
    primaryKeyword: "first aid training for employees",
    secondaryKeywords: ["first aid level 1", "first aid level 2", "first aid level 3", "first aid regulations south africa"],
    category: "Business",
    date: "2026-12-17",
    readMinutes: 7,
    excerpt: "A practical guide for employers choosing between First Aid Level 1, 2 and 3, and working out how many first-aiders the business needs on site.",
    intro: [
      "First aid training for employees is not optional for most South African businesses. The General Safety Regulations under the Occupational Health and Safety Act 85 of 1993 place a duty on every employer to make first aid provision for its workforce, and that provision starts with enough trained first-aiders on site. The question most employers actually face is narrower: Level 1, Level 2 or Level 3, and how many people to send. This guide sets out the legal duty, the amended ratio, and a straight comparison so you can book the right course for your team.",
    ],
    closing: [
      "If you are ready to train your workforce, RSTL Centre can help you choose the right level and the right number of first-aiders for your site. Courses run daily with no waiting period, and you can book [First Aid Level 1](/courses/first-aid-level-1), [First Aid Level 2](/courses/first-aid-level-2) or [First Aid Level 3](/courses/first-aid-level-3) for a group. For a quote built around your team, [contact RSTL Centre](/contact) and tell us how many employees you need to train and where your site is based.",
    ],
    sections: [
      {
        heading: "What does the law require from your business?",
        paragraphs: [
          "The General Safety Regulations, Regulation 3, require every employer to provide first aid equipment and trained personnel for the workforce. The detail depends on the number of employees and the type of workplace, and it applies to offices, shops and factories alike. You are responsible for deciding how much cover your site needs and for keeping that cover in place.",
          "Regulation 3 is not a single line that fits every business. A small office and a busy construction site carry very different risk, and the regulation recognises that by tying the requirement to employee numbers and the nature of the work. When a health and safety inspector visits, the first thing they will look for is evidence that you have assessed the risk and provided accordingly. First aid training is how you turn that assessment into a defensible position. RSTL Centre delivers this training for companies on site, at its centres, or online.",
        ],
      },
      {
        heading: "How many first-aiders does your workplace need?",
        paragraphs: [
          "Under Regulation 3 of the General Safety Regulations, the amended ratio is at least one trained first-aider for every group of up to 50 employees. In a shop or office environment the ratio is more generous, at one first-aider for every group of up to 100 employees. The ratio is a floor, not a target.",
          "Treat that number as the minimum your business must meet and then plan beyond it. Shift work, multiple floors, remote teams and lone workers all change the picture, because a first-aider who is off site or on leave cannot respond. Most employers build in spare cover so that every shift and every location has someone trained on duty. If your operation runs 24 hours, you need first-aiders on every shift, not just on the day team.",
        ],
      },
      {
        heading: "First Aid Level 1, 2 or 3: what is the difference?",
        paragraphs: [
          "All three first aid courses cost R650 per learner at RSTL Centre and run as short, practical sessions. Level 1 covers the basics of scene safety, CPR and bleeding control. Level 2 adds more conditions and deeper casualty care, while Level 3 goes further again for higher-risk or remote settings. Most workplaces start at Level 2.",
          "The right level comes down to the risk your employees face and how far they are from help. An office can be well served by Level 1. A factory floor, a warehouse or a site where an ambulance may take time to reach benefits from Level 2. A remote location, an active construction site or a team working with heavy plant will usually want Level 3. The table below compares the three options for an employer booking for a team.",
        ],
        table: {"head": ["Course", "Who it suits", "What it focuses on", "Price"], "rows": [["[First Aid Level 1](/courses/first-aid-level-1)", "Offices, shops and low-risk sites", "Scene safety, CPR, bleeding control and basic assessment", "R650"], ["[First Aid Level 2](/courses/first-aid-level-2)", "Supervisors and mixed-risk teams", "Level 1 content plus wider conditions and casualty care", "R650"], ["[First Aid Level 3](/courses/first-aid-level-3)", "Remote sites and high-risk operations", "Advanced casualty care for teams far from emergency services", "R650"]]},
      },
      {
        heading: "Do first aid certificates expire?",
        paragraphs: [
          "South African law does not set a fixed expiry period for a first aid certificate. The three-year refresh figure that circulates in the industry is convention, not a statutory requirement. Employers should still diarise refreshers so skills stay current, and confirm any site-specific or client requirement before relying on it.",
          "Because there is no legal expiry, the risk is a practical one rather than a box-ticking one. Skills fade, protocols change, and a certificate that is several years old may not convince a client, an insurer or an inspector that your team is genuinely prepared. A sensible approach is to refresh on a fixed internal cycle that suits your risk profile, and to retrain sooner if there is a serious incident, a change in your operations, or a new requirement from a major client. That turns an open legal position into a clear, managed programme.",
        ],
      },
      {
        heading: "Can you train the whole team on site?",
        paragraphs: [
          "Yes. RSTL Centre delivers first aid training for companies on site at your premises, at its own centres in Midrand, Durban and Mthatha, or online. Group rates are negotiable, so it is worth asking for a quote based on the number of learners you need to train.",
          "On-site delivery is usually the most efficient route for a team. It removes travel time, keeps your staff close to operations, and lets you train a full shift in one booking. Training at a centre suits smaller groups or staff who are spread across locations, and online options can cover the theory side for teams that cannot all gather at once. With daily classes and no waiting period, you can usually book at short notice. The practical detail is worth confirming at the point of booking so the session matches your site.",
        ],
      },
      {
        heading: "What should you check before booking?",
        paragraphs: [
          "Before you book, confirm what the training actually delivers and whether it meets your legal duty. Ask about the course content, the class size, and whether the provider can supply a certificate your records will stand behind. The buyer holds the responsibility, so the questions matter.",
          "It also helps to decide your numbers first. Work out how many first-aiders you need across shifts and locations, then choose the level or mix of levels that fits. If your team includes supervisors, consider [First Aid Level 2](/courses/first-aid-level-2) for them so they can lead the response while others provide support. Whatever you choose, keep a simple record of who is trained, when, and which level, so the evidence is ready when you need it.",
        ],
      },
    ],
    faqs: [
      { q: "How many first-aiders must my business have?", a: "Under the General Safety Regulations the amended ratio is at least one trained first-aider per group of up to 50 employees, or up to 100 in a shop or office. Treat that as the minimum and add spare cover for shifts, multiple sites and leave." },
      { q: "Is first aid training a legal requirement for employers in South Africa?", a: "Yes. Regulation 3 of the General Safety Regulations, under the OHS Act 85 of 1993, requires every employer to provide first aid equipment and trained personnel for the workforce. The exact number depends on your employee count and the type of workplace." },
      { q: "Which first aid level should our supervisors do?", a: "Supervisors are usually best placed on First Aid Level 2, which builds on the basics and adds wider casualty care. In remote or high-risk settings, Level 3 gives the extra depth your team needs when emergency services are some distance away." },
      { q: "How much does first aid training cost per employee?", a: "First Aid Level 1, Level 2 and Level 3 are each R650 per learner at RSTL Centre. Group rates for a team are negotiable, so ask for a quote based on how many employees you need to train across your shifts and sites." },
      { q: "Do first aid certificates expire in South Africa?", a: "No fixed expiry period is set by law. The three-year figure is industry convention rather than a statutory rule. Refresh on an internal cycle that matches your risk, and check any client or site-specific requirement before you rely on the certificate." },
      { q: "Can first aid training be delivered at our premises?", a: "Yes. RSTL Centre delivers on site at your premises, at its centres in Midrand, Durban and Mthatha, or online. On-site delivery suits teams well because it removes travel and lets you train a full shift in one booking." },
      { q: "How often should we refresh first aid training?", a: "Because no legal expiry applies, set your own refresh cycle and review it after any serious incident or change in operations. Many employers retrain every two to three years to keep skills sharp and evidence recent, but that is a choice, not a legal deadline." },
    ],
    closingHeading: "Booking training for your team",
    courseLinks: [
      { href: "/courses/first-aid-level-1", label: "First Aid Level 1" },
      { href: "/courses/first-aid-level-2", label: "First Aid Level 2" },
      { href: "/courses/first-aid-level-3", label: "First Aid Level 3" },
    ],
  },
  {
    slug: "first-aid-level-2-supervisors",
    title: "First Aid Level 2 for Supervisors and Team Leaders: Who Should Attend",
    metaTitle: "First Aid Level 2: Who Should Attend",
    metaDescription: "See what a First Aid Level 2 course adds over Level 1, why supervisors make the best candidates, and how to book training for your team at R650 each.",
    primaryKeyword: "first aid level 2 course",
    secondaryKeywords: ["first aid level 2 training", "first aid for supervisors", "supervisor first aid course", "first aid training for employers"],
    category: "Business",
    date: "2026-12-17",
    readMinutes: 7,
    excerpt: "Why supervisors and team leaders are the smartest people to send on a First Aid Level 2 course, and how the levels compare for employers.",
    intro: [
      "A first aid level 2 course is the middle rung of a three-step ladder, and for most businesses it is the rung that fits the people who run a team. Supervisors and team leaders are on the floor, they see incidents first, and they already carry legal duties under the OHS Act. Putting them through Level 2 gives your workplace a trained responder who is present every shift. This guide explains what Level 2 adds, why supervisors suit it, and how to book for a group.",
    ],
    closing: [
      "Putting your supervisors through First Aid Level 2 is one of the simplest ways to strengthen your safety structure and meet your duty as an employer. RSTL Centre can train a group on site, at a centre or online, at R650 per learner with negotiable group rates. To get started, review the [First Aid Level 2 course](/courses/first-aid-level-2) and the [health and safety supervisors course](/courses/health-safety-supervisors), then [contact RSTL Centre](/contact) for a quote for your team.",
    ],
    sections: [
      {
        heading: "What does First Aid Level 2 add over Level 1?",
        paragraphs: [
          "First Aid Level 2 builds directly on the Level 1 basics. Where Level 1 covers scene safety, CPR and bleeding control, Level 2 widens the range of conditions a first-aider can assess and manage. It deepens casualty care and gives learners more practice with the situations a real incident throws up. In short, more conditions, more depth and more confidence.",
          "The practical effect for an employer is a responder who can hold the situation together until professional help arrives. A Level 1 first-aider is trained to act on the fundamentals. A Level 2 first-aider can do that and go further, working through a wider set of injuries and medical emergencies without freezing. For workplaces where the emergency services may take some minutes to reach the site, that extra depth is the difference between managing an incident and being stretched by it.",
        ],
      },
      {
        heading: "Why are supervisors the right people to train?",
        paragraphs: [
          "Supervisors are the right people to send on a first aid level 2 course because they are always closest to the work. They are on site, they know the team, and they are already accountable for safety in their area. When something goes wrong, they are usually the first person on the scene and the first to direct others.",
          "There is also a compliance angle. Supervisors carry duties under the OHS Act 85 of 1993, and a trained supervisor strengthens the safety structure you are required to maintain. When the same person who organises the shift is also the trained first-aider, response time drops and command is clear. A supervisor who has completed the training can also help new staff understand what to do on their first day, which spreads the right habits across the team. RSTL Centre also runs a dedicated course for [health and safety supervisors](/courses/health-safety-supervisors), and pairing the two gives your team leaders both the statutory knowledge and the practical skills to lead in an emergency.",
        ],
      },
      {
        heading: "How do the three first aid levels compare?",
        paragraphs: [
          "The three levels sit on one ladder, starting at the basics and rising toward remote and high-risk settings. Level 1 covers the fundamentals, Level 2 adds wider casualty care, and Level 3 goes further for teams far from help. An employer chooses the level that matches the risk and the distance to emergency services. The table below compares them for a team booking.",
        ],
        table: {"head": ["Level", "Best suited to", "What it covers", "Price"], "rows": [["[First Aid Level 1](/courses/first-aid-level-1)", "Offices, shops and low-risk sites", "Scene safety, CPR and bleeding control", "R650"], ["First Aid Level 2", "Supervisors, team leaders and mixed-risk sites", "Wider conditions and deeper casualty care", "R650"], ["First Aid Level 3", "Remote sites and high-risk operations", "Advanced care for teams far from help", "R650"]]},
      },
      {
        heading: "Is Level 2 enough, or do you need Level 3?",
        paragraphs: [
          "Level 2 is enough for most supervisors on most sites. It covers the range of incidents a typical team leader is likely to face and gives them the confidence to act. Level 3 becomes the better choice when the site is remote, the work is high risk, or emergency services are a long way off. Match the level to the real conditions.",
          "Think about your worst-case scenario rather than the average day. If an ambulance can be on site within a few minutes, a Level 2 supervisor is well placed to manage the gap. If your team works in a remote area, on a large site, or around heavy plant and hazardous processes, Level 3 gives the additional depth those conditions demand. Whichever you choose, make sure the training is delivered by a provider you can hold to account, and keep a record of who is trained.",
        ],
      },
      {
        heading: "How much does it cost and how do you book a team?",
        paragraphs: [
          "A First Aid Level 2 course costs R650 per learner at RSTL Centre, the same as Levels 1 and 3. Group rates are negotiable, so the per-person cost for a team is worth discussing at the quote stage. Courses run daily with no waiting period, and delivery can be on site, at a centre, or online.",
          "To book, decide how many supervisors you need trained and where they are based, then ask for a quote. On-site delivery usually works best for a team because it removes travel and lets you train a full shift in one session. RSTL Centre has centres in Midrand, Durban and Mthatha, and can deliver at your premises or online as well. The more detail you give at the booking stage, the better the session will match the risks your supervisors actually face.",
        ],
      },
    ],
    faqs: [
      { q: "What does a First Aid Level 2 course cover?", a: "Level 2 builds on the Level 1 basics of scene safety, CPR and bleeding control. It adds a wider range of injuries and medical conditions and gives learners more practice in assessing and managing a casualty, which suits workplaces where help may take time to arrive." },
      { q: "Who should attend First Aid Level 2?", a: "Supervisors and team leaders are the strongest candidates. They are on the floor, they see incidents first, and they already carry safety duties. In mixed-risk workplaces, Level 2 gives them enough depth to manage most emergencies until professional help reaches the site." },
      { q: "How much does First Aid Level 2 cost?", a: "First Aid Level 2 is R650 per learner at RSTL Centre. Group rates for a team are negotiable, so ask for a quote based on how many supervisors you want to train and where your site is based before you confirm the booking." },
      { q: "Is Level 2 better than Level 1 for my business?", a: "It depends on your risk. Level 1 suits low-risk offices and shops. Level 2 is the better fit for mixed-risk sites and for the people who run a team, because the extra depth helps them manage a wider range of incidents and hold the situation until help arrives." },
      { q: "How long does the training take?", a: "RSTL Centre runs First Aid Level 2 as a short, practical course, and delivers it on site, at its centres or online. Because classes run daily with no waiting period, you can usually book at short notice once you have confirmed your numbers and location." },
      { q: "Do our supervisors need Level 3 instead?", a: "Only if your site is remote, high risk, or a long way from emergency services. For most workplaces, Level 2 gives supervisors what they need. Level 3 adds further depth for teams that work in isolated or hazardous conditions and need to manage a casualty for longer." },
      { q: "Can you train our whole supervisor team in one booking?", a: "Yes. RSTL Centre trains groups on site, at its centres in Midrand, Durban and Mthatha, or online. Group rates are negotiable, so booking several supervisors together is the practical route. Tell us your numbers and locations and we will quote accordingly." },
    ],
    closingHeading: "Booking training for your team",
    courseLinks: [
      { href: "/courses/health-safety-supervisors", label: "health and safety supervisors" },
      { href: "/courses/first-aid-level-1", label: "First Aid Level 1" },
      { href: "/courses/first-aid-level-2", label: "First Aid Level 2 course" },
    ],
  },
  {
    slug: "first-aid-level-3-who-needs-it",
    title: "First Aid Level 3: Which of Your Staff Actually Need It",
    metaTitle: "First Aid Level 3: Which Staff Actually Need It",
    metaDescription: "Find out when a First Aid Level 3 course is the right choice for your staff, who it suits, and how it pairs with evacuation training at R650 each.",
    primaryKeyword: "first aid level 3 course",
    secondaryKeywords: ["first aid level 3 training", "advanced first aid course", "first aid for remote sites", "first aid training for employers"],
    category: "Business",
    date: "2026-12-17",
    readMinutes: 7,
    excerpt: "A guide for employers on when First Aid Level 3 is worth booking, which staff it suits, and how it works alongside evacuation training.",
    intro: [
      "A first aid level 3 course is the deepest of the three levels, and it is not the right booking for every workplace. Most businesses are well served by Level 1 or Level 2. Level 3 comes into its own where the site is remote, the work is high risk, or emergency services will take time to reach your team. This guide helps you decide which of your staff genuinely need Level 3, and how to pair it with other training so your emergency plan holds together.",
    ],
    closing: [
      "If your operation includes remote sites, high-risk work or staff who need to manage a casualty for longer, First Aid Level 3 is worth booking. RSTL Centre can train your designated first-aiders on site, at a centre or online, at R650 per learner with negotiable group rates, and can pair it with [emergency evacuation training](/courses/emergency-evacuation-training). Review the [First Aid Level 3 course](/courses/first-aid-level-3), then [contact RSTL Centre](/contact) for a quote for your team.",
    ],
    sections: [
      {
        heading: "Is First Aid Level 3 right for your business?",
        paragraphs: [
          "First Aid Level 3 suits remote sites, high-risk operations, large sites and employees who are designated as first-aiders. It is the right choice when professional help may be delayed and your team must manage a casualty for longer. If your workplace is a low-risk office, Level 1 or Level 2 is usually enough.",
          "The decision is really about time and distance. If an ambulance can be on site within a few minutes, a Level 1 or Level 2 first-aider can bridge the gap comfortably. If your staff work in a remote area, on a sprawling site, or with hazardous processes and heavy plant, the delay before help arrives grows, and so does the value of deeper training. Level 3 prepares a designated first-aider to assess, stabilise and support a casualty across a wider range of situations for as long as it takes. Large sites sharpen this further, because a casualty on one side of the site may be some distance from a trained responder on the other, and a small pool of trained staff shortens that gap.",
        ],
      },
      {
        heading: "Who should be sent on a Level 3 course?",
        paragraphs: [
          "The people who should be sent on a first aid level 3 course are your designated first-aiders, your emergency team members, and supervisors or managers at remote or high-risk locations. These are the staff expected to take charge when something goes wrong and to keep a casualty stable until help arrives.",
          "Think in terms of coverage rather than headcount. You want a trained Level 3 responder on every shift and at every location where the risk is highest, including nights, weekends and remote work. That often means training a small pool rather than one person, so the cover survives leave and absence. If your site already has an emergency team, folding Level 3 into their training keeps the response structure clear. Keeping the pool small but spread out is usually cheaper than training everyone, while still giving you cover where the risk is highest. RSTL Centre can train a group on site, at a centre, or online, so you can build that coverage in one booking.",
        ],
      },
      {
        heading: "How does Level 3 compare with Level 1 and Level 2?",
        paragraphs: [
          "The three levels form a ladder. Level 1 covers the fundamentals, Level 2 adds wider casualty care, and Level 3 goes furthest for remote and high-risk settings. All three cost R650 per learner at RSTL Centre. The table below shows where each level fits so you can match the course to the risk your staff face.",
        ],
        table: {"head": ["Level", "Who it suits", "Depth of training", "Price"], "rows": [["[First Aid Level 1](/courses/first-aid-level-1)", "Offices, shops and low-risk sites", "Basics: scene safety, CPR, bleeding control", "R650"], ["[First Aid Level 2](/courses/first-aid-level-2)", "Supervisors and mixed-risk teams", "Level 1 plus wider conditions and casualty care", "R650"], ["First Aid Level 3", "Remote sites, high-risk operations and designated first-aiders", "Advanced casualty care for teams far from help", "R650"]]},
      },
      {
        heading: "Should you pair it with evacuation training?",
        paragraphs: [
          "Yes. First aid and evacuation training cover two halves of the same emergency plan, and most high-risk sites benefit from running both. A first-aider trained to treat a casualty is more effective when the workforce also knows how to evacuate safely. RSTL Centre delivers [emergency evacuation training](/courses/emergency-evacuation-training) alongside its first aid courses.",
          "The two skills work together during a real incident. Evacuation training gets people out of harm's way and accounts for everyone, while the first-aider focuses on anyone who is hurt. When the same team has both, the response is far less chaotic, because people already know their roles. For remote or high-risk operations, booking first aid and evacuation training in one programme is a practical way to close the gaps that a single course would leave open. Both are delivered on site, at a centre, or online. That single booking saves time and keeps the response consistent.",
        ],
      },
      {
        heading: "What should you check before you book?",
        paragraphs: [
          "Before booking, confirm the level fits your risk and that the provider can deliver at your site. Check what the course covers, and make sure you are training enough people to cover every shift and location, not just the day team. Keep a record of who is trained and when.",
          "It also pays to line the training up with the rest of your emergency plan. Decide who your designated first-aiders will be, where they work, and how the training connects to your evacuation arrangements. First Aid Level 3 is R650 per learner, with negotiable group rates for a team. Because classes run daily with no waiting period, you can move quickly once the plan is clear. RSTL Centre serves businesses from Midrand, Durban and Mthatha and can deliver on site or online.",
        ],
      },
    ],
    faqs: [
      { q: "What is a First Aid Level 3 course for?", a: "It is designed for remote sites, high-risk operations, large sites and designated first-aiders. Where emergency services may take time to reach the workplace, Level 3 prepares a responder to assess, stabilise and support a casualty for longer, across a wider range of situations." },
      { q: "Who in my business should do Level 3?", a: "Your designated first-aiders, emergency team members, and supervisors at remote or high-risk locations are the strongest candidates. Aim for cover on every shift and at every high-risk site, including nights and weekends, rather than training a single person." },
      { q: "How much does First Aid Level 3 cost?", a: "First Aid Level 3 is R650 per learner at RSTL Centre, the same as Levels 1 and 2. Group rates for a team are negotiable, so ask for a quote based on how many staff you need trained and where your site is based." },
      { q: "Is Level 3 better than Level 2?", a: "Not universally. Level 3 is deeper, but it is only the better choice when your site is remote, high risk, or far from emergency services. For most low-risk and mixed-risk workplaces, Level 1 or Level 2 provides enough depth." },
      { q: "Should we combine Level 3 with evacuation training?", a: "Yes, that is a sensible pairing for high-risk sites. Evacuation training gets the workforce out safely while the first-aider attends to casualties. Running both as one programme leaves fewer gaps than booking a single course on its own." },
      { q: "Can First Aid Level 3 be delivered on our site?", a: "Yes. RSTL Centre delivers First Aid Level 3 on site at your premises, at its centres in Midrand, Durban and Mthatha, or online. On-site delivery lets you train a full group together and keeps your staff close to operations." },
      { q: "Do we need Level 3 if we already have a clinic nearby?", a: "Often not. If a clinic or emergency service can reach your site quickly, Level 1 or Level 2 may be enough. Level 3 is most valuable where help is genuinely delayed, so assess your response times honestly before you decide." },
    ],
    closingHeading: "Booking training for your team",
    courseLinks: [
      { href: "/courses/first-aid-level-1", label: "First Aid Level 1" },
      { href: "/courses/first-aid-level-2", label: "First Aid Level 2" },
      { href: "/courses/emergency-evacuation-training", label: "emergency evacuation training" },
      { href: "/courses/first-aid-level-3", label: "First Aid Level 3 course" },
    ],
  },
  {
    slug: "basic-firefighting-training-employers",
    title: "Basic Firefighting Training for Your Team: The Employer Legal Duty",
    metaTitle: "Basic Firefighting: An Employer Duty",
    metaDescription: "Understand your fire safety duty as an employer, who needs basic firefighting training, and how it differs from fire marshal and equipment training.",
    primaryKeyword: "basic firefighting training",
    secondaryKeywords: ["firefighting training for employees", "fire marshal training", "fire safety training south africa", "fire training for employers"],
    category: "Business",
    date: "2026-12-17",
    readMinutes: 7,
    excerpt: "What South African employers must provide for fire safety, who needs basic firefighting training, and how it fits with fire marshal duties.",
    intro: [
      "Basic firefighting training is one of the clearest duties an employer carries, yet many businesses only discover the gap when something goes wrong. The Occupational Health and Safety Act 85 of 1993, together with local municipal fire by-laws, requires you to take reasonable steps to prevent fire and to protect the people in your workplace. That includes trained staff who can respond before the fire service arrives. This guide explains what the law expects, who to train, and how the different fire courses fit together.",
    ],
    closing: [
      "Meeting your fire safety duty starts with a risk assessment and a training plan for your team. RSTL Centre can train your workforce in [basic firefighting](/courses/basic-firefighting) at R650 per learner, with negotiable group rates, and can add [fire marshal training](/courses/fire-marshal) for the staff who will lead a response. Delivery is available on site, at a centre, or online. Review the course pages, then [contact RSTL Centre](/contact) for a quote for your team.",
    ],
    sections: [
      {
        heading: "What does the law require from your business?",
        paragraphs: [
          "The OHS Act 85 of 1993 places a general duty on employers to provide a safe working environment, which includes fire precautions. Municipal fire by-laws add local requirements on equipment, alarms and escape routes. Together they mean your business must assess fire risk and provide trained people to respond. The exact detail depends on your premises and by-law.",
          "Fire safety is not a single rule that fits every building. A small workshop and a large warehouse carry different risks, and your by-law may set specific expectations about extinguishers, signage and the number of trained staff. What the law does not do is let an employer rely on the fire service alone. Trained employees, working to a clear plan, are the first line of defence. That is where basic firefighting training comes in, and it is as much about prevention and early response as it is about fighting flames.",
        ],
      },
      {
        heading: "Who needs basic firefighting training?",
        paragraphs: [
          "Basic firefighting training suits the general workforce, especially where fire is a real risk. Factories, warehouses, workshops, kitchens and any site storing flammable materials benefit most. Training a spread of employees across shifts means someone trained is always on duty. It is the foundation course in fire safety.",
          "The logic is simple. If only one person is trained and they are off site, the workforce is exposed. Training a group across departments and shifts builds resilience and gives you people who can act in the first critical moments. Basic firefighting covers how fires start and spread, how to choose and use the right extinguisher, and how to raise the alarm and evacuate safely. For teams expected to take a more formal role in your emergency plan, RSTL Centre also offers [fire marshal training](/courses/fire-marshal), which builds on the fundamentals.",
        ],
      },
      {
        heading: "How do the fire courses differ?",
        paragraphs: [
          "Fire safety training comes in layers, and each course serves a different role. Basic firefighting equips the general workforce to respond in the first moments of a fire. Fire marshal training prepares nominated staff to lead an evacuation and manage the response. Fire equipment inspector training covers the inspection and upkeep of fire equipment. The table below compares them for an employer.",
        ],
        table: {"head": ["Course", "Who it suits", "What it focuses on", "Price"], "rows": [["[Basic Firefighting](/courses/basic-firefighting)", "The general workforce on any site", "How fires start, extinguisher use, alarms and evacuation", "R650"], ["[Fire Marshal](/courses/fire-marshal)", "Nominated staff who lead the response", "Emergency coordination, evacuation leadership and clear roles", "Request a quote"], ["[Fire Equipment Inspector](/courses/fire-equipment-inspector)", "Staff responsible for fire equipment", "Inspection, maintenance and record keeping for fire equipment", "Request a quote"]]},
      },
      {
        heading: "What must the employer provide?",
        paragraphs: [
          "Every employer must provide the equipment, training and planning needed to manage fire risk. That means suitable fire equipment, clear escape routes and alarms, and enough trained people to use them. It also means a written plan and records showing you have taken the duty seriously. The detail follows your risk assessment and local by-law.",
          "Start with the risk assessment, because it drives everything else. Identify the fire hazards on your premises, the number of people who use the building, and the routes they would take to escape. From there, decide how many staff to train and which course fits each role. Keep the training current, and record who attended and when, so the evidence is ready if an inspector or a client asks. None of this is paperwork for its own sake. It is how you turn a legal duty into a workforce that knows what to do. Review the plan whenever the building, the work or the number of people on site changes, so the training keeps pace with the risk.",
        ],
      },
      {
        heading: "How do you book fire training for a team?",
        paragraphs: [
          "Basic firefighting training costs R650 per learner at RSTL Centre. The course runs as a short, practical session and can be delivered on site at your premises, at a centre, or online. Group rates are negotiable, and classes run daily with no waiting period, so booking for a team is straightforward.",
          "To get the most from the booking, decide first who needs which course. Most employers put a spread of the general workforce through basic firefighting, then nominate a smaller group for fire marshal duties, and assign someone to look after equipment. RSTL Centre has centres in Midrand, Durban and Mthatha and can train your team where they work. Tell us your numbers, your site and your fire risks, and we will help you build a programme that matches your emergency plan. If you are unsure which course suits which role, we can advise before you commit to a booking.",
        ],
      },
    ],
    faqs: [
      { q: "Is firefighting training a legal requirement for employers?", a: "Every South African employer has a general duty under the OHS Act 85 of 1993 to provide a safe workplace, which includes fire precautions. Municipal fire by-laws add local requirements. Combined, they mean you must assess fire risk and provide trained people, so training is a practical part of meeting that duty." },
      { q: "Who should attend basic firefighting training?", a: "It suits the general workforce, especially in factories, warehouses, workshops, kitchens and any site storing flammable materials. Train a spread of employees across departments and shifts rather than one person, so a trained responder is always on duty when a fire starts." },
      { q: "How much does basic firefighting training cost?", a: "Basic firefighting training is R650 per learner at RSTL Centre. Group rates for a team are negotiable, and classes run daily with no waiting period. Fire marshal and fire equipment inspector courses are quoted separately because they suit different roles." },
      { q: "What is the difference between basic firefighting and fire marshal training?", a: "Basic firefighting equips the general workforce to respond in the first moments of a fire. Fire marshal training prepares nominated staff to lead an evacuation and coordinate the response. The two work together, with marshals directing and the trained workforce acting on the fundamentals." },
      { q: "Can fire training be delivered at our premises?", a: "Yes. RSTL Centre delivers basic firefighting and related fire courses on site at your premises, at its centres in Midrand, Durban and Mthatha, or online. On-site delivery suits teams because it removes travel and lets you train a full group together." },
      { q: "How often should we refresh fire training?", a: "There is no single number that fits every site. Review your training after any fire incident, when your operations or premises change, and on a cycle that matches your risk and any by-law or client requirement. Keep records of who attended so the evidence stays current." },
      { q: "What equipment must an employer provide for fire safety?", a: "Your duty is to provide suitable fire equipment, clear escape routes and alarms, and trained people to use them. The detail follows your risk assessment and your local by-law. Someone should also be responsible for inspecting and maintaining the equipment and keeping records of it." },
    ],
    closingHeading: "Booking training for your team",
    courseLinks: [
      { href: "/courses/fire-marshal", label: "fire marshal training" },
      { href: "/courses/basic-firefighting", label: "Basic Firefighting" },
      { href: "/courses/fire-equipment-inspector", label: "Fire Equipment Inspector" },
    ],
  },
  {
    slug: "hand-and-power-tools-safety-training",
    title: "Hand and Power Tools Safety Training for Workshops and Sites",
    metaTitle: "Hand and Power Tools Safety Training",
    metaDescription: "Hand and power tools safety training for South African employers: the legal duty to train tool users, what the R800 course covers and how to book your team.",
    primaryKeyword: "hand and power tools safety training",
    secondaryKeywords: ["power tools safety training", "tool safety training for employees", "workshop safety training south africa", "hand tool safety course"],
    category: "Business",
    date: "2026-12-17",
    readMinutes: 7,
    excerpt: "The employer's duty to train workers who use hand and power tools, what the R800 RSTL Centre course covers, and when a refresher makes sense for your team.",
    intro: [
      "Hand and power tools safety training teaches your team to select, inspect and use the tools they handle every day without injury. For an employer it is not an optional extra bolted on to induction. The Occupational Health and Safety Act 85 of 1993 places a general duty on every employer to give workers the information, instruction, training and supervision they need to work safely, and hand and powered tools sit squarely inside that duty.",
      "Most workshop injuries do not come from a machine doing something unexpected. They come from a familiar drill, grinder, chisel or nail gun used without the right guard, the right check or the right technique. Training closes that gap.",
    ],
    closing: [
      "If you are costing tool safety for a workshop, a maintenance team or a construction crew, start with the [Hand and Power Tools Safety course](/courses/hand-and-power-tools) at R800 per learner, then tell us your team size, your site and your dates. We will [put together a quote for your team](/contact) and confirm the delivery format that suits you best, whether that is on site at your premises or at one of our training centres.",
    ],
    sections: [
      {
        heading: "What does hand and power tools safety training cover?",
        paragraphs: [
          "Hand and power tools safety training covers three core skills: choosing the right tool for the task, inspecting it before every use, and using it within its design limits. The course also deals with guards and safety devices, the correct personal protective equipment, safe handling of cables and power sources, and the correct action when a tool is damaged or unsafe.",
          "Beyond the tool itself, the course looks at the person and the workplace. That means housekeeping, safe storage, preventing trailing leads and clutter, and the discipline of switching off and isolating a tool before changing a blade or a bit. Where several trades share a site, it also covers how to keep one team's tool work from endangering another.",
        ],
      },
      {
        heading: "Why must employers train workers who use hand and power tools?",
        paragraphs: [
          "The OHS Act does not name hand and power tools in a single clause, but it does require you to train workers on the hazards they actually face. The General Safety Regulations require safe systems of work and competent supervision, and an untrained tool user is neither safe nor properly supervised, which puts the duty back on you as the employer.",
          "The practical cost is what usually gets the attention. Cuts, eye injuries, hand injuries and electric shocks are common, treatable and largely preventable, and each one carries lost time, a possible COIDA claim under the Compensation for Occupational Injuries and Diseases Act 130 of 1993, and a paper trail an inspector can ask to see. Showing that your tool users were trained is the simplest proof that you took the duty seriously.",
        ],
      },
      {
        heading: "Which tools cause the most injuries in a workshop or on site?",
        paragraphs: [
          "The table below groups the tools your teams use most and the main hazard each one carries. It is not so much a ranking of danger as a map of where training has to be specific, because the rule that protects a chisel user is not the rule that protects someone working on a cutting wheel.",
          "The pattern is that the tool matters less than the habit. A trained operator checks the guard, the wheel rating and the cable before the job starts, and does not remove a safety device to save a minute.",
        ],
        table: {"head": ["Tool group", "Main hazard", "What training must drill in"], "rows": [["Hand tools (chisels, spanners, hammers, knives)", "Cuts, struck hands, flying fragments from a mushroomed head", "Right size for the job, inspection for damage, correct grip and body position"], ["Powered drills and impact drivers", "Entanglement, eye injury, kickback, electric shock", "Bit selection, securing the work, cable checks, dust and eye protection"], ["Angle grinders and cutting wheels", "Wheel burst, sparks, burns, severed fingers", "Correct wheel for the speed, guard in place, no forcing, isolation before a wheel change"], ["Cut-off saws", "Kickback, blade contact, dust and noise", "Two-handed grip, cut technique, water or dust control, hearing protection"], ["Nail guns and staplers", "Punctures, unintended firing", "Treating it as loaded, no hands in the line of fire, correct contact pressure"], ["Abrasive and bench tools", "Entanglement, being drawn in, flying debris", "Guards fixed, no loose clothing, correct feed direction, safe starting and stopping"]]},
      },
      {
        heading: "What does the R800 course cover?",
        paragraphs: [
          "The RSTL Centre Hand and Power Tools Safety course is R800 per learner for one day, and it is written for the people who use the tools rather than for a specialist trade. Learners work through tool selection, pre-use inspection, guarding, personal protective equipment and safe use across the common hand and powered tools found on a site or in a workshop.",
          "Delivery is flexible. The course can run at your premises so the trainer works with the tools and the layout your team actually uses, at one of our centres, or online for the theory. Where your team leans heavily on powered tools, the [Power Tools course](/courses/power-tools) takes the same subject further, and the [Hand and Power Tools Safety course page](/courses/hand-and-power-tools) sets out exactly what is included.",
        ],
      },
      {
        heading: "Do tool certificates expire, and when do refreshers make sense?",
        paragraphs: [
          "The law does not set a fixed expiry period for hand and power tools safety training, so there is no single number of years you can point at and treat as a deadline. Refresher timing is a judgement you make as the employer, based on the risk in the work, staff turnover and how much the tool work itself changes.",
          "A few triggers are worth building into your planning. Bring a worker back for a refresher after a long gap away from the tools, after a near miss or an incident, when you introduce a new tool or a new type of cutting wheel, and when a supervisor notices habits slipping on site. For the certificate itself, check what your client, your insurer or a tender asks for rather than assuming a standard period applies, because none is written into the law.",
        ],
      },
    ],
    faqs: [
      { q: "Which workers should attend hand and power tools safety training?", a: "Anyone whose job involves using hand tools or powered tools, and the supervisors who oversee them. That covers workshop staff, maintenance teams, construction and civil crews, and any employee who picks up a drill, grinder, cut-off saw or nail gun. You decide the list from your own risk assessment and your work." },
      { q: "Is hand and power tools safety training a legal requirement?", a: "The OHS Act does not name these tools individually, but section 8 places a general duty on employers to provide the training and supervision workers need to work safely. A tool user who has never been trained on the hazards of the tool is hard to defend if something goes wrong." },
      { q: "How long is the RSTL Centre course?", a: "It runs for one day and costs R800 per learner. Teaching can be delivered at your premises, at a centre, or online for the theory, so the format can be shaped around your team and your site rather than the other way around." },
      { q: "How long does the certificate last?", a: "There is no fixed period written into the law for this course. The best approach is to check what your client, your insurer or a tender specifies, then set a refresher interval you can defend based on the risk in the work and how quickly your staff turn over." },
      { q: "Can you train a group of our employees on site?", a: "Yes. On site delivery lets the trainer work with the tools, the layout and the tasks your team really uses, which makes the training more useful than a generic session. Group bookings are negotiable, and you can start the conversation from our [course list](/courses)." },
      { q: "What is the difference between hand tools and power tools training?", a: "Hand tools training covers manual tools such as chisels, spanners and knives. Power tools training covers powered and abrasive tools such as drills, grinders and cut-off saws. The R800 course covers both, and the [Power Tools course](/courses/power-tools) goes deeper where powered tools dominate the job." },
      { q: "How do we arrange training for our team?", a: "Send us the courses your team needs, the number of learners and your location, and we will quote for the group. RSTL Centre runs daily classes with no waiting period, trains at Midrand, Durban and Mthatha, and can deliver on site nationally." },
    ],
    closingHeading: "Booking hand and power tools safety training for your team",
    courseLinks: [
      { href: "/courses/power-tools", label: "Power Tools course" },
      { href: "/courses/hand-and-power-tools", label: "Hand and Power Tools Safety course page" },
    ],
  },
  {
    slug: "group-and-on-site-safety-training",
    title: "Booking Safety Training for Your Whole Team: Group Rates, On-Site Delivery and a Training Matrix",
    metaTitle: "Group and On-Site Safety Training",
    metaDescription: "Group and on-site safety training for South African employers: how delivery options compare, group rates for five or more, and a training matrix for audits.",
    primaryKeyword: "group and on-site safety training",
    secondaryKeywords: ["corporate safety training booking", "on-site safety training for teams", "group training rates south africa", "employee training matrix"],
    category: "Business",
    date: "2026-12-17",
    readMinutes: 8,
    excerpt: "How to book group and on-site safety training for your workforce, compare delivery options, use group rates, and build a training matrix your auditor will accept.",
    intro: [
      "Group and on-site safety training is how most South African employers put a whole crew through the same course at the same time, without sending everyone to a venue far from the job. RSTL Centre runs it as a managed service for businesses: you tell us the team, the site and the dates, and we deliver the training on your premises, at a centre, or online.",
      "This is the page to read if you are booking for a department, a site team or a whole workforce rather than for one person. It sets out how the three delivery options compare, what group rates mean for five or more learners, and how a simple training matrix keeps your records clean when an inspector or a client asks.",
    ],
    closing: [
    ],
    sections: [
      {
        heading: "What is group and on-site safety training?",
        paragraphs: [
          "Group and on-site safety training is a booking model where an employer books a course for several learners at once and chooses where it is delivered. On-site means the trainer comes to your premises. At a centre means your team travels to a classroom in Midrand, Durban or Mthatha. Online covers the theory.",
          "The advantage is control. You keep the team together, you fit the session around your operating hours, and the trainer can build the examples around the hazards your people actually meet. For a business booking training rather than an individual attending a public course, that fit is the whole point.",
        ],
      },
      {
        heading: "How do on-site, centre and online delivery compare?",
        paragraphs: [
          "The three delivery options differ mainly in travel, cost and how closely the training can match your site. The table below sets out the trade-offs so you can pick the format that fits the team, the budget and the urgency rather than defaulting to one every time.",
          "For most employers the decision comes down to headcount and distance. The larger the team and the further you are from a centre, the more on-site delivery saves once you count travel, accommodation and lost working time rather than just the course fee.",
        ],
        table: {"head": ["Delivery option", "Best for", "What you gain", "What to weigh up"], "rows": [["On-site at your premises", "Teams of five or more, shift workers, remote sites", "No travel or accommodation cost per delegate, trainer works with your tools and layout, minimal time off the job", "Needs a suitable training space and equipment on site, plus travel time for the trainer"], ["At an RSTL Centre", "Small groups, individuals added to a public class", "Daily classes with no waiting period, fully equipped classrooms, fixed published prices", "Every delegate travels, and working time is lost getting to and from the venue"], ["Online", "Theory-heavy subjects, scattered teams", "No travel at all, theory done where staff are based, easy to schedule", "Practical, machine and hands-on elements still need a physical session"]]},
      },
      {
        heading: "Do you offer group rates for teams of five or more?",
        paragraphs: [
          "Group rates are negotiable for bookings of five or more learners, and they are worth asking about before you compare quotes on the headline course fee alone. For a team, the group rate and the delivery format usually move the total cost more than any other factor.",
          "The reason is simple. When a whole team travels to a centre, the invoice carries more than the course: there are travel days, accommodation and the working time the team is off the job. Training on your own site removes most of that, so the saving shows up even when the per learner fee is similar. Tell us the team size, the courses and the dates and we will put the number together. The published prices sit on the [course list](/courses), and group bookings are quoted on top of those.",
        ],
      },
      {
        heading: "How does a training matrix help you pass an audit?",
        paragraphs: [
          "A training matrix is a single document that maps each job role to the training it requires, the date it was completed, and the date a refresher or renewal is due. It turns a pile of certificates into one view an inspector, a client or a tender panel can read in a minute.",
          "Build yours around your roles rather than your people, so it survives staff changes. For each role, list the courses the law, your risk assessment or your client requires, then a column for evidence and a column for the next due date. Common entries include the [Health and Safety Representative course](/courses/health-and-safety-representative), first aid, working at heights and the operator courses that match your machines.",
          "A matrix earns its keep when a tender asks you to prove compliance, or when an inspector wants to see that your appointments and training line up. It also makes your budget easier to plan, because you can see a wave of renewals coming months ahead instead of scrambling when a certificate runs out.",
        ],
      },
      {
        heading: "Can you run occupational medicals for the same team?",
        paragraphs: [
          "Yes. RSTL Centre also provides occupational medicals through its [medicals service](/medicals), covering pre-employment, working-at-heights, fitness-to-work and exit assessments. Pairing the medicals with the training for the same team keeps the paperwork in one place and saves a separate trip for your staff.",
          "Mobile units cover Gauteng, Mpumalanga, Limpopo and the Free State, so a site-based team can be assessed where they work rather than travelling to a clinic. For an employer this matters because a fitness-to-work or working-at-heights medical is often a condition of putting a worker on a task, and it needs to line up with the training that goes with it.",
        ],
      },
      {
        heading: "Request a quote for your team",
        paragraphs: [
          "If you are ready to move, the fastest route is to tell us three things: the courses your team needs, how many learners are involved, and where you are. From there we will confirm whether on-site, centre or online delivery suits you best and send a group quote. Start with the [course list](/courses) to pick your subjects, add [occupational medicals](/medicals) if your site needs them, and [contact us](/contact) to book training for your whole team.",
        ],
      },
    ],
    faqs: [
      { q: "Can you train our whole team in one session?", a: "Yes. Group bookings are the normal way employers put a crew through a course, and they can be delivered on site at your premises, at a centre, or online for the theory. Tell us the team size, the courses and the dates and we will confirm the best format." },
      { q: "Do you offer discounts for larger groups?", a: "Group rates are negotiable for bookings of five or more learners. The saving comes partly from the rate and partly from the delivery format, because on-site training removes the travel, accommodation and lost working time that a centre booking adds for every delegate." },
      { q: "What is on-site training and how does it work?", a: "On-site training means the facilitator comes to your premises and runs the course there. It suits teams of five or more and works well for shift workers and remote sites. You provide a suitable training space, and the trainer builds the session around your tools and layout." },
      { q: "What is a training matrix and do we need one?", a: "A training matrix maps each role to the training it needs, the completion date and the next due date. It is not itself a legal requirement, but it is the fastest way to show an inspector, client or tender panel that your team is trained and current. Most employers with regular audits keep one." },
      { q: "Can we mix on-site training with occupational medicals?", a: "Yes. RSTL Centre offers occupational medicals as well as training, including pre-employment, working-at-heights, fitness-to-work and exit assessments. Mobile units cover Gauteng, Mpumalanga, Limpopo and the Free State, which lets both the medicals and the training reach a site-based team." },
      { q: "How quickly can you run a course for our team?", a: "RSTL Centre runs daily classes with no waiting period, so a public course can often take your learners almost immediately. For an on-site booking, timing depends on your dates and the trainer's schedule, so the earlier you tell us the better." },
      { q: "How do we get a quote for a group booking?", a: "Send us the courses your team needs, the number of learners and your location through the [contact page](/contact). We will confirm the delivery format and send a quote for the group. The published course prices are on the [course list](/courses) and group rates are quoted on top." },
    ],
    closingHeading: "",
    courseLinks: [
      { href: "/courses/health-and-safety-representative", label: "Health and Safety Representative course" },
    ],
  },
  {
    slug: "grinders-and-cut-off-saw-operator-training",
    title: "Grinders and Cut-Off Saw Operator Training for Your Team",
    metaTitle: "Grinders and Cut-Off Saw Operator Training",
    metaDescription: "Grinders operator training and cut-off saw training for South African teams: abrasive-wheel hazards, who must be trained, what the R1,250 courses cover.",
    primaryKeyword: "grinders operator training",
    secondaryKeywords: ["cut-off saw operator training", "angle grinder safety course", "abrasive wheel training south africa", "operator training for employers"],
    category: "Business",
    date: "2026-12-17",
    readMinutes: 7,
    excerpt: "Grinders operator training and cut-off saw training for employers: the hazards of abrasive wheels, who must be trained, and what the R1,250 courses cover.",
    intro: [
      "Grinders operator training prepares your team to use angle grinders and abrasive wheels safely, and cut-off saw operator training does the same for the saws used to cut masonry, steel and pavement. Both are high-risk tools, and both sit inside your duty as an employer to train workers on the hazards of the job before they pick them up.",
      "A grinder or a cut-off saw is one of the most common tools on a site and one of the most unforgiving when it goes wrong. A wheel that shatters, a saw that kicks back or a guard removed for convenience can turn a routine cut into a serious injury. The training exists to make those failures far less likely.",
    ],
    closing: [
      "If your team grinds and cuts on site, start with the [Grinders Operator course](/courses/grinders-operator) and the [Cut-Off Saw Operator course](/courses/cut-off-saw-operator) at R1,250 per learner each, then tell us your team size, your site and your dates. We will [put together a quote for your operators](/contact) and confirm whether on-site or centre delivery suits you best, so your teams are trained on the tools they actually use.",
    ],
    sections: [
      {
        heading: "What does grinders operator training cover?",
        paragraphs: [
          "Grinders operator training covers the safe use of angle grinders and the abrasive wheels they run. Learners work through wheel selection and rating, matching the wheel to the machine and the material, fitting and inspecting wheels, keeping the guard in place, and the personal protective equipment a grinder demands, including eye, face, ear and hand protection.",
          "The course also covers the habits that prevent the worst injuries: never forcing a wheel, checking the maximum speed rating, isolating the tool before a wheel change, and understanding kickback and how body position makes it more or less likely. Abrasive-wheel hazards get specific attention because a damaged or wrong-rated wheel can fail without warning.",
        ],
      },
      {
        heading: "Why are abrasive wheels and cut-off saws so hazardous?",
        paragraphs: [
          "Abrasive wheels and cut-off blades store energy at speed, and when a wheel bursts or a blade grabs, the fragments and the kickback travel fast. Cutting also throws sparks, dust and debris, and exposes the operator to noise and vibration, so the risk is a combination of impact, eye injury, burns and long-term exposure.",
          "Cut-off saws add their own dangers. They are used on hard materials such as concrete, brick and steel, which makes kickback and blade contact more likely, and the dust from cutting masonry carries a respiratory risk. Training on technique, guarding, dust control and the right blade for the material is what keeps the work controlled rather than improvised.",
        ],
      },
      {
        heading: "Who must be trained to use a grinder or a cut-off saw?",
        paragraphs: [
          "Any employee who uses a grinder or a cut-off saw as part of the job should be trained on it, along with the supervisors who oversee that work. The OHS Act 85 of 1993 places a general duty on employers to provide the training and supervision workers need, so an operator who has never been taught the hazards of the tool is difficult to defend.",
          "In practice the list runs across trades. Fabricators, welders, steel fixers, plumbers, tilers, roofers, and civil and construction crews all reach for these tools. If your risk assessment lists grinding or cutting as a task, the person doing it belongs on the training list, and the certificate becomes part of the evidence you keep.",
        ],
      },
      {
        heading: "How do the two courses compare?",
        paragraphs: [
          "The two courses share a focus on safe cutting and abrasive-wheel practice but differ in the tool and the hazards they drill. The table below sets out the comparison so you can see which fits each part of your team, and whether you need both.",
          "Many employers put the same operators through both, because a team that grinds and cuts on the same site needs competence in each tool rather than a single generic certificate.",
        ],
        table: {"head": ["Item", "Grinders Operator", "Cut-Off Saw Operator"], "rows": [["Tool covered", "Angle grinders and abrasive wheels", "Petrol and electric cut-off saws"], ["Main hazards addressed", "Wheel burst, kickback, sparks, eye and hand injury", "Kickback, blade contact, dust, noise, burns"], ["Core skills taught", "Wheel selection and rating, guarding, inspection, safe cutting", "Blade choice, two-handed grip, cut technique, dust and water control"], ["Duration", "One day", "One day"], ["Price", "R1,250 per learner", "R1,250 per learner"]]},
      },
      {
        heading: "What does the training cost?",
        paragraphs: [
          "Each course is R1,250 per learner for one day. The [Grinders Operator course](/courses/grinders-operator) and the [Cut-Off Saw Operator course](/courses/cut-off-saw-operator) are priced separately, so you only pay for the tool each learner actually uses, unless you book both for the same person.",
          "Delivery can be arranged on site at your premises, at a centre in Midrand, Durban or Mthatha, or online for the theory. For a team of five or more, on-site delivery lets the trainer work with your own grinders and saws, which is the most useful way to run practical training. Group bookings are negotiable.",
        ],
      },
      {
        heading: "Do grinder and cut-off saw certificates expire?",
        paragraphs: [
          "The law does not set a fixed expiry period for grinder or cut-off saw operator training, so there is no single number of years you can treat as a deadline. Refresher timing is a judgement you make as the employer, guided by the risk in the work, the pace of staff turnover and how much the tool work changes over time.",
          "Set a refresher interval you can defend, and bring operators back sooner after a near miss, an incident, a long gap away from the tools, or the introduction of a new machine or blade type. As always, check what your client, your insurer or a tender requires, because a specific period is often imposed by the contract rather than by regulation.",
        ],
      },
    ],
    faqs: [
      { q: "Who needs grinders operator training?", a: "Any employee who uses an angle grinder or abrasive wheel as part of the job, plus their supervisors. That covers fabricators, welders, steel fixers, plumbers, tilers and construction crews. If grinding is on your risk assessment, the operator should be trained and the certificate kept on file." },
      { q: "What is the difference between grinders and cut-off saw training?", a: "Grinders training covers angle grinders and abrasive wheels, including wheel rating and guarding. Cut-off saw training covers petrol and electric saws used to cut masonry, steel and pavement, with a focus on kickback, blade choice and dust control. Each is a separate course." },
      { q: "How much does the training cost?", a: "Each course is R1,250 per learner for one day. The Grinders Operator and Cut-Off Saw Operator courses are priced separately, so you pay only for the tool each learner uses unless you book both. Group bookings for five or more are negotiable." },
      { q: "Can you deliver this training on our site?", a: "Yes. On-site delivery lets the trainer work with your own tools and layout, which is the most useful way to run practical operator training, and it removes travel and accommodation cost for every delegate. Classes can also run at a centre in Midrand, Durban or Mthatha." },
      { q: "How long is the certificate valid?", a: "There is no fixed validity period written into the law for these courses. Set a refresher interval you can defend based on the risk and your turnover, bring operators back sooner after an incident or a change of equipment, and check what your client or a tender specifies." },
      { q: "Do we need to train grinders and cut-off saws separately?", a: "Yes. They are two different tools with different hazards and techniques, and each has its own course and certificate. Many employers book both for the same operators, because a team that grinds and cuts on the same site is expected to be competent in each tool." },
      { q: "How do we book training for our operators?", a: "Send us the courses, the number of learners and your location through the [contact page](/contact), and we will confirm the format and send a group quote. RSTL Centre runs daily classes with no waiting period and trains at Midrand, Durban and Mthatha." },
    ],
    closingHeading: "Booking operator training for your team",
    courseLinks: [
      { href: "/courses/grinders-operator", label: "Grinders Operator course" },
      { href: "/courses/cut-off-saw-operator", label: "Cut-Off Saw Operator course" },
    ],
  },
  {
    slug: "leak-detection-training-plumbing-teams",
    title: "Leak Detection Training for Plumbing and Water Teams",
    metaTitle: "Leak Detection Training for Plumbing Teams",
    metaDescription: "Leak detection training for plumbing and water teams: why employers invest, what the course covers, and how it pairs with plumbing general skills training.",
    primaryKeyword: "leak detection training",
    secondaryKeywords: ["leak detection course for plumbers", "water loss training south africa", "plumbing maintenance training", "leak detection and maintenance"],
    category: "Business",
    date: "2026-12-17",
    readMinutes: 7,
    excerpt: "Leak detection training for plumbing and water teams: why employers invest, what the course covers, and how it pairs with plumbing general skills training.",
    intro: [
      "Leak detection training equips plumbing, water and maintenance teams to find leaks quickly and accurately, before a small fault turns into a repair bill, a water loss or a damage claim. For an employer, it turns a reactive call-out habit into planned maintenance and makes your team sharper on every job they attend.",
      "Water loss is expensive, and it is often invisible until the meter, the bill or the damage tells you about it. A team trained to trace leaks methodically finds the problem faster, disturbs less of the building or the ground, and fixes it once. That is the case this course makes to a business.",
    ],
    closing: [
      "If you run a plumbing, water or maintenance team, start with the [Leak Detection and Maintenance course](/courses/leak-detection-maintenance) and consider adding the [Plumbing General Skills course](/courses/plumbing-general-skills) at R4,500 so your team can both find a leak and fix it properly. Tell us your team size, your site and your dates, and we will [put together a quote for your team](/contact) and confirm the delivery format that suits your operation best.",
    ],
    sections: [
      {
        heading: "What is leak detection training?",
        paragraphs: [
          "Leak detection training teaches a maintenance or plumbing team how to locate leaks in water systems using method rather than guesswork. Learners work through how to read a system, isolate sections, use pressure and flow tests, and apply the tools that reveal where water is escaping, including acoustic and non-destructive methods.",
          "The focus is on the whole task: finding the leak, confirming it, and deciding the best repair. Rather than digging or opening up walls on a hunch, a trained operator narrows the search area first, which reduces unnecessary damage and cuts the time and cost of the repair for the employer paying for it.",
        ],
      },
      {
        heading: "Why should employers invest in leak detection skills?",
        paragraphs: [
          "Employers invest in leak detection training because water loss, rework and emergency call-outs all carry a cost that a planned approach reduces. A team that finds leaks quickly spends less time on repeat visits, causes less damage while looking, and keeps water bills and site disruption under control in a way that is hard to achieve by reacting after a burst.",
          "There is a compliance angle too. Under the OHS Act 85 of 1993 an employer must provide workers with the training and instruction their tasks require, and maintenance and plumbing work is no exception. A trained team is also easier to insure and easier to defend, because you can show that the people doing the work were competent for it.",
        ],
      },
      {
        heading: "What does the course cover?",
        paragraphs: [
          "The Leak Detection and Maintenance course covers the practical steps of locating and managing leaks in water systems. Learners work through system layout and how to read it, isolation and sectional testing, pressure and flow measurement, and the acoustic and non-destructive techniques used to pinpoint a leak without unnecessary excavation.",
          "The course also deals with the maintenance side: how to record findings, how to decide between repair and replacement, and how to plan work so a leak is fixed properly rather than patched. For plumbing and water teams, that mix of detection and maintenance skills is what turns a fault-finding visit into a lasting repair.",
        ],
      },
      {
        heading: "How does it pair with plumbing general skills training?",
        paragraphs: [
          "Leak detection works best alongside a solid plumbing foundation, which is why employers often book it together with plumbing general skills training. Detection finds the problem; general plumbing skills make sure the repair that follows is done to a proper standard rather than treated as an emergency patch.",
          "The [Plumbing General Skills course](/courses/plumbing-general-skills) is R4,500 and builds the core competencies a plumbing team needs across installation, maintenance and repair. The [Leak Detection and Maintenance course](/courses/leak-detection-maintenance) then sharpens the fault-finding side. Booked together, they cover the full loop from finding a leak to fixing it correctly the first time.",
        ],
      },
      {
        heading: "How do the two courses compare?",
        paragraphs: [
          "The two courses serve different parts of the same job, so the table below sets out what each one covers and how they combine. It helps you decide whether your team needs the foundation, the specialist skill, or both, depending on the work they do.",
          "If your team already has plumbing experience, the leak detection course is the sharper add. If you are building a maintenance capability from the ground up, start with general skills and add detection alongside it.",
        ],
        table: {"head": ["Item", "Leak Detection and Maintenance", "Plumbing General Skills"], "rows": [["Main focus", "Tracing and confirming leaks, then planning the repair", "Core plumbing installation, maintenance and repair"], ["Best for", "Maintenance and water teams responding to leaks and losses", "Plumbing teams and new entrants to the trade"], ["Skills built", "System reading, isolation, pressure and flow testing, acoustic detection", "Pipework, joints, fittings, safe work practice and repair"], ["Delivery", "On site, at a centre, or online for theory", "On site, at a centre, or online for theory"], ["Price", "Request a quote", "R4,500 per learner"]]},
      },
      {
        heading: "How do we request a quote for our team?",
        paragraphs: [
          "Leak detection training is quoted per booking rather than sold at a fixed published price, because the right figure depends on your team size, your location and the delivery format. Send us the number of learners, your site and your dates through the [contact page](/contact) and we will put a quote together for the group.",
          "The [Plumbing General Skills course](/courses/plumbing-general-skills) is published at R4,500 per learner and can be quoted alongside the detection course if you are booking the pair. Training runs at Midrand, Durban and Mthatha, can be delivered on site at your premises, and can be taken online for the theory.",
        ],
      },
    ],
    faqs: [
      { q: "What is leak detection training?", a: "Leak detection training teaches a plumbing or maintenance team how to locate leaks in water systems using method rather than guesswork. Learners cover how to read a system, isolate sections, run pressure and flow tests, and use acoustic and non-destructive techniques to pinpoint a leak before any excavation begins." },
      { q: "Why does an employer need leak detection skills on the team?", a: "Water loss, rework and emergency call-outs all cost money, and a trained team reduces each one. A team that finds leaks quickly spends less time on repeat visits and causes less damage while looking. It also helps you show that your workers were trained for the task, which supports your duty under the OHS Act." },
      { q: "What does the Leak Detection and Maintenance course cover?", a: "It covers system layout and reading, isolation and sectional testing, pressure and flow measurement, and the acoustic and non-destructive techniques used to find a leak. It also deals with recording findings, deciding between repair and replacement, and planning work so the leak is fixed properly." },
      { q: "How much does leak detection training cost?", a: "It is quoted per booking rather than sold at a fixed published price, because the figure depends on your team size, location and delivery format. Send us those details through the contact page and we will prepare a group quote. The Plumbing General Skills course is published at R4,500 per learner." },
      { q: "Does it pair with plumbing general skills training?", a: "Yes, and many employers book the two together. Detection finds the problem; general plumbing skills make sure the repair is done to a proper standard. Plumbing General Skills is R4,500, and Leak Detection and Maintenance is quoted alongside it so the two cover the full loop from finding a leak to fixing it." },
      { q: "Can you train our water or maintenance team on site?", a: "Yes. Leak detection training can run on site at your premises, which suits water and maintenance teams who work across a site or a network, or at a centre in Midrand, Durban or Mthatha. The theory can also be taken online, which helps when your team is spread out." },
      { q: "How do we book leak detection training for our team?", a: "Send us the course, the number of learners and your location through the contact page, and we will confirm the format and send a quote. RSTL Centre runs daily classes with no waiting period, trains at Midrand, Durban and Mthatha, and can deliver on site nationally." },
    ],
    closingHeading: "Booking leak detection training for your team",
    courseLinks: [
      { href: "/courses/plumbing-general-skills", label: "Plumbing General Skills course" },
      { href: "/courses/leak-detection-maintenance", label: "Leak Detection and Maintenance course" },
    ],
  },
  {
    slug: "construction-supervisor-training-south-africa",
    title: "Construction Supervisor Training in South Africa: What the Role Requires",
    metaTitle: "Construction Supervisor Training: Key Duties",
    metaDescription: "Construction supervisor training for employers: what the Construction Regulations 2014 ask of supervisors, what a supervisor course covers, and how to book.",
    primaryKeyword: "construction supervisor course",
    secondaryKeywords: ["construction supervisor training", "construction regulations supervisor", "site supervisor safety training", "supervisor legal liability"],
    category: "Business",
    date: "2026-12-17",
    readMinutes: 7,
    excerpt: "A construction supervisor course builds the legal knowledge and inspection habits your site supervisors need to meet the duties in the Construction Regulations 2014.",
    intro: [
      "Construction supervisor training in South Africa is built around the Construction Regulations, which place specific duties on the person in charge of a site. A construction supervisor course gives your supervisors the legal knowledge, the inspection habits and the documentation skill to run a site that holds up under scrutiny. When an employer books this training, the aim is simple: fewer incidents, cleaner records and a supervisor who knows exactly what the law asks of the role. This guide explains what the role requires and how to get your team ready for it.",
    ],
    closing: [
    ],
    sections: [
      {
        heading: "What does the construction supervisor role require?",
        paragraphs: [
          "A construction supervisor is the person who runs the work on the ground and carries the day to day safety duty for it. The role requires the supervisor to plan the work, inspect the site, correct unsafe conditions, instruct the team and keep the records that show the duty was met.",
          "The role is hands on. A supervisor is expected to be on site, to see how the work is actually being done, and to act before a shortcut becomes an incident. That means walking the work front, checking that the method being used matches the method that was planned, and making sure the people doing the task are competent for it.",
          "It also means knowing what competence looks like. Under the Construction Regulations 2014, a person must be competent to carry out the duty assigned to them, and competence is the combination of training, experience and the ability to recognise and control risk in the task itself.",
        ],
      },
      {
        heading: "What do the Construction Regulations ask of a supervisor?",
        paragraphs: [
          "The regulations set the duty on the employer and the contractor, and the supervisor is the person who carries much of it on the ground. The supervisor must understand the hazards on the site, make sure safe work procedures are followed, ensure people are trained and equipped, and stop work that has become unsafe.",
          "A supervisor who has never been trained on the regulations usually learns them the hard way, through an incident or a compliance visit. The paperwork that follows an incident asks the same questions every time: who was supervising, what instruction was given, what was inspected, and what was recorded. Training builds the habit of answering those questions in advance.",
          "That matters most for the tasks that go wrong most often on a construction site: work at height, excavations, lifting operations and the movement of plant around people. A trained supervisor spots the exposure while there is still time to correct it, and knows which tasks need a permit, a method statement or a rescue plan before they start.",
        ],
      },
      {
        heading: "What does a construction supervisor course cover?",
        paragraphs: [
          "A construction supervisor course covers the supervisor legal duties, hazard identification, risk assessment, the permit and inspection systems, and the records that prove the duty was met. It is practical by design: the aim is a supervisor who can plan a safe method, brief the team and document it without being told.",
          "Content typically runs through the following areas:",
        ],
        list: [
          "The OHS Act 85 of 1993 and the Construction Regulations 2014, and what they require of the supervisor.",
          "Hazard identification and risk assessment for the tasks on site.",
          "Safe work procedures, method statements and permits to work.",
          "Site inspection, housekeeping and the control of unsafe conditions.",
          "Incident reporting, investigation and the difference between the two.",
          "Induction and toolbox talks that change what people actually do.",
        ],
      },
      {
        heading: "What does the role involve, and what does training build?",
        paragraphs: [
          "The clearest way to see the value of supervisor training is to line the daily duties up against what training adds. The table below sets the main supervisor duties beside the skill or knowledge that training builds for each one, so you can judge the gap on your own site before you book.",
        ],
        table: {"head": ["Supervisor duty", "What training builds"], "rows": [["Plan the work and the method", "Knowledge of safe work procedures and method statements"], ["Inspect the site", "A repeatable inspection routine and a sense of what to look for"], ["Correct unsafe conditions", "Confidence to stop work and the authority to act"], ["Instruct and brief the team", "Clear toolbox talks and site inductions"], ["Keep records", "Documents that stand up to a compliance review"], ["Respond to incidents", "The correct reporting and investigation process"]]},
      },
      {
        heading: "Why pair it with OHS Act and risk assessment training?",
        paragraphs: [
          "Supervisor training is strongest when it sits on top of the wider legal and risk framework. The OHS Act course gives your supervisors the parent law and its general duties, while risk assessment training (HIRA) gives them the method for identifying and rating hazards before the work starts.",
          "A supervisor who understands the [OHS Act 85 of 1993](/courses/ohs-act) can place the Construction Regulations in context, and one who can run a [risk assessment (HIRA)](/courses/risk-assessment-hira) can turn a vague worry about a task into a written control that the team follows. Employers who book the set together usually find supervisors apply all three in the same daily routine rather than treating them as separate tickets.",
          "Where supervisors carry management responsibility, [legal liability and compliance training](/courses/legal-liability-and-compliance-training) is a sensible addition, because it explains how personal duty attaches to the role. For sites where work at height is routine, [working at heights training](/courses/working-at-heights) rounds out the picture.",
        ],
      },
      {
        heading: "Booking training for your supervisors",
        paragraphs: [
          "If your supervisors are carrying the site duty without the training behind it, the fix is a booking rather than a policy. RSTL Centre runs construction supervisor training at its centres in Midrand, Durban and Mthatha, or on site at your premises anywhere in the country. Group rates are negotiable.",
          "See the [construction supervisor course](/courses/construction-supervisor) page for detail, or [contact us](/contact) to request a quote for your team.",
        ],
      },
    ],
    faqs: [
      { q: "What is a construction supervisor course?", a: "It is training that prepares a site supervisor to carry the day to day safety duty under the Construction Regulations 2014. It covers legal duties, hazard identification, risk assessment, inspections, method statements and record keeping, with the aim of a supervisor who can plan safe work and document it." },
      { q: "Do supervisors need a formal qualification for the role?", a: "The regulations require a supervisor to be competent, which means the right training, experience and ability to manage the risk in the task. A formal course is the clearest way to show that competence, and to build the inspection and documentation habits the role demands." },
      { q: "How long does construction supervisor training take?", a: "Course length depends on the programme your team needs. RSTL Centre quotes construction supervisor training to suit the group, so an employer booking several supervisors is best served by requesting a quote and confirming the days required. Daily classes run with no waiting period." },
      { q: "How much does construction supervisor training cost?", a: "Construction supervisor training is quoted per group rather than sold at a single published rate, so the price depends on the number of delegates and the delivery you choose. Request a quote for your team, and remember that group rates are negotiable for larger bookings." },
      { q: "What is the difference between a supervisor and a safety officer?", a: "A supervisor runs the work and its safety on the ground and carries a direct duty for the people doing the task. A safety officer advises, audits and monitors across the site. The two roles support each other, and a site usually needs both, trained to different levels." },
      { q: "Can the training be delivered on site for our team?", a: "Yes. RSTL Centre delivers on site at your premises, at its centres in Midrand, Durban and Mthatha, or online. On site delivery lets you train a whole supervisory team in one visit, and group rates are negotiable for larger bookings." },
      { q: "Should supervisors also do OHS Act and risk assessment training?", a: "Yes. The OHS Act course gives supervisors the parent law and its general duties, and risk assessment training gives them the method for rating hazards before work starts. Booked together with construction supervisor training, the three cover the legal, risk and site duties in one programme." },
    ],
    closingHeading: "",
    courseLinks: [
      { href: "/courses/ohs-act", label: "OHS Act 85 of 1993" },
      { href: "/courses/risk-assessment-hira", label: "risk assessment (HIRA)" },
      { href: "/courses/legal-liability-and-compliance-training", label: "legal liability and compliance training" },
      { href: "/courses/working-at-heights", label: "working at heights training" },
      { href: "/courses/construction-supervisor", label: "construction supervisor course" },
    ],
  },
  {
    slug: "stormwater-and-drainage-training-civil-contractors",
    title: "Stormwater and Drainage Training for Civil Contractors",
    metaTitle: "Stormwater and Drainage Training for Contractors",
    metaDescription: "Stormwater training for civil contractors: what the stormwater course covers, who should attend, how it differs from drainage training, and how to book.",
    primaryKeyword: "stormwater training",
    secondaryKeywords: ["stormwater course", "drainage training", "civil contractor training", "stormwater installation"],
    category: "Business",
    date: "2026-12-17",
    readMinutes: 7,
    excerpt: "Stormwater training gives your civil crews the fall, pipe laying and inspection discipline that keeps water moving and keeps completed work defensible.",
    intro: [
      "Stormwater training prepares your civil crews to install, maintain and inspect the systems that carry water away from roads, buildings and sites. For a civil contractor the risk is simple: a stormwater system that is laid at the wrong fall or joined badly fails in the first heavy rain, and the rework lands on your bill. When an employer books stormwater training for a team, the aim is work that is built right the first time. This guide covers what the work demands, what the course covers and how to book.",
    ],
    closing: [
    ],
    sections: [
      {
        heading: "Why does stormwater training matter for civil contractors?",
        paragraphs: [
          "Stormwater work is unforgiving, because a system that is laid at the wrong fall or joined badly fails in the first heavy rain. Training gives your crews the design intent, the pipe laying standards and the inspection points that keep water moving and keep the completed work defensible.",
          "Most stormwater failures are not dramatic. They show up as ponding at an inlet, a sag in a pipeline, a joint that weeps, or a structure that settles because the bedding was wrong. Each one is cheap to prevent during construction and expensive to fix once the road is reinstated.",
          "For contractors working for municipalities and provincial roads departments, the pressure is higher again. Those clients inspect, they hold retention, and they expect the work to comply with the drawings and the specifications. A crew that understands why the fall matters and where the inspection points sit is a crew that passes handover without argument.",
        ],
      },
      {
        heading: "What does the stormwater course cover?",
        paragraphs: [
          "The stormwater course covers the components of a stormwater system, the fall and gradient that make it drain, pipe laying and jointing, inlet and outlet structures, and the inspection and maintenance routines that keep it working. It is practical and site focused.",
          "Content typically runs through the following areas:",
          "Crews who already lay pipes benefit from the [pipe laying and jointing course](/courses/pipe-laying-jointing), and teams building the road itself often pair this with [roadworks training](/courses/roadworks) and [paving and kerbs](/courses/paving-and-kerbs) so the whole package is covered in one programme.",
        ],
        list: [
          "The parts of a stormwater system, from kerb inlets and catch pits to pipelines and outfalls.",
          "Fall, gradient and why level is checked before cover.",
          "Pipe laying, bedding, jointing and backfill to specification.",
          "Concrete structures such as headwalls, culverts and manholes.",
          "Testing, inspection and the records that support handover.",
          "Routine maintenance, cleaning and the causes of blockages.",
        ],
      },
      {
        heading: "What is the difference between stormwater and drainage training?",
        paragraphs: [
          "Stormwater training deals with surface water and runoff moving through the ground and along roads, while drainage and rainwater systems training deals with the wastewater and rainwater plumbing that serves buildings and connects to the municipal network. The two are related but they are not the same job, and the table below sets out the difference.",
          "The [drainage and rainwater systems course](/courses/drainage-rainwater-systems) runs at R4,500, and it suits plumbing and building services teams more than road crews. Stormwater training is quoted per group, so request a quote for the mix of delegates you have.",
        ],
        table: {"head": ["Aspect", "Stormwater systems", "Drainage and rainwater systems"], "rows": [["What it carries", "Surface water and runoff from roads, roofs and paved areas", "Wastewater and rainwater plumbing within a site"], ["Where it sits", "In the ground and along road reserves", "Inside and around buildings, to the connection"], ["Main risk", "Flooding, subsidence and blocked inlets", "Leaks, poor fall and connection failures"], ["Typical course", "Stormwater installation and maintenance", "Drainage and rainwater systems"]]},
      },
      {
        heading: "Who on your team should attend?",
        paragraphs: [
          "The people who benefit most are the ones who control how the work is executed on the ground. That usually means pipe layers, gangers, foremen, site supervisors and the apprentices who will build these systems for years to come.",
          "A foreman who has done the training can set the level, check the bedding and call the inspection at the right time rather than after the trench is backfilled. Supervisors who understand the specification can challenge a shortcut before it is buried. Sending a small group, rather than one person, is what changes how the crew works day to day.",
        ],
      },
      {
        heading: "Why do crews need to understand maintenance as well as installation?",
        paragraphs: [
          "A stormwater system only works if it keeps flowing, and most complaints a municipality receives are about blockages and ponding rather than collapsed pipes. Training that covers cleaning, inspection and the causes of blockage gives your crews the maintenance mindset that protects the asset after handover.",
          "Blockages usually start small: silt and debris that collect at an inlet, a catch pit that is never cleaned, vegetation that takes hold in a channel. None of it is dramatic, and all of it is preventable with a routine. A crew that knows where a system is most likely to choke can build in the access and the falls that make future cleaning possible.",
          "For a contractor, that knowledge also protects the defects liability period. If a system you built blocks within that window, you carry the call out. Teaching your teams to build for maintenance rather than only for the day of handover is how you reduce that exposure and keep the client relationship intact.",
        ],
      },
      {
        heading: "Booking training for your civil crew",
        paragraphs: [
          "If your crews are laying stormwater to a specification they have never been trained on, the fix is a booking rather than a bigger snag list. RSTL Centre runs stormwater and drainage training at its centres in Midrand, Durban and Mthatha, or on site at your premises anywhere in the country. Group rates are negotiable.",
          "See the [stormwater course](/courses/stormwater) page for detail, or [contact us](/contact) to request a quote for your team.",
        ],
      },
    ],
    faqs: [
      { q: "What is stormwater training?", a: "It is training that prepares a crew to install, maintain and inspect stormwater systems to specification. It covers system components, fall and gradient, pipe laying and jointing, structures, testing and the inspection records that support handover." },
      { q: "Who should attend stormwater training?", a: "The people who control how the work is built: pipe layers, gangers, foremen and site supervisors, along with apprentices. Sending a small group rather than one person is what changes how the crew works day to day." },
      { q: "How much does stormwater training cost?", a: "Stormwater training is quoted per group, so the price depends on the number of delegates and the delivery you choose. The related drainage and rainwater systems course runs at R4,500. Request a quote for your team, and note that group rates are negotiable." },
      { q: "What is the difference between stormwater and drainage training?", a: "Stormwater training covers surface water and runoff in the ground and along road reserves. Drainage and rainwater systems training covers the wastewater and rainwater plumbing that serves buildings and connects to the municipal network." },
      { q: "Can stormwater training be delivered on site?", a: "Yes. RSTL Centre delivers on site at your premises, at its centres in Midrand, Durban and Mthatha, or online. On site delivery lets you train a whole crew in one visit, and group rates are negotiable for larger bookings." },
      { q: "Do municipalities require trained crews for stormwater work?", a: "Municipal and provincial clients inspect work against the drawings and specifications and often hold retention, so they expect the crew to build to standard. Training gives your team the fall, bedding and inspection discipline those handovers demand." },
      { q: "What causes most stormwater system failures?", a: "Most failures come down to fall, bedding and joints: a pipeline laid at the wrong gradient, poor bedding that lets the pipe settle, or a joint that weeps. All three are cheap to prevent during construction and expensive to fix after reinstatement." },
    ],
    closingHeading: "",
    courseLinks: [
      { href: "/courses/pipe-laying-jointing", label: "pipe laying and jointing course" },
      { href: "/courses/roadworks", label: "roadworks training" },
      { href: "/courses/paving-and-kerbs", label: "paving and kerbs" },
      { href: "/courses/drainage-rainwater-systems", label: "drainage and rainwater systems course" },
      { href: "/courses/stormwater", label: "stormwater course" },
    ],
  },
  {
    slug: "she-rep-training-for-your-business",
    title: "SHE Rep Training for Your Business: How Many Representatives You Need and What It Costs",
    metaTitle: "SHE Rep Training for Employers: Count and Cost",
    metaDescription: "How many health and safety representatives your business must appoint, what the OHS Act requires, and what SHE rep training for your team really costs.",
    primaryKeyword: "she rep training for employers",
    secondaryKeywords: ["health and safety representative training", "she rep course cost", "ohs act health and safety representative", "appoint safety representatives"],
    category: "Business",
    date: "2026-12-09",
    readMinutes: 7,
    excerpt: "A plain guide for employers on how many health and safety representatives you must appoint, what the law asks of you, and what training your team needs.",
    intro: [
      "If your business employs more than 20 people, the Occupational Health and Safety Act 85 of 1993 expects you to appoint health and safety representatives, and SHE rep training for employers is how you turn that appointment into something useful. You cannot simply name a person and move on. The Act sets out who you appoint, how you record it, and what you must train them to do. This guide explains the numbers, the duty to train, the committee that follows, and what it all costs when you book for a team.",
    ],
    closing: [
      "If your business employs more than 20 people, the appointment and the training go together. Start by confirming your headcount and premises, work out how many representatives the ratios require, and book the relevant course through our [health and safety representative course](/courses/health-and-safety-representative). If you also want your managers to understand the wider legal framework, add the [OHS Act course](/courses/ohs-act). When you are ready to move, [request a quote for your team](/contact) and RSTL Centre will confirm dates, venues and group pricing.",
    ],
    sections: [
      {
        heading: "Does your business need to appoint health and safety representatives?",
        paragraphs: [
          "Any employer with more than 20 employees must appoint health and safety representatives under section 17 of the OHS Act. You appoint them in writing, give them reasonable time to carry out their functions, and pay for the training they need. Below 20 employees the legal duty falls away, though many smaller businesses still appoint a representative because it makes day to day risk management far easier.",
          "The duty sits with the employer, not with the employee who happens to be named. Once you appoint a representative, you take on obligations: to consult them, to let them inspect the workplace, and to fund their training. Skipping the appointment because \"we are too small\" is only safe if you genuinely sit under 20 employees.",
        ],
      },
      {
        heading: "How many SHE representatives does your business need?",
        paragraphs: [
          "The number you need depends on headcount and on the type of workplace. The OHS Act uses different ratios for shops and offices than for other workplaces, so the same staff numbers can mean different appointment counts depending on what your business does. Work through the table below for your own site, and remember that the ratio is a minimum rather than a target.",
          "Many employers round down and appoint one representative for a mixed site. That works until an inspector asks to see the appointments for each area. If you run more than one premises or shift pattern, treat each as its own workplace and count the staff who actually work there.",
        ],
        table: {"head": ["Workplace type", "Employees per representative"], "rows": [["Shops and offices", "One representative for every 100 employees"], ["All other workplaces", "One representative for every 50 employees"], ["Fewer than 20 employees", "No legal duty to appoint, appoint voluntarily if useful"]]},
      },
      {
        heading: "How must the employer record the appointment?",
        paragraphs: [
          "You must put the appointment in writing and give the representative a clear written record of it. A short letter on company letterhead, signed and dated, is enough. It should name the representative, name the area or department they cover, and state the period of the appointment. Keep a copy on file. When an inspector visits, the written appointment is the first thing they ask to see, so it should be easy to find rather than buried in an inbox.",
        ],
      },
      {
        heading: "What training must a health and safety representative receive?",
        paragraphs: [
          "Section 18(3) of the OHS Act says the employer must provide a health and safety representative with the training needed to do the job, and must allow them time to attend it. The law does not name one course or one provider, but a representative who has no training cannot perform their functions properly. The practical route is a one day health and safety representative course that covers the Act, inspections, incident reporting and how to raise issues with management.",
          "Training a representative is not a once off cost you can avoid by using an internal briefing. The representative needs to understand the Act well enough to inspect, to record findings, and to sit on a committee with confidence. That is the point of booking a structured course rather than relying on on the job learning.",
        ],
      },
      {
        heading: "What about a health and safety committee?",
        paragraphs: [
          "Once you have two or more representatives, section 19 of the OHS Act requires you to establish a health and safety committee. The committee meets regularly, reviews incidents and inspections, and gives the employer a formal forum for consulting workers on safety. It usually includes the representatives and management members, and it should keep minutes. A committee only works if its members understand their roles, which brings you back to training.",
        ],
      },
      {
        heading: "What does SHE rep training cost for your team?",
        paragraphs: [
          "RSTL Centre runs its health and safety representative course at R600 per person for one day, which makes training a whole team affordable. Compare that with a single named provider that charges R2,950 for an equivalent SHE Rep course, and the case for training several representatives at once becomes clear. Group rates are negotiable, and delivery is available at your premises, at an RSTL Centre, or online.",
          "For an employer, the maths is simple. A representative who has been trained is faster at inspections, writes better reports, and helps you close out findings before an inspector arrives. Multiply R600 across the representatives your headcount requires and you have a training budget you can plan around rather than a surprise. If you are unsure how many people you need, ask for a quote based on your staff numbers and premises.",
        ],
      },
    ],
    faqs: [
      { q: "How many employees trigger the duty to appoint a representative?", a: "More than 20 employees triggers the legal duty under the OHS Act. At 20 employees or fewer you are not required to appoint a health and safety representative, though you may choose to do so. Most employers who appoint voluntarily do it to strengthen day to day safety management." },
      { q: "Does the representative have to be a manager?", a: "No. A health and safety representative is normally an employee who works in the area they represent. The Act does not require a management role. What matters is that the person is appointed in writing, has the time to carry out inspections, and receives the training needed to perform the function." },
      { q: "How long does the appointment last?", a: "The Act allows an employer and the representatives to agree a term, and in practice appointments are often made for a set period such as two years. Many employers review appointments annually. Whatever period you agree, record it in the written appointment letter and diarise the review so it does not lapse quietly." },
      { q: "Is the training compulsory for the representative?", a: "Yes. Section 18(3) places a duty on the employer to provide the training a representative needs, and to allow time to attend. The law does not prescribe one specific course, but a representative without training cannot properly inspect, report or contribute to a committee, so structured training is the practical answer." },
      { q: "How many representatives do we need for an office with 150 staff?", a: "An office is a shop or office workplace, so you need one representative for every 100 employees. With 150 staff that is two representatives. If the same 150 people worked in a factory or on a site, the ratio would be one for every 50, giving you three representatives." },
      { q: "Do representatives get paid for their safety duties?", a: "The work they do as a representative is part of their employment, so they remain on normal pay while carrying out inspections, attending training and sitting on the committee. The employer must allow reasonable time for these functions and must not treat the safety role as unpaid extra work." },
      { q: "Can RSTL Centre train our representatives on site?", a: "Yes. RSTL Centre delivers training at your premises, at its centres in Midrand, Durban and Mthatha, or online. Daily classes run with no waiting period, and group rates are negotiable. Send your headcount and locations and you will receive a quote for the whole team." },
    ],
    closingHeading: "Booking SHE rep training for your team",
    courseLinks: [
      { href: "/courses/health-and-safety-representative", label: "health and safety representative course" },
      { href: "/courses/ohs-act", label: "OHS Act course" },
    ],
  },
  {
    slug: "working-at-heights-training-employers",
    title: "Working at Heights Training for Your Site Teams: What Every Employer Must Provide",
    metaTitle: "Working at Heights Training for Employers",
    metaDescription: "What the Construction Regulations require when your team works at height, who must be trained, and how to book working at heights training for your site teams.",
    primaryKeyword: "working at heights training for employers",
    secondaryKeywords: ["working at heights course", "fall protection training", "construction regulations fall protection", "working at heights certificate validity"],
    category: "Business",
    date: "2026-12-09",
    readMinutes: 7,
    excerpt: "A practical guide for employers on the fall protection duty, who needs working at heights training, and how to plan it across a site team.",
    intro: [
      "If your people work at height, working at heights training for employers is not optional paperwork. The Construction Regulations 2014 place a clear duty on you to provide fall protection and the training that makes it work, and several other regulations reach any workplace where falls are possible. This guide explains what the law asks, who on your team must be trained, what a one day course covers, how fall protection planning fits in, and why the medical matters as much as the certificate.",
    ],
    closing: [
      "Start by listing who on your site actually works at height and who supervises or plans it, then match each group to the right course. Book the [working at heights course](/courses/working-at-heights) for the workers, add the [fall protection planning course](/courses/fall-protection-planning) for the people who compile the plan, and arrange the medicals through [occupational medicals](/medicals). When you are ready to schedule training for your team, [request a quote](/contact) and RSTL Centre will confirm dates, venues and group pricing.",
    ],
    sections: [
      {
        heading: "What does the law require when your team works at height?",
        paragraphs: [
          "The Construction Regulations 2014 require an employer to provide fall protection for anyone who may fall, and to ensure the person is trained and competent to use it. The General Safety Regulations reach other workplaces where work at height happens. In practice you must assess the fall risk, put controls in place, and make sure the worker understands the equipment and the procedure before they go up.",
        ],
      },
      {
        heading: "Who on your team must be trained to work at heights?",
        paragraphs: [
          "Anyone who works at height, and anyone who supervises or plans that work, needs training. The duty is not limited to the person on the ladder or the scaffold. A supervisor who signs off a method statement, and a planner who decides how the fall protection will be arranged, both need enough knowledge to make sound decisions. The table below shows the usual roles and what each needs.",
          "Training is not a box you tick for the whole crew on one certificate. New staff, staff moved onto height work, and staff returning after a long break should all be assessed against the task before they start.",
        ],
        table: {"head": ["Role on site", "Training needed"], "rows": [["Workers who climb or work at height", "A working at heights course covering fall protection and safe work"], ["Supervisors of height work", "The same course, plus enough knowledge to check controls"], ["Planners and safety officers", "A fall protection planning course"], ["Anyone exposed to a fall risk", "A medical assessment for working at heights"]]},
      },
      {
        heading: "What does a one day working at heights course cover?",
        paragraphs: [
          "RSTL Centre runs a one day working at heights course at R700 per person. It covers fall hazards, the hierarchy of fall protection, the inspection and correct use of harnesses and lanyards, anchor points, and safe work procedures at height. The course is built for site teams, so it can be delivered at your premises, at an RSTL Centre, or online. Daily classes run with no waiting period.",
          "The aim is to give the worker a working understanding, not a set of slogans. By the end of the day a delegate should be able to identify a fall hazard, select and check the right equipment, and know when to stop and ask before starting work. That practical judgement is what keeps a fall protection system honest on a busy site.",
        ],
      },
      {
        heading: "How does fall protection planning fit in?",
        paragraphs: [
          "A fall protection plan is the document that sets out how you will manage the risk before anyone climbs. It covers the hazard assessment, the controls chosen, the rescue arrangements, and the responsibilities on site. The Construction Regulations expect a plan where fall protection is required, and it should be specific to the site rather than a generic template. The [fall protection planning course](/courses/fall-protection-planning) prepares the people who compile and review that plan.",
          "Planning and training work together. A good plan is useless if the workers do not understand it, and a trained worker is exposed if nobody has worked out the rescue. Treat the plan as the employer's control and the training as the worker's half of the same control.",
        ],
      },
      {
        heading: "Do your workers need a medical for working at heights?",
        paragraphs: [
          "Yes. Work at height is physical work, and a fall hazard makes fitness and medical suitability part of the control. RSTL Centre offers working at heights medicals through its [occupational medicals](/medicals) service, alongside pre-employment, fitness to work and exit medicals. Mobile units cover Gauteng, Mpumalanga, Limpopo and the Free State, so a site away from the main centres can still be covered.",
          "A worker who is medically unfit for height work is a risk to themselves and to the team below. Booking the medical alongside the course saves time, and it gives you a defensible record that you checked suitability rather than assuming it.",
        ],
      },
      {
        heading: "How long is a working at heights certificate valid?",
        paragraphs: [
          "The Construction Regulations do not name a fixed number of years for a working at heights certificate, so you should not treat any single figure as a legal expiry. Many employers refresh on a cycle that suits their risk, often alongside other refresher training or when a worker returns to height work after a break. The correct approach is to set your own review period, record it, and reassess competence rather than waiting for a number the law never set.",
          "Make the review practical. If a worker has not been on a height task for a long period, or the equipment or method has changed, treat that as a reason to retrain even if the calendar says the certificate is still current. Competence, not the piece of paper, is what you are managing.",
        ],
      },
    ],
    faqs: [
      { q: "Who is responsible for fall protection on a site?", a: "The employer carries the duty to provide fall protection under the Construction Regulations 2014, and that duty flows down through supervisors and planners. In practice the employer must assess the risk, supply the controls, train the workers and arrange rescue. The responsibility cannot be handed to the worker to solve alone." },
      { q: "Does everyone on site need a working at heights certificate?", a: "No. Only people who work at height, or who supervise or plan that work, need the training. Office staff and workers who never climb are not required to hold it. Assess each role against the task and train the people who are actually exposed to a fall risk." },
      { q: "What height counts as working at heights?", a: "There is no single magic number that fits every task. The trigger is whether a person could fall and be injured, which depends on the work, the surface and the surroundings. A fall from a low height onto a hard surface can still cause serious injury, so assess the task rather than relying on a height figure." },
      { q: "Can RSTL Centre train our team on our own site?", a: "Yes. RSTL Centre delivers training at your premises, at its centres, or online. On site delivery suits teams who cannot all leave the workplace at once, and group rates are negotiable. Send your headcount, locations and preferred dates and you will receive a quote for the whole team." },
      { q: "Do we need fall protection planning as well as training?", a: "Yes. Training and planning are two halves of the same control. The plan sets out the hazards, controls, rescue arrangements and responsibilities, and the training makes sure the workers understand and can follow it. Booking both, and the medical, gives you a complete record for the task." },
      { q: "How often should we retrain our height workers?", a: "Because the law names no fixed period, set your own review cycle that matches your risk and your equipment. Many employers refresh periodically or when a worker returns to height work after a break. Retrain sooner if the method, the equipment or the site conditions change." },
      { q: "What does working at heights training cost per person?", a: "RSTL Centre charges R700 per person for the one day working at heights course. Keep in mind that cost is only part of the picture, since the medical and the planning course may also apply to your team. Group rates are negotiable when you book several delegates together." },
    ],
    closingHeading: "Booking working at heights training for your team",
    courseLinks: [
      { href: "/courses/fall-protection-planning", label: "fall protection planning course" },
      { href: "/courses/working-at-heights", label: "working at heights course" },
    ],
  },
  {
    slug: "does-your-site-need-a-scaffolding-inspector",
    title: "Does Your Site Need a Scaffolding Inspector? A Guide for Employers",
    metaTitle: "Does Your Site Need a Scaffolding Inspector?",
    metaDescription: "When your site needs a scaffolding inspector, how the role differs from the erector and supervisor, and what a scaffolding inspector course costs for your team.",
    primaryKeyword: "scaffolding inspector course",
    secondaryKeywords: ["scaffolding inspection", "scaffolding supervisor training", "scaffolding erector training", "scaffold inspection requirements"],
    category: "Business",
    date: "2026-12-09",
    readMinutes: 7,
    excerpt: "A clear guide for employers on when a scaffolding inspector is required, how the role differs from the erector and supervisor, and what the course costs.",
    intro: [
      "If you run scaffolding on site, the question of who inspects it is a legal one, not a housekeeping one. A scaffolding inspector course is the answer most employers are looking for when they search for guidance, yet the sites that publish on the topic rarely explain who actually needs the role or when it applies. This guide sets out the difference between the erector, the inspector and the supervisor, when an inspector is required, how the inspection regime works, and what the training costs.",
    ],
    closing: [
      "Work out how many scaffolds you run, how complex they are, and who is best placed to inspect them, then train that person properly. Book the [scaffolding inspector course](/courses/scaffolding-inspector) for the inspection role and the [working at heights course](/courses/working-at-heights) for safe access. When your team is ready to train, [request a quote](/contact) and RSTL Centre will confirm dates, venues and group pricing.",
    ],
    sections: [
      {
        heading: "Does your site need a scaffolding inspector?",
        paragraphs: [
          "Yes, if scaffold structures are erected on your site, someone competent must inspect them before first use and at set intervals afterwards. The Construction Regulations 2014 require scaffold inspections at defined points, and the person doing the checking must be competent for the task. That competent person may hold a dedicated inspector qualification, or may be an experienced erector or supervisor who has been trained to inspect.",
        ],
      },
      {
        heading: "What is the difference between a scaffolding erector, inspector and supervisor?",
        paragraphs: [
          "The three roles are often confused, but they carry different duties on site. An erector builds, alters and dismantles the scaffold. An inspector examines the completed structure and records its condition. A supervisor plans the work, allocates it and takes responsibility for the team doing it. The table below sets out the split. A single person can hold more than one role if they have the training and competence for each.",
          "In smaller operations one person may do all three, but you still need evidence of competence for each function. Naming someone an inspector because they have built scaffolds for years is not the same as training them to inspect against a standard and record the result.",
        ],
        table: {"head": ["Role", "Core function", "Typical qualification"], "rows": [["Scaffolding erector", "Erects, alters and dismantles scaffolds", "Scaffolding erector course"], ["Scaffolding inspector", "Inspects and records scaffold condition", "Scaffolding inspector course"], ["Scaffolding supervisor", "Plans and oversees scaffolding work", "Scaffolding supervisor course"]]},
      },
      {
        heading: "When is a scaffolding inspector required?",
        paragraphs: [
          "An inspection is required before a scaffold is first used, after it has been altered or exposed to conditions that could affect it, and at regular intervals while it stands. The Construction Regulations require these checks, and the person performing them must be competent. On many sites that means a trained inspector, particularly where the scaffold is large, complex or in public reach. On smaller sites, a trained supervisor may carry out the inspection if they are competent to do so.",
          "The practical trigger is risk. The taller, busier and more complex the scaffold, the stronger the case for a dedicated, trained inspector. Where the structure is simple and low, a competent supervisor may be enough, provided the inspection is done and recorded properly.",
        ],
      },
      {
        heading: "How does the scaffolding inspection regime work?",
        paragraphs: [
          "The inspection regime is built on records. Each inspection should confirm the structure is complete, correctly braced, properly tied in, and safe for the intended load. Findings must be recorded, and any defect that affects safety must be corrected before the scaffold is used again. A tag or board system is common, showing whether the scaffold is safe to use, pending, or out of service.",
          "Records matter because they are the proof that you managed the risk. If an incident happens, the inspection sheet and the scaffold register show what was checked and when. A missing record is almost as damaging as a missing inspection, because you cannot show that the structure was monitored at all.",
        ],
      },
      {
        heading: "What does the scaffolding inspector course cost and cover?",
        paragraphs: [
          "RSTL Centre runs the scaffolding inspector course at R700 per person. It is aimed at people who will inspect scaffolds, including experienced erectors and supervisors moving into an inspection role. The course covers the regulations, scaffold components and configurations, the inspection process, hazard identification, and how to record and act on findings.",
          "Course fees are a common search for employers, and the honest answer is that the price depends on the provider and the delivery format. At R700 per person, the RSTL Centre course is priced so that a contractor can train several people rather than one. Group rates are negotiable, and delivery is available on site, at an RSTL Centre, or online.",
        ],
      },
      {
        heading: "Should an inspector also have working at heights training?",
        paragraphs: [
          "Yes, in practice. Anyone who inspects a scaffold will usually need to access it at height, so a working at heights course belongs alongside the inspection qualification. RSTL Centre covers this through its [working at heights course](/courses/working-at-heights), which deals with fall protection, harness use and safe access. Combining the two gives your inspector both the knowledge to assess the structure and the safety grounding to get onto it.",
          "You do not want an inspector who is confident about scaffold standards but unsure about their own fall protection. Train both, and record both, so the person assessing the structure is also safe while they do it.",
        ],
      },
    ],
    faqs: [
      { q: "Is a scaffolding inspector legally required?", a: "The law requires that scaffolds be inspected by a competent person before use and at intervals, rather than naming one qualification. A dedicated training course is the clearest way to show competence. On complex or busy scaffolds a trained inspector is the sensible choice, while a competent supervisor may inspect simpler structures." },
      { q: "What is the difference between an inspector and a supervisor?", a: "An inspector examines the completed structure and records its condition. A supervisor plans the scaffolding work, allocates tasks and manages the team. The roles overlap, and one person can hold both, but the inspector focuses on checking the structure while the supervisor focuses on running the work." },
      { q: "How often should a scaffold be inspected?", a: "Inspect before first use, after any alteration, after conditions that could affect it, and at regular intervals while it stands. The exact routine depends on the site and the risk. Record each inspection and correct any safety defect before the scaffold is used again." },
      { q: "Can an experienced erector inspect without a course?", a: "Experience helps but it is not the same as competence for inspection. An inspector must check against a standard and record the result, which is a different skill from building. Training an erector as an inspector is often the most efficient route, because they already understand scaffold construction." },
      { q: "What does the scaffolding inspector course cost?", a: "RSTL Centre charges R700 per person. Fees vary between providers and delivery formats, so compare what is included. Group rates are negotiable, and the course can be delivered on site, at a centre, or online, which helps contractors train a team without stopping work." },
      { q: "Does the inspector need a medical?", a: "Where the inspector climbs the scaffold to check it, a working at heights medical is sensible and often expected. RSTL Centre offers these through its occupational medicals service, with mobile units covering several provinces. Pair the medical with the working at heights course so access and assessment are both covered." },
      { q: "Can one person cover all three scaffolding roles?", a: "Yes, if they have the training and competence for each function. A supervisor who has also completed the erector and inspector courses can run the work, build the structure and inspect it. You still need records showing competence for each role, so keep the certificates together." },
    ],
    closingHeading: "Booking scaffolding inspector training for your team",
    courseLinks: [
      { href: "/courses/working-at-heights", label: "working at heights course" },
      { href: "/courses/scaffolding-inspector", label: "scaffolding inspector course" },
    ],
  },
  {
    slug: "scaffolding-erector-training-companies",
    title: "Scaffolding Erector Training for Construction Companies",
    metaTitle: "Scaffolding Erector Training for Contractors",
    metaDescription: "Who may erect and alter scaffolding, what competence means in law, and how to book scaffolding erector training for your construction teams at R700 per person.",
    primaryKeyword: "scaffolding erector training",
    secondaryKeywords: ["scaffolding erector course", "scaffold competence", "scaffolding supervisor training", "erect scaffolding legally"],
    category: "Business",
    date: "2026-12-09",
    readMinutes: 7,
    excerpt: "A guide for construction companies on who may erect scaffolding, what competence requires, and how to train erectors, supervisors and inspectors.",
    intro: [
      "For a construction company, scaffolding erector training is a legal control before it is a skills programme. The Construction Regulations 2014 require that scaffolding be erected, altered and dismantled only by people who are competent to do it, and competence is something you have to prove rather than assume. This guide explains who may legally erect scaffold, what competence means in practice, how the erector, supervisor and inspector roles differ, and how to train a team through RSTL Centre at R700 per person.",
    ],
    closing: [
      "Map your team against the three scaffolding roles, then book the right course for each group. The [scaffolding erector course](/courses/scaffolding-erector) covers the people who build and alter scaffold, and the [scaffolding supervisor course](/courses/scaffolding-supervisor) covers the foremen who plan and run the work. When you know your headcount and dates, [request a quote for your team](/contact) and RSTL Centre will confirm venues, scheduling and group pricing.",
    ],
    sections: [
      {
        heading: "Who may legally erect or alter scaffolding?",
        paragraphs: [
          "Only a competent person may erect, alter or dismantle scaffolding under the Construction Regulations 2014. You decide who is competent, but the law expects that judgement to be based on training and experience, not on job title. A labourer who has watched scaffolding go up is not competent to erect it. An erector who has completed a recognised course, and who can work to a design or instruction, is.",
          "The employer's duty is to make sure the right person is on the task. That means assessing the work, matching it to a trained erector, and keeping the record that shows the training was done. When the structure is high, complex or loaded, the case for formal erector training becomes stronger, because the consequences of getting it wrong on a busy site are serious.",
        ],
      },
      {
        heading: "What does scaffold erector competence mean in practice?",
        paragraphs: [
          "Competence is a mix of training, experience and the ability to work safely without close supervision. A competent erector understands scaffold components and configuration, can read a scaffolding plan or follow a design, knows the sequence for erecting and dismantling, and can spot when a structure is not safe. They also work within their limit and stop when something does not look right.",
          "The word competent appears throughout the regulations for a reason. It is not a certificate you frame and forget. It is a working standard that the employee meets on the day, on the specific task, with the specific equipment. Training gives the foundation, and the employer provides the supervision and the record that ties it together.",
        ],
      },
      {
        heading: "Erector, supervisor or inspector: which course does your team need?",
        paragraphs: [
          "The three scaffolding roles need different training, and a construction company often needs all three on the same project. The erector builds and dismantles. The supervisor plans and oversees the work. The inspector checks the finished structure and records its condition. The matrix below shows which course fits which person, so you can map it onto your team rather than sending everyone on the same course.",
          "A senior team member can hold more than one role. A supervisor who has also completed the erector and inspector courses can run the job, build the structure and inspect it, which is efficient on smaller projects. Whichever way you staff it, keep the training records for each role together, because that is what you show when the work is questioned.",
        ],
        table: {"head": ["Person on your team", "Course to book", "Why"], "rows": [["Operative who builds and dismantles scaffold", "Scaffolding erector course", "They must be competent to erect and alter the structure"], ["Foreman who plans and runs the scaffolding work", "Scaffolding supervisor course", "They own the planning, sequencing and control of the team"], ["Person who checks finished scaffolds", "Scaffolding inspector course", "They inspect against a standard and record the result"]]},
      },
      {
        heading: "What does the scaffolding erector course cover and cost?",
        paragraphs: [
          "RSTL Centre runs the scaffolding erector course at R700 per person. It covers the regulations that govern scaffolding, the components and configurations, safe erection and dismantling sequences, the use of a scaffolding plan, and the safe work practices erectors must follow on site. The course is aimed at operatives who will build and alter scaffold under supervision or independently, depending on their experience.",
          "The course can be delivered at your premises, at an RSTL Centre in Midrand, Durban or Mthatha, or online. Daily classes run with no waiting period, and group rates are negotiable, which suits a contractor who needs to train a gang before a project starts. At R700 per person, training a full team is a budget line rather than a barrier.",
        ],
      },
      {
        heading: "Can you book scaffolding erector training on site for a group?",
        paragraphs: [
          "Yes. On site delivery is often the practical choice for construction companies, because a whole gang can be trained without shutting down the project for days of travel. RSTL Centre brings the course to your premises, works around your shift pattern, and trains several delegates at once. Group rates are negotiable, so the more people you book, the easier the cost is to justify.",
          "Training on site also lets the course speak to your actual work. Erectors can be walked through the components and configurations they will meet on your project rather than a generic example. If you have a mix of roles, you can combine erector, supervisor and inspector training in one booking and get the whole team to the right standard together.",
        ],
      },
      {
        heading: "How often should erectors be reassessed?",
        paragraphs: [
          "The regulations do not set one fixed refresher period for scaffolding erectors, so the sensible approach is to reassess against your risk and your records. Retrain when a worker returns after a long break, when the equipment or method changes, or when an incident shows a gap. Many employers refresh periodically as part of a wider training matrix rather than relying on a single expiry date.",
          "Reassessment is about keeping the standard honest. An erector who has not worked with scaffold for a year, or who has moved to a new type of structure, should be checked before being trusted with it. Build the review into your training matrix so it happens on schedule, not after a problem.",
        ],
      },
    ],
    faqs: [
      { q: "Is scaffolding erector training a legal requirement?", a: "The Construction Regulations 2014 require scaffolding to be erected, altered and dismantled by a competent person. Training is the clearest way to show competence, so while the law names competence rather than one course, erector training is the practical way to meet the duty. Keep the certificates as evidence." },
      { q: "How long does the erector course take?", a: "The RSTL Centre scaffolding erector course is a short, focused programme delivered over the day, with daily classes and no waiting period. It can also be run on your site for a group. The exact duration is confirmed in your booking, depending on the format you choose." },
      { q: "Can an unqualified worker help erect scaffolding?", a: "A worker must be competent to erect or alter scaffold. An untrained person can assist under the close direction of a competent erector, but they cannot take responsibility for erecting a structure. The safe approach is to train the people who will build and alter scaffold and supervise the rest." },
      { q: "What is the difference between erector and inspector training?", a: "Erector training covers building, altering and dismantling scaffold. Inspector training covers checking the finished structure and recording its condition. They are different skills, and a company often needs both. Some senior staff hold both roles, and then both courses belong in their training record." },
      { q: "How much does scaffolding erector training cost?", a: "RSTL Centre charges R700 per person for the erector course. Group rates are negotiable, so a contractor training a gang pays less per head. Delivery is available on site, at a centre, or online, which helps keep the team working while they train." },
      { q: "Can we train our whole scaffolding gang together?", a: "Yes. On site group delivery is designed for exactly that. Send RSTL Centre your headcount, locations and preferred dates, and the course can be scheduled so the team trains together without leaving the project for long. Combining erector, supervisor and inspector training in one booking works well." },
      { q: "Do erectors also need working at heights training?", a: "In practice yes. Scaffolding work is work at height, so erectors need fall protection knowledge alongside their erector training. RSTL Centre covers this through its working at heights course. Pairing the two gives your erectors the scaffold skills and the personal safety grounding the task demands." },
    ],
    closingHeading: "Booking scaffolding erector training for your company",
    courseLinks: [
      { href: "/courses/scaffolding-erector", label: "scaffolding erector course" },
      { href: "/courses/scaffolding-supervisor", label: "scaffolding supervisor course" },
    ],
  },
  {
    slug: "hazchem-dangerous-goods-training-south-africa",
    title: "Hazchem and Dangerous Goods Training: Who Needs It and What It Covers",
    metaTitle: "Hazchem Course: Who Needs It and What It Covers",
    metaDescription: "What a hazchem course covers, what the Regulations for Hazardous Chemical Agents require, which dangerous goods course suits which role, and what it costs.",
    primaryKeyword: "hazchem course",
    secondaryKeywords: ["what is hazchem training", "hazchem refresher course", "dangerous goods course", "dangerous goods handling"],
    category: "Dangerous Goods",
    date: "2026-12-03",
    readMinutes: 7,
    excerpt: "A hazchem course covers how to work safely with hazardous chemicals and dangerous goods, from labels and safety data sheets to spill response. Here is who needs which course.",
    intro: [
      "A hazchem course teaches people how to work safely with hazardous chemicals and dangerous goods, from reading a label and a safety data sheet to handling a spill without putting themselves or their colleagues at risk.",
      "The training is not the same for everyone. A warehouse operator, a long distance driver and a spill response team each need different knowledge, which is why there are several distinct courses rather than one.",
      "This guide explains what HAZCHEM covers, what the regulations require, which course suits which role, and why the refresher question should be answered by your own risk assessment rather than a number pulled from a website.",
    ],
    closing: [
      "If your workplace stores, handles or moves hazardous substances, the practical step is to match each role to the right course and book it. RSTL Centre runs [Chemical Hazards (HAZCHEM)](/courses/hazchem) and [Convey Dangerous Goods by Road](/courses/convey-dangerous-goods-by-road) at R800 each for one day, and [Controlling Hazardous and Dangerous Goods](/courses/controlling-hazardous-dangerous-goods) for supervisors. See the full [course list](/courses) or [contact us](/contact) with the substances on your site and the roles involved, and we will tell you which course fits.",
    ],
    sections: [
      {
        heading: "What HAZCHEM covers",
        paragraphs: [
          "HAZCHEM is the shorthand South African workplaces use for the training and systems that manage hazardous chemical agents and dangerous goods. It covers how substances are classified, how they are labelled, and how information about them reaches the people who work with them every day.",
          "At its simplest, the training exists so that a person meeting a chemical knows what it is, what it can do, and what to do when something goes wrong. That is a practical outcome, not a theory exercise.",
          "For the employer, the training is also a documented duty. The regulations place obligations on both sides, and the employer has to be able to show that instruction and training happened.",
        ],
      },
      {
        heading: "What the regulations require",
        paragraphs: [
          "The Regulations for Hazardous Chemical Agents, 2021 regulate information, instruction and training, the classification of hazardous chemical agents, the duties of people who may be exposed, safety data sheets, exposure assessment, labelling, air monitoring, medical surveillance, respirator zones, records and disposal.",
          "That list is long, and it is meant to be. It shows that the regulation is not only about a warning label on a drum. It reaches into how a substance is assessed, how the air is monitored, how workers are medically surveilled, and how the substance is finally disposed of.",
          "For a training buyer, the practical point is that instruction and training sit inside that framework rather than beside it. If your workplace stores or handles hazardous chemicals, the obligation to instruct and train the people who work with them is part of the same set of duties as labelling and safety data sheets.",
        ],
      },
      {
        heading: "The courses and who needs each",
        paragraphs: [
          "Different roles need different courses. Chemical Hazards (HAZCHEM) suits a workplace that stores or handles hazardous chemicals. Convey Dangerous Goods by Road is for drivers and transport operators moving dangerous loads, while warehouse and dispatch staff need identification and handling training.",
          "A workplace that only stores a few chemicals still needs the awareness level at minimum. A site that moves loads on public roads needs the transport course as well, because the risk travels with the vehicle.",
          "Warehouse and dispatch teams sit in between. They handle the goods, load them and document them, so identification training matters as much as handling. Spill response teams need the clean up course because reacting to a spill is a different skill from preventing one.",
        ],
        table: {"head": ["Course", "Who needs it", "Price"], "rows": [["Chemical Hazards (HAZCHEM)", "Workplaces that store or handle hazardous chemicals, and the staff who use them", "R800"], ["Convey Dangerous Goods by Road", "Drivers and transport operators moving dangerous loads", "R800"], ["Controlling Hazardous and Dangerous Goods", "Supervisors and managers who control storage, use and movement", "Quoted on request"], ["Hazardous Materials Awareness", "Staff who may meet hazardous materials in the course of normal work", "Quoted on request"], ["Dangerous Goods Identification", "Staff who identify and classify dangerous goods for dispatch", "Quoted on request"], ["Respond to and Clean Up a Spill", "Spill response teams", "Quoted on request"]]},
      },
      {
        heading: "Refresher training: what to check before you book",
        paragraphs: [
          "The regulations require instruction and training to be kept current, but they do not hand you one fixed refresh interval that applies to every workplace. Most employers tie a refresh to the risk assessment, the safety data sheets for the substances on site, and any change in what is stored or moved.",
          "That means the interval is a decision, not a default. If the substances, quantities or processes change, the training content changes with them. If nothing changes year to year, the case for a fixed calendar date is weaker.",
          "Before you build a schedule, confirm the interval your own client or principal contractor requires. On many sites the principal contractor sets the standard, and their requirement governs whether your team is allowed on site regardless of what your own policy says.",
        ],
      },
      {
        heading: "First aid for acute poisoning and spillage",
        paragraphs: [
          "Where dangerous or high risk substances are used, the first aider must also be trained in first aid for acute poisoning and spillage. That is a separate requirement from general first aid, and a general first aid certificate on its own does not cover it.",
          "This catches employers out. They appoint a first aider, send that person on a standard course, and assume the chemical site is covered. It is not. The chemical risk needs an added layer of first aid knowledge aimed at poisoning and spills.",
          "If your site uses or stores dangerous substances, check who your first aiders are and whether their training reaches this point. If it does not, it is a gap worth closing before an incident rather than after one.",
        ],
      },
      {
        heading: "Training that travels or arrives on site",
        paragraphs: [
          "Chemical and dangerous goods training can be delivered at a centre or on site at your premises. RSTL Centre trains at Midrand, Durban and Mthatha and can deliver nationally, so a team spread across sites can be brought onto the same standard without each person travelling.",
          "For transport operators, on site delivery is often the practical option, because drivers are hard to release for a day at a distant centre. Bringing the course to the depot keeps the disruption down to a single shift.",
        ],
      },
    ],
    faqs: [
      { q: "What is HAZCHEM training?", a: "HAZCHEM training teaches people to work safely with hazardous chemical agents and dangerous goods. It covers classification, labelling, safety data sheets, safe handling and what to do when something goes wrong, so workers understand the substances they meet." },
      { q: "Who needs a hazchem course?", a: "Any workplace that stores or handles hazardous chemicals needs at least awareness level training for the staff involved. Supervisors who control storage and movement, dispatch and warehouse staff, drivers, and spill response teams each need the course that matches their role." },
      { q: "How often must hazchem training be refreshed?", a: "The regulations require training to be kept current but do not set one fixed interval for every workplace. Most employers base the refresh on their risk assessment, the safety data sheets for substances on site, and changes to what is stored or moved. Confirm the interval your client requires." },
      { q: "Do drivers need a separate dangerous goods course?", a: "Yes. Drivers and transport operators moving dangerous loads need Convey Dangerous Goods by Road, which is a one day course at R800. It addresses the risks that travel with the load on a public road, which workplace chemical training does not cover." },
      { q: "Does a first aider need extra training on a chemical site?", a: "Yes. Where dangerous or high risk substances are used, the first aider must also be trained in first aid for acute poisoning and spillage. A general first aid certificate alone does not meet that requirement, and it is a common gap on chemical sites." },
      { q: "What is the difference between HAZCHEM and dangerous goods training?", a: "HAZCHEM training focuses on the workplace handling of hazardous chemical agents. Dangerous goods training focuses on identifying, classifying and moving dangerous loads, which matters most for transport, warehousing and dispatch roles. Many sites need both." },
      { q: "How much does a hazchem course cost?", a: "RSTL Centre charges R800 for the one day Chemical Hazards (HAZCHEM) course and R800 for the one day Convey Dangerous Goods by Road course. The other courses in the family are quoted on request, because the scope depends on the substances and the site." },
    ],
    closingHeading: "Book chemical and dangerous goods training",
    courseLinks: [
      { href: "/courses/hazchem", label: "Chemical Hazards (HAZCHEM)" },
      { href: "/courses/convey-dangerous-goods-by-road", label: "Convey Dangerous Goods by Road" },
      { href: "/courses/controlling-hazardous-dangerous-goods", label: "Controlling Hazardous and Dangerous Goods" },
    ],
  },
  {
    slug: "fire-equipment-fire-marshal-compliance",
    title: "Fire Equipment and Fire Marshal Compliance: What South African Workplaces Must Have",
    metaTitle: "Fire Equipment and Fire Marshal Compliance in SA",
    metaDescription: "Fire fighting equipment service, extinguisher choice, inspection records and marshal duties in South African workplaces, and the training that fits each role.",
    primaryKeyword: "fire fighting equipment service",
    secondaryKeywords: ["fire fighting equipment maintenance schedule", "fire extinguisher service", "fire marshal course", "fire equipment inspector"],
    category: "Emergency",
    date: "2026-12-03",
    readMinutes: 7,
    excerpt: "Fire fighting equipment service, extinguisher choice, inspection records and fire marshal duties explained for South African workplaces, with the training that fits each role.",
    intro: [
      "Fire fighting equipment service is not a job anyone can leave to memory. Someone in your business has to own the cupboard, the extinguishers, the records and the people who will act if a fire starts.",
      "That person is often handed the task with no briefing at all. There is a shelf of equipment, a file of certificates, and no clear idea of what has to happen next.",
      "This guide explains what the law expects, why the fire risk assessment comes first, how to think about the right extinguisher for the risk, and what a fire marshal actually does on the day.",
    ],
    closing: [
      "If you have just been handed the fire equipment cupboard, the fastest way to make sense of it is training. RSTL Centre runs [Basic Firefighting](/courses/basic-firefighting), [Fire Marshal](/courses/fire-marshal), [Fire Equipment Inspector](/courses/fire-equipment-inspector) and [Emergency Evacuation Training](/courses/emergency-evacuation-training), each one day at R650. We train at Midrand, Durban and Mthatha and can deliver on site nationally, which suits a team that cannot all leave the premises at once. See the full [course list](/courses) or [contact us](/contact) to book, and if you are setting up the wider workplace safety system, the [OHS Act course](/courses/ohs-act) gives you the framework behind these duties.",
    ],
    sections: [
      {
        heading: "The fire risk assessment comes first",
        paragraphs: [
          "A fire risk assessment identifies what in your premises could start a fire, who would be at risk, and what would be needed to control it. Everything else, the equipment, the signage, the training and the evacuation plan, flows out of that assessment.",
          "Doing it in that order matters. Buy extinguishers first and you end up with whatever was on special, spread around the building by intuition rather than by risk. Start with the assessment and the equipment list writes itself.",
          "The assessment looks at ignition sources, fuels, the layout of the premises, the number and location of people, and how quickly a fire could spread. It should be done by someone competent to do it and reviewed when the premises or the work changes.",
        ],
      },
      {
        heading: "Choosing the right extinguisher for the risk",
        paragraphs: [
          "The extinguisher has to suit the class of fire the risk can produce. Water and foam suit solid materials, foam and CO2 suit flammable liquids, dry powder and CO2 suit flammable gases and live electrical equipment, and a wet chemical extinguisher is used for cooking oils and fats.",
          "Putting the wrong type near a risk is worse than having none, because it invites a person to try. A water extinguisher on a burning chip fryer or on live electrical equipment can make the situation far more dangerous.",
          "The classes below are the standard reference. Match the extinguisher to the class the risk creates, and make sure the people expected to use it have been trained on the type on your site.",
        ],
        table: {"head": ["Fire class", "Typical fuel", "Extinguisher that suits it", "Relevant training"], "rows": [["A", "Wood, paper, textiles, rubbish", "Water, foam, dry powder", "Basic Firefighting"], ["B", "Flammable liquids such as petrol and solvents", "Foam, CO2, dry powder", "Basic Firefighting"], ["C", "Flammable gases", "Dry powder, CO2", "Basic Firefighting"], ["D", "Combustible metals", "Specialist dry powder", "Fire Equipment Inspector"], ["F", "Cooking oils and fats", "Wet chemical", "Basic Firefighting"], ["Live electrical equipment", "Electrical fires", "CO2, dry powder", "Basic Firefighting"]]},
      },
      {
        heading: "Inspection and maintenance in practice",
        paragraphs: [
          "There is no single service interval written into the OHS Act that applies to every site. The requirement flows from the employer general duty under the Act and the fire risk assessment for the premises, and the equipment supplier and the insurer have their own requirements as well.",
          "That is the honest position, and it is why a universal rule found online should be treated with care. Many sites tie equipment servicing to their annual insurance and compliance cycle, which is a practical anchor rather than a legal one.",
          "A workable schedule usually has two layers. Trained staff do regular visual checks, confirming each extinguisher is in place, unobstructed, sealed and showing pressure in the correct range. Then a competent person or service provider handles the deeper inspection and servicing.",
          "The records matter as much as the work. Each check should be dated and signed, and the file should show what was checked, who checked it and what was found. When an insurer or an inspector asks, the file is the evidence that the duty was taken seriously.",
        ],
      },
      {
        heading: "Who signs off on equipment",
        paragraphs: [
          "The employer carries the legal duty, and in practice it is delegated to a named person who is competent to do it. On many sites that person is the one who has completed the Fire Equipment Inspector course. Naming that person in writing removes the grey area that lets a cupboard sit unchecked for months.",
          "That person does not have to be a firefighter. They need to know what equipment is on site, what condition it should be in, how to record its state, and when to call in a service provider. It is a record keeping and judgement role as much as a technical one.",
          "Where the site is large or the risks are unusual, the inspection and servicing work may sit with an outside provider. Even then, someone inside the business has to own the schedule and the file, otherwise the paperwork quietly lapses.",
        ],
      },
      {
        heading: "What a fire marshal and evacuation team do on the day",
        paragraphs: [
          "A fire marshal clears the area, raises the alarm, guides people towards the meeting point and accounts for them. It is a role that depends on training and practice, because in a real fire nobody has time to read a plan.",
          "Marshals are usually supported by an evacuation team with specific jobs. Someone checks a floor or a wing, someone directs people at the exits, someone holds the meeting point and confirms who has arrived, and someone communicates with the fire service.",
        ],
      },
      {
        heading: "Emergency evacuation planning",
        paragraphs: [
          "An emergency evacuation plan covers how the alarm is raised, who the marshals are, where the meeting point is, and how people are accounted for. It has to account for anyone who cannot self evacuate, including staff or visitors with mobility difficulties.",
          "That last point is the one most plans miss. A person in a wheelchair, a worker on crutches after an injury, or a visitor who does not know the building needs a named plan, not an assumption that someone will help.",
          "Drills are what turn the plan into a habit. Run them, record them, and change the plan when the drill shows a weakness. A drill that only confirms everyone knows the front door is not doing much work.",
        ],
      },
      {
        heading: "The courses and what they cost",
        paragraphs: [
          "RSTL Centre runs four one day courses at R650 each. [Basic Firefighting](/courses/basic-firefighting) covers fire behaviour, extinguisher types and practical use. [Fire Marshal](/courses/fire-marshal) covers the marshal role during an evacuation. [Fire Equipment Inspector](/courses/fire-equipment-inspector) covers inspection and record keeping. [Emergency Evacuation Training](/courses/emergency-evacuation-training) covers the plan and the drills.",
        ],
      },
    ],
    faqs: [
      { q: "Does the OHS Act set a fire extinguisher service interval?", a: "No single interval in the Act applies to every site. The requirement flows from the employer general duty, the fire risk assessment, and the equipment supplier and insurer requirements. Confirm the interval that applies to your own premises before you set a schedule." },
      { q: "How often should extinguishers be serviced?", a: "There is no universal legal interval you can safely copy from a website. Many sites tie servicing to their annual insurance and compliance cycle. Check what your insurer and your equipment supplier require, and build the schedule around those requirements." },
      { q: "Which extinguisher do I need on site?", a: "It depends on the fire risk. Water and foam suit solids, foam and CO2 suit flammable liquids, dry powder and CO2 suit gases and live electrical equipment, and wet chemical suits cooking oils and fats. The fire risk assessment decides what is needed where." },
      { q: "What does a fire marshal do?", a: "A fire marshal clears the area, raises the alarm, guides people to the meeting point and accounts for them. Marshals are trained and drilled so the actions happen automatically, because a real evacuation leaves no time to read a plan." },
      { q: "Do I need a fire risk assessment?", a: "Yes. It identifies what could start a fire, who is at risk and what controls are needed, and it drives the equipment, signage, training and evacuation plan. Without it, equipment and procedures are guesswork rather than decisions." },
      { q: "What must an evacuation plan include?", a: "It should cover how the alarm is raised, who the marshals are, the meeting point, and how people are accounted for. It must also provide for anyone who cannot self evacuate, including staff or visitors with mobility difficulties." },
      { q: "What does the fire training cost?", a: "RSTL Centre charges R650 per learner for each one day course: Basic Firefighting, Fire Marshal, Fire Equipment Inspector and Emergency Evacuation Training. Group bookings are negotiable and training can be delivered on site at your premises." },
    ],
    closingHeading: "Book fire and evacuation training",
    courseLinks: [
      { href: "/courses/basic-firefighting", label: "Basic Firefighting" },
      { href: "/courses/fire-marshal", label: "Fire Marshal" },
      { href: "/courses/fire-equipment-inspector", label: "Fire Equipment Inspector" },
      { href: "/courses/emergency-evacuation-training", label: "Emergency Evacuation Training" },
      { href: "/courses/ohs-act", label: "OHS Act course" },
    ],
  },
  {
    slug: "incident-investigation-report-template-south-africa",
    title: "Incident Investigation Report Template: What a South African Report Must Contain",
    metaTitle: "Incident Investigation Report: SA Requirements",
    metaDescription: "A South African incident investigation report, from the first hour on scene to signed findings, plus COIDA's 7 day and 14 day duties for employers in SA.",
    primaryKeyword: "incident investigation report template south africa",
    secondaryKeywords: ["incident investigation report example", "incident investigation report format", "accident investigation report", "incident investigation course"],
    category: "Compliance",
    date: "2026-09-28",
    readMinutes: 7,
    excerpt: "What a South African incident investigation report must contain, from the first hour on scene to signed findings, plus COIDA's 7 day and 14 day reporting duties.",
    intro: [
      "Search for an incident investigation report template south africa and most of what comes back was written for another country. American and Canadian formats dominate the results, and their forms, duties and deadlines belong to their own regulators. A South African investigation answers to South African law, and the report has to reflect that.",
      "An investigation is not a hunt for somebody to blame. It is how a workplace finds out what actually caused an incident, stops the same thing happening again, protects its legal position, and gives a Compensation Fund claim the evidence it needs.",
      "The difference between a report that holds up and one that falls apart is usually the first hour on scene and the way the causes are separated at the end.",
    ],
    closing: [
      "The [Accident and Incident Investigation course](/courses/accident-and-incident-investigation) runs one day and costs R700. The [COIDA course](/courses/coida) runs one day at R650 and covers the reporting duties and the Compensation Fund process. [Risk Assessment HIRA](/courses/risk-assessment-hira) at R700 shows how to find the hazards the report will measure the site against.",
      "RSTL Centre runs these courses at its Midrand, Durban and Mthatha centres and on site nationally, Monday to Friday, 08:00 to 16:30, with Saturday sessions by arrangement. See the full list on the [courses page](/courses) and send your booking through the [contact page](/contact).",
    ],
    sections: [
      {
        heading: "Why Investigate an Incident at All",
        paragraphs: [
          "An investigation has four jobs. It finds the cause of the incident, it prevents a repeat, it protects the employer's legal position, and it supports a COIDA claim for the injured person. A report that does all four is a working document. A report written to look good in a file does none of them.",
          "Finding the cause comes first, because everything else follows from it. A workplace that knows the immediate cause and the root cause can fix both. One that stops at the immediate cause will meet the same problem again on another shift, in another area, with another person.",
          "The legal position matters more than most employers realise. A complete, dated and signed report is evidence that the employer ran a proper system. The COIDA link is practical too: the claim for an injury on duty needs the facts recorded while they are still fresh.",
        ],
      },
      {
        heading: "What to Do in the First Hour",
        paragraphs: [
          "In the first hour, make the area safe and get the injured person medical care. Then secure the scene, note who was there, photograph the position of equipment and people before anything is moved, and record the conditions at the time. Notify the people who need to know, and do not start working out whose fault it was.",
          "Equipment often has to be moved to reach someone, and that is fine. Photograph and mark the position first, then move it. Write down the time of the incident and the time help arrived.",
          "Check the reporting clock as well. An injury on duty must be reported to the Compensation Fund within 7 days of the employer receiving notice of it, so the report starts from the moment the employer is told.",
        ],
      },
      {
        heading: "How to Gather Evidence and Interview Witnesses",
        paragraphs: [
          "Evidence gathering should be broad and careful. Take photographs and sketches, keep the equipment involved, and collect the documents that describe the task: the risk assessment, training records, medical records, maintenance records and inspection logs. Interview witnesses separately and soon, ask open questions, and write their answers in their own words. Never put the answer inside the question.",
          "Leading a witness is the easiest mistake to make. Asking whether the guard was missing tells the witness what you expect to hear. Asking them to describe what they saw lets them tell you. The two questions produce very different statements, and only one of them survives scrutiny.",
          "Keep witnesses apart until each has given an account, so their memory does not merge with someone else's. Where accounts contradict each other, record the contradiction rather than smoothing it over. A written statement should be dated and signed by the witness, in their words, not yours.",
        ],
      },
      {
        heading: "Immediate Cause and Root Cause",
        paragraphs: [
          "The immediate cause is the event that produced the injury: the fall, the contact, the release, the slip. The root cause is the condition that allowed that event to happen: an unguarded opening, a task with no risk assessment, training that did not cover the method, a maintenance failure, or supervision that was not there. The report needs both.",
          "A worker falls through an open floor hatch. The immediate cause is the fall through an unguarded opening. The root cause is that the opening was never barricaded, nobody checked, and the risk assessment had not identified the hatch as a fall risk at all. Fixing the barricade addresses the immediate cause. Fixing the inspection routine and the risk assessment addresses the root cause.",
          "A report that lists only the immediate cause will produce the same incident again at the next opening. That is the reason the root cause section carries the most weight when an inspector, a client or a compensation forum reads the file.",
        ],
      },
      {
        heading: "Writing Findings That Will Stand Up",
        paragraphs: [
          "Findings stand up when they are factual, dated, attributable and free of blame. State what was observed, who observed it and when. Keep evidence separate from conclusions, and label anything that is an opinion. Name conditions and systems rather than a person as the cause, then attach the corrective actions that follow.",
          "Keep the report in the safety file, and add an addendum rather than editing the original if new information arrives. A version history is easier to defend than a document that quietly changed.",
        ],
      },
      {
        heading: "The Section by Section Structure of a South African Report",
        paragraphs: [
          "A South African report follows a fixed order. It opens with the incident details and the people involved, sets out what happened, records the evidence and the witness statements, separates the immediate cause from the root cause, reviews the risk assessment that was in place, then lists corrective actions with owners and dates, and closes with signatures.",
          "There is no single prescribed South African form for every workplace, so the structure below is a model you can build in a word processor or a spreadsheet. What matters is that each section appears and that the report is signed.",
        ],
        table: {"head": ["Section", "What belongs in it"], "rows": [["Incident details", "Date, time, location, site or department, reporter, incident number"], ["People involved", "Injured person, witnesses, supervisor, first aider, treatment given"], ["What happened", "A factual sequence in plain language, with no blame"], ["Scene and conditions", "Weather, lighting, surfaces, housekeeping, guarding, equipment state"], ["Evidence gathered", "Photographs, sketches, the equipment involved, documents and records"], ["Witness statements", "Each witness's account, in their own words, dated and signed"], ["Immediate cause", "The event that produced the injury"], ["Root cause", "The condition or system failure that allowed it"], ["Risk assessment in place", "What the risk assessment said about the task, and whether it was followed"], ["Corrective actions", "Action, owner, due date, and how completion was verified"], ["Notifications and reporting", "Who was notified, when, and any Compensation Fund report"], ["Sign off", "Investigator, health and safety representative, employer, date"]]},
      },
      {
        heading: "COIDA Reporting and the Penalties That Apply",
        paragraphs: [
          "An injury on duty must be reported to the Compensation Fund within 7 days of the employer receiving notice of it, and an occupational disease within 14 days of receiving notice. Claims go through the Compensation Fund's online claim system, and the claim number is generated once the injury is reported and the information uploaded.",
          "Failing to report carries legal risk. Under section 38 of the OHS Act, a general offence carries a maximum fine of R50 000 or imprisonment of up to 1 year, or both. An act causing injury or death, judged on the culpable homicide standard, carries a maximum fine of R100 000 or imprisonment of up to 2 years, or both. These are the maximums under the 1993 principal Act, and the OHS Amendment Bill proposes increases but is not yet law.",
        ],
      },
    ],
    faqs: [
      { q: "What must a South African incident investigation report contain?", a: "It must cover the incident details, the people involved, a factual account of what happened, the scene and conditions, the evidence gathered, the witness statements, the immediate cause, the root cause, the risk assessment that was in place, corrective actions with owners and dates, and a signed sign off." },
      { q: "How soon must an injury on duty be reported?", a: "An injury on duty must be reported to the Compensation Fund within 7 days of the employer receiving notice of it. The claim is submitted through the Compensation Fund's online claim system, and the claim number is generated once the injury is reported and the information uploaded." },
      { q: "How soon must an occupational disease be reported?", a: "An occupational disease must be reported within 14 days of the employer receiving notice. That is a longer window than an injury on duty, which is 7 days. Both are employer duties, so the clock starts when the employer is told, not when the condition itself began." },
      { q: "What is the difference between immediate cause and root cause?", a: "The immediate cause is the event that produced the injury, such as a fall or contact with machinery. The root cause is the condition that allowed it, such as an unguarded opening, missing training or an inspection that never happened. A useful report names both." },
      { q: "Who should carry out the investigation?", a: "The person leading it needs to know the work and be able to question it without protecting a supervisor. Many workplaces use a small team: a supervisor from the area, a health and safety representative, and someone from outside the department. That mix reduces the risk of a narrow conclusion." },
      { q: "What are the penalties for an OHS Act offence?", a: "Under section 38 of the 1993 principal Act, a general offence carries a maximum fine of R50 000 or up to one year in prison, or both. An act causing injury or death carries a maximum fine of R100 000 or up to two years, or both. The OHS Amendment Bill proposes increases but is not yet law." },
      { q: "Should witness statements be signed?", a: "Yes. A statement should be in the witness's own words, dated, and signed by them. Read it back to confirm it is accurate, and never ask a witness to sign a version you rewrote. Signed statements carry far more weight if the matter is later challenged." },
    ],
    closingHeading: "Book Incident Investigation Training With RSTL Centre",
    courseLinks: [
      { href: "/courses/accident-and-incident-investigation", label: "Accident and Incident Investigation course" },
      { href: "/courses/coida", label: "COIDA course" },
      { href: "/courses/risk-assessment-hira", label: "Risk Assessment HIRA" },
    ],
  },
  {
    slug: "how-to-become-a-safety-officer-south-africa",
    title: "How to Become a Safety Officer in South Africa: Routes, Cost and Time (2026)",
    metaTitle: "How to Become a Safety Officer in South Africa",
    metaDescription: "Compare the short course route and the formal qualification route to a safety officer career in South Africa, with costs, timeframes and what employers want.",
    primaryKeyword: "how to become a safety officer in south africa",
    secondaryKeywords: ["requirements to become a safety officer", "how long does it take to be a safety officer", "safety officer course", "safety officer skills programme"],
    category: "Careers",
    date: "2026-09-28",
    readMinutes: 8,
    excerpt: "The short course route and the formal qualification route to becoming a safety officer in South Africa, compared on time, cost, entry requirements and who each one suits.",
    intro: [
      "How to become a safety officer in South Africa depends on where you are starting. One person arrives after ten years on site and needs to formalise what they already do. Another is a school leaver choosing a career from scratch. Those two people need different routes, and honest advice says so rather than pushing whichever option the adviser happens to sell.",
      "There are two real routes. One is a set of short courses you build up over successive weeks. The other is a multi year qualification at a university or a TVET college. Both lead to safety work, and they suit different jobs and different people.",
      "Choosing between them is mostly a question of time, money and where you are starting from.",
    ],
    closing: [
      "The [Safety Officer Skills Programme](/courses/safety-officer-skills-programme) runs 10 days at R7,900 and is the natural starting point for anyone moving into the role. Most learners begin with the [OHS Act course](/courses/ohs-act) at R650 and [SHE Rep](/courses/health-and-safety-representative) at R600, then build from there. See the full list on the [courses page](/courses) and send your enquiry through the [contact page](/contact).",
      "RSTL Centre trains at its Midrand, Durban and Mthatha centres and on site nationally, Monday to Friday, 08:00 to 16:30, with Saturday sessions by arrangement.",
    ],
    sections: [
      {
        heading: "The Two Routes Into Health and Safety Work",
        paragraphs: [
          "The short course route builds competence one topic at a time, and it suits someone already working who wants to formalise their role or move into a safety position. The formal route is a multi year qualification at a university or a TVET college, and it suits school leavers and people aiming at senior or specialist roles.",
          "Both routes are legitimate, and neither is a shortcut around the other. The short route gets you useful on day one, because the topics map directly onto the tasks a safety officer handles in a normal week. The formal route gives you depth, theory and a qualification that opens doors in larger organisations and specialist fields.",
          "An employer mixing a night shift, a construction site and a retail floor will take a capable person with practical short course training. A mining house or a large state enterprise may insist on a full qualification for the same title. Know which of those employers you are aiming at before you spend the money.",
        ],
      },
      {
        heading: "Route One: The Short Course Route",
        paragraphs: [
          "The short course route starts with the OHS Act, one day at R650, then SHE Rep, one day at R600, Risk Assessment HIRA, one day at R700, Accident and Incident Investigation, one day at R700, and COIDA, one day at R650. The final step is the Safety Officer Skills Programme, which runs 10 days at R7,900.",
          "Each course is one day, which is the point. You can build the set over successive weeks without leaving your job, and each one has value on its own. The OHS Act gives you the framework, SHE Rep shows you how the workplace structure works, HIRA teaches you to assess risk, and the investigation and COIDA courses cover what happens after something goes wrong.",
          "The Safety Officer Skills Programme pulls those pieces together across 10 days. It suits a working person who is already carrying safety duties informally, or who wants to move into a safety role from a supervisory or maintenance background.",
        ],
      },
      {
        heading: "Route Two: The Formal Qualification Route",
        paragraphs: [
          "The formal route is a multi year qualification at a university or a TVET college. Study runs over years rather than days, and the entrance requirements are set by the institution, usually starting with a school leaving qualification. It suits a school leaver, and it suits someone aiming at a senior or specialist role.",
          "Published prices seen in search results on 10 September 2026 give a rough picture of the market. Unisa lists R7,200, iQ Academy lists R9,900, and SafetyCloud lists R4,140 for a programme. These are published prices from the providers at that date, not a survey and not an average, and they change.",
          "The formal route takes longer before you are working in the field, and it costs more overall. What it buys is a credential that carries weight in sectors where a qualification is a hiring condition rather than a preference.",
        ],
      },
      {
        heading: "Comparing the Two Routes",
        paragraphs: [
          "The table below compares the two routes on the four things people ask about first: time, cost, entry requirements and who each one suits. Read it against your own situation, because the honest answer for a working parent is often different from the answer for a school leaver.",
          "Costs and durations change, so confirm current figures with the provider or institution before you commit.",
        ],
        table: {"head": ["Route", "Time", "Cost", "Entry requirements", "Who it suits"], "rows": [["Short course route", "One day per course; the Safety Officer Skills Programme runs 10 days", "OHS Act R650, SHE Rep R600, Risk Assessment HIRA R700, Accident and Incident Investigation R700, COIDA R650, and the Safety Officer Skills Programme R7,900", "Basic literacy and numeracy, with no prior qualification needed", "People already working who want to formalise their role or move into a safety position"], ["Formal qualification route", "A multi year programme at a university or TVET college", "Published prices seen in search results on 10 September 2026 include Unisa at R7,200, iQ Academy at R9,900 and SafetyCloud at R4,140 for a programme", "A school leaving qualification, plus the institution's own admission rules", "School leavers, and people aiming at senior or specialist roles"]]},
      },
      {
        heading: "What Employers Actually Look For",
        paragraphs: [
          "Employers look for someone who can read the OHS Act and apply it on a real site, run a risk assessment, investigate an incident properly, keep records that survive an audit, and communicate with both a crew and a manager. A certificate earns the interview. The ability to do those five things earns the job.",
          "Practical extras carry weight too. Valid first aid training helps, because the officer is often the first trained person on the floor. Basic computer literacy matters, because safety files, registers and reports now live in files rather than filing cabinets. Experience in the sector the employer operates in, even from an unrelated role, is often worth more than an extra certificate.",
          "Softer skills are not soft in this job. A safety officer who cannot get a supervisor to change a habit will fail at it no matter how good the paperwork is. Being able to explain why a fix matters, without turning it into a fight, is a real requirement.",
        ],
      },
      {
        heading: "What Your First Year Actually Looks Like",
        paragraphs: [
          "The first year is mostly records, inspections and follow up. You keep the safety file current, do routine inspections, arrange medicals and training, sit in on investigations, and chase corrective actions that other people own. You will spend more time on paperwork than on stopping dramatic hazards on the floor.",
          "That is not a disappointment, it is the foundation. Once you know the records and the workplace, you get pulled into risk assessments, planning and contractor checks. The officers who last are the ones who treated the first year as learning the site rather than waiting for a title.",
        ],
      },
      {
        heading: "Check the Cost and Duration Before You Commit",
        paragraphs: [
          "Costs and durations change, so confirm current figures with the provider before you commit. The RSTL Centre course prices above are its published prices, and the formal route figures are published prices seen in search results on 10 September 2026. Treat both as a starting point and ask for a current quote or an updated fee schedule.",
        ],
      },
    ],
    faqs: [
      { q: "How do I become a safety officer in South Africa?", a: "You can take the short course route, starting with the OHS Act, SHE Rep, Risk Assessment HIRA, Accident and Incident Investigation and COIDA, then the Safety Officer Skills Programme. Or you can complete a multi year qualification at a university or TVET college. The right route depends on your situation." },
      { q: "Do I need matric to become a safety officer?", a: "Not for the short course route, which asks only for basic literacy and numeracy. A formal qualification at a university or TVET college does expect a school leaving qualification and applies its own admission rules. Check the specific institution before you apply." },
      { q: "How long does it take to become a safety officer?", a: "On the short course route, each course is one day, and the Safety Officer Skills Programme runs 10 days, so a working person can build the set over successive weeks. The formal route runs over multiple years. How quickly you can start working depends on the route and the jobs you apply for." },
      { q: "Can I become a safety officer without experience?", a: "You can start training without it, and many people move into safety from supervisory, maintenance or plant roles. What hiring managers weigh is your practical ability to do the work, so short course training plus any site experience is a stronger combination than training alone." },
      { q: "What is the Safety Officer Skills Programme?", a: "It is RSTL Centre's 10 day programme at R7,900. It builds on the individual short courses, including the OHS Act, SHE Rep, Risk Assessment HIRA, Accident and Incident Investigation and COIDA, and pulls them into a single programme for people moving into a safety role." },
      { q: "Is a short course enough, or do I need a diploma?", a: "It depends on the employer. Short course training is enough for many workplaces, especially smaller operations and contractor roles. A formal qualification carries more weight in large organisations and specialist fields where a diploma is a hiring condition rather than a preference." },
      { q: "Will the course get me a job?", a: "No course can promise a job, and anyone who does is overselling. Training gives you the knowledge and the certificate that employers ask about. Getting hired also depends on experience, the sector, your communication skills and the market at the time." },
    ],
    closingHeading: "Book Safety Officer Training With RSTL Centre",
    courseLinks: [
      { href: "/courses/safety-officer-skills-programme", label: "Safety Officer Skills Programme" },
      { href: "/courses/ohs-act", label: "OHS Act course" },
      { href: "/courses/health-and-safety-representative", label: "SHE Rep" },
    ],
  },
  {
    slug: "coida-claim-process-employers",
    title: "COIDA Claim Process for Employers: What to Do After a Workplace Injury",
    metaTitle: "COIDA Claim Process for Employers: Step by Step",
    metaDescription: "The COIDA claim process for employers, step by step: the 7 day injury reporting deadline, the claim number, the records to keep and the W.As.8 deadline.",
    primaryKeyword: "coida claim process",
    secondaryKeywords: ["how to claim from coida", "report injury on duty", "coida claim", "compensation fund"],
    category: "Compliance",
    date: "2026-09-28",
    readMinutes: 7,
    excerpt: "An employer must report an injury on duty to the Compensation Fund within 7 days, and an occupational disease within 14 days. Here is the process and the deadlines that matter.",
    intro: [
      "The COIDA claim process begins with a deadline almost no employer hears about until it has passed. An employer must report an injury on duty to the Compensation Fund within 7 days of receiving notice of it. An occupational disease must be reported within 14 days.",
      "That rule sits inside a 53 page government booklet, which is why it stays hidden. Most employers only find it when an employee is already at a clinic and someone is asking for paperwork.",
      "This guide walks through the process from the employer side. It covers the day of the injury, the medical care, the online report, the claim number, the records to keep, and the annual paperwork that keeps the account in good standing.",
    ],
    closing: [
      "If your team handles injuries without a clear process, the fix is training rather than paperwork. RSTL Centre runs [COIDA](/courses/coida) for one day at R650 and [Accident and Incident Investigation](/courses/accident-and-incident-investigation) for one day at R700. We train at our centres in Midrand, Durban and Mthatha, or on site at your premises anywhere in the country, so a whole team can be brought up to the same standard in one visit. See the full [course list](/courses) or [contact us](/contact) to book, and if your supervisors need the wider legal framework first, the [OHS Act course](/courses/ohs-act) is the natural starting point.",
    ],
    sections: [
      {
        heading: "What to do on the day of an injury",
        paragraphs: [
          "Your first duty on the day of an injury is the safety of the person, not the paperwork. Get the employee to the right medical care, make the scene safe, and record what happened and when. Then start the clock, because the 7 day reporting period runs from the moment you receive notice.",
          "Notice arrives in several ways. The employee tells a supervisor, a colleague reports it, or a clinic phones the site. All of them count. The moment someone with authority in your business knows about the injury, the deadline is live.",
          "Write down the basics immediately while they are fresh. Take the employee name and job, the time and place, the task being performed, who witnessed it, and which part of the body was injured. This becomes the raw material for both the report to the Fund and your own investigation.",
          "Do not wait for the full picture before you act. Treat the employee first, then assemble the facts in the order they arrive.",
        ],
      },
      {
        heading: "Reporting the injury to the Compensation Fund",
        paragraphs: [
          "Claims are reported through the Compensation Fund online claim system. The claim number is generated once the injury is reported and the information uploaded. Keep that number safe, because every medical account, follow up and query ties back to it.",
          "The system needs your registration details, the employee particulars, the date and nature of the injury, and the medical information that follows. If the business is not registered, the report cannot be processed. That is the second reason registration matters from day one.",
          "An employer must register with the Compensation Fund within 7 days of employing a first employee. Small businesses often treat registration as something to do later. It is not. Until you are registered, there is no account for a claim to land on.",
          "The same discipline applies to an occupational disease, where the period is 14 days from receiving notice. Conditions that develop over time, such as hearing loss or a respiratory illness linked to the workplace, fall into this category.",
        ],
      },
      {
        heading: "The deadlines that matter",
        paragraphs: [
        ],
        table: {"head": ["What must happen", "Deadline"], "rows": [["Register with the Compensation Fund", "Within 7 days of employing a first employee"], ["Report an injury on duty", "Within 7 days of receiving notice"], ["Report an occupational disease", "Within 14 days of receiving notice"], ["Submit the Return of Earnings (W.As.8)", "Not later than 31 March"], ["Pay the assessment", "Within 30 days of invoice"], ["Penalty if the account is not settled", "10%"]]},
      },
      {
        heading: "What the employee is entitled to",
        paragraphs: [
          "COIDA exists to compensate employees who are injured on duty or who contract an occupational disease because of their work. The claim is assessed and paid by the Fund rather than by the employer directly, which is exactly why the reporting duties sit with you.",
          "What an individual claim is worth is set by the Act and determined by the Fund. Do not guess at a figure in front of an employee, and do not promise an amount. Tell the employee that a claim has been lodged, give them the claim number, and let the Fund process it.",
          "Your job is to make the claim easy to work through. A clean report, correct details and prompt medical paperwork do far more for the employee than any estimate you could offer on the day.",
        ],
      },
      {
        heading: "The Return of Earnings and the assessment",
        paragraphs: [
          "The Return of Earnings form, W.As.8, is due not later than 31 March. It declares your payroll so the Fund can calculate what you owe for the year, and it has to be filed even in a year with no injuries at all.",
          "Once the assessment is issued, payment is due within 30 days of invoice. If the account is not settled, a 10% penalty applies. That penalty is avoidable, and the businesses that pay it are usually the ones that filed late and then let the invoice sit.",
          "Treat the Return of Earnings as a diary item rather than a January surprise. Reconcile your payroll figures before the deadline and file early enough that a query can still be answered.",
        ],
      },
      {
        heading: "Why the incident investigation report makes the claim simple",
        paragraphs: [
          "A competent incident investigation is what turns a messy event into a claim that moves. The report explains what happened, why it happened and what changed afterwards, in a form that still reads clearly months later. It is the record the Fund, the insurer and your own safety file all lean on.",
          "Where no investigation exists, the report to the Fund leans on memory and assumption. Details drift, witnesses move on, and the claim gets queried. Where a proper investigation was done, the facts are already written down and dated.",
          "Accident and Incident Investigation is a one day course at R700. Employers who send a supervisor or safety officer on it usually find the COIDA side becomes routine, because the same report serves the Fund, the insurer and the internal record.",
        ],
      },
      {
        heading: "What happens if reporting is late",
        paragraphs: [
          "Late reporting does not make the injury disappear, but it makes everything harder. The employee waits longer, the medical accounts pile up, and the Fund has more reason to query an event it hears about weeks after it happened. It also puts a strain on the relationship with the employee who was hurt.",
          "The practical fix is a simple internal rule. Any injury that needs more than basic first aid goes to the employer nominated person the same day, and that person starts the report immediately rather than waiting for the week to end.",
        ],
      },
    ],
    faqs: [
      { q: "How long does an employer have to report an injury on duty?", a: "Seven days from receiving notice of the injury. The clock starts when someone in the business learns about it, not when the injury occurred. Report through the Compensation Fund online claim system and keep the confirmation." },
      { q: "How long does an employer have to report an occupational disease?", a: "Fourteen days from receiving notice. Occupational diseases develop over time, so the trigger is the point at which the employer becomes aware of the condition link to work, not the first day of exposure." },
      { q: "When must a business register with the Compensation Fund?", a: "Within 7 days of employing a first employee. Registration creates the account that any future claim attaches to, so it should be done before the first person starts work rather than at the first injury." },
      { q: "What is a claim number and when is it generated?", a: "The claim number is the reference the Fund creates for the claim. It is generated once the injury is reported and the information uploaded on the online claim system. Every medical account and query is tied to it." },
      { q: "When is the Return of Earnings due and what is the penalty?", a: "The Return of Earnings form, W.As.8, is due not later than 31 March. The assessment is payable within 30 days of invoice. A 10% penalty applies if the account is not settled." },
      { q: "What happens if the report is late?", a: "The claim is delayed and more likely to be queried, and the employee waits longer for the Fund to process it. Late reporting also leaves an obvious weakness in your records if the matter is examined later." },
      { q: "What records should an employer keep for a COIDA claim?", a: "Keep the notice of injury, the investigation report, medical reports, the uploaded claim details, the claim number correspondence, the Return of Earnings, and proof of assessment payment. Store them together so the file can be produced in one place." },
    ],
    closingHeading: "Book COIDA and incident investigation training",
    courseLinks: [
      { href: "/courses/coida", label: "COIDA" },
      { href: "/courses/accident-and-incident-investigation", label: "Accident and Incident Investigation" },
      { href: "/courses/ohs-act", label: "OHS Act course" },
    ],
  },
  {
    slug: "health-and-safety-training-cost-south-africa",
    title: "How Much Does Health and Safety Training Cost in South Africa? (2026 Guide)",
    metaTitle: "What Health and Safety Training Costs in SA",
    metaDescription: "How much does safety training cost in South Africa in 2026? Real published prices, what makes quotes differ, and how to read a training quote properly.",
    primaryKeyword: "how much does safety training cost",
    secondaryKeywords: ["health and safety course prices south africa", "safety officer course price", "first aid course price", "safety training prices"],
    category: "Cost",
    date: "2026-09-28",
    readMinutes: 8,
    excerpt: "Real published South African safety training prices for 2026, from R600 for a one day short course to R7,900 for a ten day programme, plus how to compare quotes honestly.",
    intro: [
      "If you are asking how much does safety training cost in South Africa, the short answer is that it runs from a few hundred rand for a one day short course to several thousand for a programme or a machine operator certificate.",
      "That range is wide because the courses are not the same product. A one day awareness course and a ten day skills programme do different things, and a price comparison only makes sense once you know what each one contains.",
      "Below are our published prices in one table, what makes prices move between providers, the prices other providers publish, and how to read a quote so you compare on substance rather than on the headline number.",
    ],
    closing: [
      "If you want a number for your own team, start with the full [course list](/courses) and then [contact us](/contact) with the course, the group size and the location. For the two courses most employers book first, see the [Health and Safety Representative course](/courses/health-and-safety-representative) at R600 and the [Safety Officer Skills Programme](/courses/safety-officer-skills-programme) at R7,900 for ten days. One booking email is all it takes to get a quote.",
    ],
    sections: [
      {
        heading: "Our published prices for 2026",
        paragraphs: [
          "Our one day short courses run from R600 to R800. Machine operator courses run from R1,250 up to R4,500 depending on the machine and the time it needs, and they are delivered in Johannesburg and Midrand only. The Traffic Safety Officer course is R2,800 for three days, and the Safety Officer Skills Programme is R7,900 for ten days.",
          "Courses marked to quote are priced after we know the machine, the site and the group size. Where we do not publish a price for a course, ask for a quote rather than assuming a number.",
        ],
        table: {"head": ["Course", "Duration", "Price"], "rows": [["Health and Safety Representative (SHE Rep)", "1 day", "R600"], ["Occupational Health and Safety (OHS) Act", "1 day", "R650"], ["First Aid Level 1", "1 day", "R650"], ["First Aid Level 2", "1 day", "R650"], ["First Aid Level 3", "1 day", "R650"], ["Basic Firefighting", "1 day", "R650"], ["Fire Marshal", "1 day", "R650"], ["Fire Equipment Inspector", "1 day", "R650"], ["COIDA", "1 day", "R650"], ["Emergency Evacuation Training", "1 day", "R650"], ["Risk Assessment (HIRA)", "1 day", "R700"], ["Accident and Incident Investigation", "1 day", "R700"], ["Working at Heights", "1 day", "R700"], ["Fall Protection Planning", "1 day", "R700"], ["Scaffolding Erector", "1 day", "R700"], ["Scaffolding Inspector", "1 day", "R700"], ["Flagman (Stop and Go)", "1 day", "R700"], ["Chemical Hazards (HAZCHEM)", "1 day", "R800"], ["Convey Dangerous Goods by Road", "1 day", "R800"], ["Hand and Power Tools Safety", "1 day", "R800"], ["Chain Saw Operator", "1 day", "R1,250"], ["Forklift Operator", "To quote", "R1,500"], ["Traffic Safety Officer", "3 days", "R2,800"], ["TLB Operator", "To quote", "R4,500"], ["Safety Officer Skills Programme", "10 days", "R7,900"]]},
      },
      {
        heading: "What makes prices differ between providers",
        paragraphs: [
          "Five things move the price of the same course name: accreditation, class size, whether assessment and certification are included, whether the trainer travels to your site, and machine time. Two providers can advertise the same title at very different prices because they are not selling the same thing.",
          "Accreditation costs a provider money, and a buyer doing municipal or provincial work usually needs accreditation letters as a mandatory condition. Class size matters too. A small group gets more facilitator time than a hall of forty.",
          "Assessment and certification are sometimes extras rather than part of the quoted fee. Machine courses carry real costs that classroom courses do not, because a forklift or a TLB has to be available, fuelled and maintained for practical time.",
        ],
      },
      {
        heading: "What other providers publish",
        paragraphs: [
          "Published prices vary widely by course. In search results seen on 10 September 2026, SHE Rep training was advertised by NOSA at R2,950 and Funda Institute at R800. Basic Firefighting was listed by St John at R295, and St John First Aid from R239 up to R1,490, while Absolute Health listed First Aid at R975.",
          "On the safety officer side, published prices included SafetyCloud at R4,140 for a programme, Unisa at R7,200 and iQ Academy at R9,900. Machine operator training was advertised by small academies across a range from R600 to R4,500.",
          "These are published prices seen in search results, not a survey, and they are not an average. They are worth reading as a spread rather than a benchmark, because each one is attached to different content, duration and delivery.",
        ],
      },
      {
        heading: "How to read a training quote",
        paragraphs: [
          "Read a quote by asking five questions. Which unit standards are covered, what assessment and certification cost on top, who the facilitator and assessor are, whether the price is per person or per group, and what the learner receives at the end.",
          "The headline number alone tells you very little. A low price that excludes assessment, certification and learning material is often more expensive than a higher price that includes them. Ask for the total cost per learner, not the advertised course fee.",
          "Ask whether the quote is per person or per group as well. For a small team, a group rate can move the number more than haggling over the course fee, and it is the question most buyers forget to ask.",
        ],
      },
      {
        heading: "Group bookings and on site delivery",
        paragraphs: [
          "Group bookings are negotiable, and training can be delivered on site at your premises. For a team, on site delivery removes travel and accommodation cost for every delegate, which often matters more than the per head course fee. That is the figure worth testing first when you are costing a group.",
          "When a whole team travels to a centre, the invoice includes more than the course. There are travel days, accommodation and lost working time. Training on your own site keeps the team in one place and lets the trainer work with your actual equipment and layout.",
          "The same logic applies anywhere in the country. RSTL Centre has training centres in Midrand, Durban, Mthatha and Nelspruit, and can deliver on site nationally. The one exception is machine operator training: forklift, TLB, excavator and other machine courses are delivered in Johannesburg and Midrand only. For a group booking, tell us the team size, the site and the dates, and we will quote on that basis.",
        ],
      },
    ],
    faqs: [
      { q: "How much does a SHE Rep course cost?", a: "RSTL Centre charges R600 for the one day Health and Safety Representative course. Other providers publish different prices for the same course, including NOSA at R2,950 and Funda Institute at R800 in search results seen on 10 September 2026." },
      { q: "How much does a first aid course cost?", a: "RSTL Centre charges R650 for each of First Aid Level 1, Level 2 and Level 3, per learner, for one day. St John listed First Aid from R239 up to R1,490 in published search results seen on 10 September 2026, and Absolute Health listed R975." },
      { q: "Why does a safety officer course cost more than a short course?", a: "The Safety Officer Skills Programme runs for ten days at R7,900, so it is priced for far more contact time and content than a one day course. Programmes published by other providers included SafetyCloud at R4,140, Unisa at R7,200 and iQ Academy at R9,900." },
      { q: "Why are machine operator courses more expensive?", a: "Machine courses need the machine, fuel, maintenance and practical time, not just a classroom. Our Forklift Operator course is R1,500 and the TLB Operator course is R4,500, with the final price confirmed by quote once the machine and site are clear." },
      { q: "Can you train my whole team on site?", a: "Yes. Training can be delivered at your premises, which removes travel and accommodation cost for every delegate. Group bookings are negotiable. RSTL Centre trains at Midrand, Durban, Mthatha and Nelspruit and can deliver on site nationally. Machine operator courses are the exception — they run in Johannesburg and Midrand only." },
      { q: "How do I compare quotes from different providers?", a: "Compare on what is included, not on the headline number. Check whether assessment, certification and learning material are in the price, the class size, whether the quote is per person or per group, and the accreditation behind the certificate." },
      { q: "How do I check that a provider is accredited?", a: "Ask for the accreditation and verify it before you book. Municipal and provincial tenders for this training commonly require accreditation letters as a mandatory condition. RSTL Centre states its accreditation on its course pages, and it is fair to ask any provider to do the same." },
    ],
    closingHeading: "Get a course price and a quote",
    courseLinks: [
      { href: "/courses/health-and-safety-representative", label: "Health and Safety Representative course" },
      { href: "/courses/safety-officer-skills-programme", label: "Safety Officer Skills Programme" },
    ],
  },
  {
    slug: "machine-plant-operator-training-mthatha",
    title: "Machine and Plant Operator Training in Mthatha: Forklift, TLB, Excavator and Grader",
    metaTitle: "Machine and Plant Operator Training in Mthatha",
    metaDescription: "Forklift, TLB, excavator and grader training for Mthatha employers: 34 machine and plant courses, forklift at R1,500 and TLB at R4,500, delivered in Johannesburg and Midrand only.",
    primaryKeyword: "forklift training mthatha",
    secondaryKeywords: ["tlb training mthatha", "excavator training mthatha", "plant operator training mthatha", "forklift licence"],
    category: "Mthatha",
    date: "2026-09-21",
    readMinutes: 7,
    excerpt: "Machine and plant operator training in Mthatha, covering forklift, TLB, excavator and grader. What the law requires, what the courses cost and where the work is.",
    intro: [
      "Where this training is delivered: machine operator courses run in Johannesburg and Midrand only. They are held at our Midrand centre or on site in the Johannesburg/Midrand area, and they are not offered at our Durban, Mthatha or Nelspruit centres. A Mthatha employer books their operators onto a Midrand class.",
      "Forklift training for Mthatha employers is practical, machine-based work, and it is delivered in Johannesburg and Midrand only — at RSTL Centre's Midrand branch or on site in the Johannesburg/Midrand area. The same programme covers TLB, excavator, grader, dump truck and front end loader operators, so one booking can carry a whole plant crew.",
      "RSTL Centre offers 34 machine and plant courses. Some are lifting machines governed by the Driven Machinery Regulations, and others are earthmoving and plant equipment. The course your operator needs depends on the machine they will actually run, not on the course title that sounds closest.",
      "Demand in the district is steady. The N2 Wild Coast Road packages around Mthatha keep contractors looking for machine operators, and the district water and sanitation programme of roughly 122 projects keeps plant working across the region. Plant operators are needed on site, in person.",
      "That last point matters when you plan training. Practical machine training cannot be delivered online. Operators need the machine, a load and a competent assessor watching them work, which is why the machine courses run at our Midrand centre or on site in the Johannesburg/Midrand area, and never as an online session.",
    ],
    closing: [
      "Send your machine types and delegate numbers through [the contact page](/contact) and RSTL Centre will confirm dates and a quote, whether you want the [Forklift Operator course](/courses/forklift-operator), the [TLB Operator course](/courses/tlb-operator) or any of the other machines in the full [course range](/courses).",
    ],
    sections: [
      {
        heading: "What the law requires from a machine operator",
        paragraphs: [
          "Driven Machinery Regulations 2015 require an operator of a lifting machine to hold a certificate of training from a provider accredited by TETA, the Transport SETA, and approved by the Chief Inspector. The duty sits with the employer. On a Mthatha site, an inspector asks for the certificate, not for a claim of experience.",
          "That requirement is what turns operator training from a nice-to-have into a compliance item. A certificate from a trainer who is not accredited does not satisfy the regulation, which is why you should check a provider's accreditation before you pay a deposit. RSTL Centre states its accreditation on its course pages.",
          "Earthmoving machines such as the TLB and the excavator are governed by the OHS Act's general duty to provide a safe workplace and competent operators. In practice, contractors and principal contractors treat an operator certificate as the standard proof of competence, and the civil tenders running across the district ask for exactly that.",
        ],
      },
      {
        heading: "Which machines employers here actually use",
        paragraphs: [
          "The machines in daily use across the OR Tambo district are the forklift, the TLB, the excavator, the grader, the dump truck and the front end loader. Warehouses and distribution operations around the Mall of Mthatha and Vulindlela Heights run forklifts on loading bays all day.",
          "Road and water contractors run TLBs and excavators almost continuously. The N2 Wild Coast Road packages, led by joint ventures including WBHO, and the district water and sanitation programme both need plant on site for long stretches. SANRAL ran a contractor development session in Mthatha for local contractors, which tells you where the local work is heading.",
          "Forestry operations at Langeni and Singisi add another layer. Loading and hauling timber needs trained operators on front end loaders and dump trucks, often on uneven ground and in wet weather. Quarry work at Transkei Quarries adds loading cycles that punish an untrained operator quickly.",
          "Municipal and provincial work brings graders into play. Grading gravel access roads and maintaining district roads is steady work, and it is usually tied to a tender that specifies operator competence.",
        ],
      },
      {
        heading: "What changed in the operator certification regime",
        paragraphs: [
          "The National Code of Practice for Training Providers of Lifting Machine Operators says a carry card is valid for up to 24 months. That is the practical position most sites work to today, and it is why carry cards get checked and renewed as a matter of routine.",
          "The position changed on 30 January 2026. A Correction Notice from the Chief Inspector replaced re-certification with relicensing, confirmed that certificates are issued only once, and allowed providers to keep issuing carry cards while a licensing body is being set up. That body has a deadline of 29 May 2027.",
          "Treat this as a regime in transition. Do not treat a fixed validity period as settled law, and do not let a card lapse on the assumption that nothing has changed. If you are unsure what applies to your operators right now, ask the question before you book and get the answer in writing.",
        ],
      },
      {
        heading: "What the courses cost and how a booking runs",
        paragraphs: [
          "RSTL Centre charges R1,500 for the Forklift Operator course and R4,500 for the TLB Operator course, both quoted on request. The final figure depends on whether training runs at our Midrand centre or on site in the Johannesburg/Midrand area, and on how many delegates you send.",
          "Training hours are Monday to Friday, 08:00 to 16:30. Saturday sessions can be arranged, classes run daily and there is no waiting period. That matters when a machine is standing idle and a contract milestone is close.",
          "Published prices from small training academies seen in search results range from about R600 to R4,500 for forklift and machine operator courses, and one Facebook operator advertises R2,300 to R6,800. That spread usually tracks accreditation, the machine, whether assessment is included and whether the provider travels to your site.",
        ],
        table: {"head": ["Machine", "Typical worksite use in the district"], "rows": [["Forklift", "Warehouse and retail distribution, loading and offloading delivery vehicles"], ["TLB (tractor loader backhoe)", "Trenching, service connections, road and water reticulation work"], ["Excavator", "Bulk earthworks, foundations and trenching on the N2 corridor and water projects"], ["Grader", "Gravel road shaping and maintenance for municipal and provincial road work"], ["Dump truck", "Hauling spoil, aggregate and timber on construction and forestry sites"], ["Front end loader", "Loading stockpiles, timber handling and general plant support"]]},
      },
      {
        heading: "How public buyers in the district procure this training",
        paragraphs: [
          "Public sector buyers in O.R. Tambo District do buy safety training locally, and they buy it against accreditation conditions. The Eastern Cape Department of Public Works and Infrastructure issued quotation ORT5-25/26-0017 for the training of 34 employees on health and safety (SHE Rep) in O.R. Tambo District over three days. That order was placed in Mthatha, not Johannesburg.",
          "The district municipality also requires accreditation letters from HWSETA and QCTO as a mandatory condition on its training quotations. Machine operator courses sit under TETA rather than those two bodies, but the discipline is identical. If a public buyer or a principal contractor asks for proof of accreditation, you want a provider who can produce it without a delay.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need a licence to operate a forklift in South Africa?", a: "In everyday language people say licence, but the law refers to a certificate of training. You need one from a provider accredited by TETA and approved by the Chief Inspector. The employer must make sure the operator holds it before the machine is used on site." },
      { q: "How long does a forklift operator course take?", a: "The Forklift Operator course runs for one day, Monday to Friday, starting at 08:00. RSTL Centre runs classes daily with no waiting period, so you can usually book a delegate at short notice. The practical work is done on a machine, not online." },
      { q: "Can machine operator training be done online?", a: "No. Practical machine training cannot be delivered online. Operators have to be assessed on the machine they will run, with real loads and a competent assessor watching. Theory may be handled in a blended format, but the practical part is always in person." },
      { q: "What does TLB operator training cost in Mthatha?", a: "RSTL Centre charges R4,500 for the TLB Operator course, quoted on request depending on venue and delegate numbers. Prices from small training academies seen in search results vary widely, so compare what is included rather than the headline fee alone." },
      { q: "Which machine operators are in demand on the N2 Wild Coast Road?", a: "The N2 Wild Coast Road packages need excavator, TLB, grader and dump truck operators on an ongoing basis, and the district water programme adds more plant work. Contractors on both run operator competence checks because their tenders and safety files require it." },
      { q: "Does a forklift certificate expire?", a: "Work through this carefully. The National Code of Practice sets a carry card at up to 24 months, and a Correction Notice dated 30 January 2026 moved the regime to relicensing, with a licensing body due by 29 May 2027. Do not treat a fixed validity period as settled law." },
      { q: "Can RSTL Centre train operators on my site?", a: "Yes, within Johannesburg and Midrand. Machine operator courses run at our Midrand centre or on site in the Johannesburg/Midrand area — they are not offered at our Durban, Mthatha or Nelspruit centres, because the machines and the assessor are based in Gauteng. On-site training suits contractors with a machine and a crew already on a project, and it is quoted on request. Book through the contact page to confirm dates." },
    ],
    closingHeading: "Book machine and plant operator training",
    courseLinks: [
      { href: "/courses/forklift-operator", label: "Forklift Operator course" },
      { href: "/courses/tlb-operator", label: "TLB Operator course" },
    ],
  },
  {
    slug: "first-aid-emergency-training-schools-creches",
    title: "First Aid and Emergency Training for Schools, Creches and Care Centres in the Mthatha Area",
    metaTitle: "First Aid Training for Schools and Creches",
    metaDescription: "First aid training for schools, creches and care centres in the Mthatha area. Level 1, 2 and 3 first aid at R650 each, plus firefighting and evacuation.",
    primaryKeyword: "first aid training for schools",
    secondaryKeywords: ["first aid training for creche", "first aid training for daycare", "evacuation training for schools", "first aid training for teachers"],
    category: "Mthatha",
    date: "2026-09-21",
    readMinutes: 7,
    excerpt: "First aid and emergency training for Mthatha schools, creches and care centres, covering child injuries, fire awareness and evacuating large groups of children.",
    intro: [
      "First aid training for schools across the OR Tambo district is a practical need rather than a formality. The district has 652 schools recorded in a district report, along with a large early childhood development sector, and a normal school day produces injuries in fairly predictable ways.",
      "Principals, creche owners and care centre managers all face the same question: who on the staff can handle an injury in the first ten minutes, before an ambulance arrives? A child who falls off play equipment, chokes on a sweet or reacts to a bee sting needs someone who knows what to do.",
      "RSTL Centre runs First Aid Levels 1, 2 and 3 at R650 each, Basic Firefighting at R650 and Emergency Evacuation Training at R650. Training can be delivered on site at your school, which avoids taking teachers out of the classroom for a whole day.",
      "That on-site option matters in a small school or a creche with a tight staff complement. Nobody wants three staff members driving to town while the classes they should be teaching run short.",
    ],
    closing: [
      "Book the relevant first aid level through the [First Aid Level 1 course page](/courses/first-aid-level-1), add [Basic Firefighting](/courses/basic-firefighting) for your kitchen and maintenance staff, and cover the site with [Emergency Evacuation Training](/courses/emergency-evacuation-training). Send your staff numbers and site details through [the contact page](/contact) and RSTL Centre will confirm an on-site date, with the full list on the [course page](/courses).",
    ],
    sections: [
      {
        heading: "What the law requires from a school as an employer",
        paragraphs: [
          "Any employer with more than five employees must provide a first aid box. Once more than 10 employees are employed, at least one person in each group of up to 50 employees, or up to 100 in a shop or office, must be readily available during working hours holding a valid first aid certificate of competency.",
          "That first aider's certificate must be issued or endorsed by the SA Red Cross Society, St John Ambulance, the SA Noodhulpliga, or an organisation approved by a chief inspector. The first aider's name must appear on the first aid box, and every box location must be clearly signposted.",
          "Where dangerous or high-risk substances are used, the first aider must also be trained in first aid for acute poisoning and spillage. Science labs, art rooms and kitchen facilities are obvious places to think about that.",
          "Schools also carry their own departmental requirements on top of the general employer duty. Those requirements are set by the education authorities, not by the OHS Act, and they change. Principals should check the current requirement that applies to their school before deciding how many staff to train.",
        ],
      },
      {
        heading: "The injuries that actually happen in a school day",
        paragraphs: [
          "Falls and playground injuries are the most common. A child comes off the jungle gym, collides with another child on the field or slips on wet steps. The first response is usually the one that determines how the rest of the injury plays out.",
          "Choking is a real risk in the foundation phase and at lunchtime. Allergic reactions, including to insect stings and food, turn quickly, and staff need to recognise the difference between a mild reaction and one that needs urgent help.",
          "Burns happen in home economics kitchens and around school events where food is prepared. Cuts, nosebleeds and suspected fractures round out the list. First Aid Level 1 covers the everyday version of all of this, and Levels 2 and 3 extend into more serious emergencies for staff who carry the responsibility.",
        ],
      },
      {
        heading: "Fire awareness and firefighting for school staff",
        paragraphs: [
          "A school needs staff who know how to raise the alarm, choose the correct extinguisher and use it without making the situation worse. Basic Firefighting covers fire awareness and practical extinguisher work, which is the part most staff have never done.",
          "Fire Equipment Inspector training is also available for the staff member who keeps the extinguishers and hose reels in a serviceable state. Someone has to check them, and in most schools that job lands on an admin or maintenance person who has never been shown what to look for.",
          "The practical reality is that a small fire contained in the first two minutes rarely becomes a large one. Staff who have actually used an extinguisher on a controlled fire behave very differently from staff who have only watched a video.",
        ],
      },
      {
        heading: "Getting large groups of children out safely",
        paragraphs: [
          "Emergency evacuation training for schools has to deal with a group that includes children who cannot evacuate themselves. Toddlers and Grade R learners cannot read an exit plan, cannot move quickly, and often do not understand that the noise and smoke mean danger.",
          "Emergency Evacuation Training at RSTL Centre covers evacuation planning for large groups and the roles staff take when the alarm sounds. That includes who sweeps which building, who carries the register, where the assembly point sits and how learners are accounted for once they are out.",
          "Staff to learner ratios are at the centre of this. A creche with 30 toddlers and two adults has a very different evacuation problem from a high school with 800 learners who can walk out on their own. Training should be built around your ratio, your buildings and your youngest children, not a generic template.",
        ],
      },
      {
        heading: "First aid for creches and daycare centres",
        paragraphs: [
          "First aid training for creche and daycare staff carries its own weight, because the children are younger, the injuries are different and the supervision ratios are tighter. Choking, falls, allergic reactions, burns and febrile convulsions all appear in this setting.",
          "Care centre managers working with older adults or people with disabilities face another version of the same problem. Staff need to handle falls, medication-related incidents and emergencies where the person cannot tell them what hurts.",
          "In every case the training answer is similar. Get a proportion of the staff trained, put the trained staff on every shift, and repeat the training as staff turn over. First Aid Level 1 is the starting point, and R650 per delegate keeps it affordable for a small centre.",
        ],
        table: {"head": ["Training", "Who at the school or centre should attend"], "rows": [["First Aid Level 1", "Class teachers, front office staff, grounds staff and kitchen staff"], ["First Aid Level 2", "The designated first aiders and staff on sports or outing duty"], ["First Aid Level 3", "Senior staff who manage the first aid function across the site"], ["Basic Firefighting", "Maintenance staff, hostel staff, kitchen staff and fire team members"], ["Emergency Evacuation Training", "The principal or manager, floor wardens and every staff member with an evacuation role"]]},
      },
    ],
    faqs: [
      { q: "What first aid training do schools need in South Africa?", a: "It depends on your staff numbers and on your departmental requirements. The general employer rule is that with more than 10 employees you need at least one trained first aider available per group of up to 50. First Aid Level 1 is the usual starting point for teachers and support staff." },
      { q: "How many first aiders does a school need?", a: "Under the general employer rule, at least one person per group of up to 50 employees, or up to 100 in a shop or office. A school with 30 staff therefore needs at least one trained first aider, and most schools train more than the minimum to cover absentees." },
      { q: "Do first aid certificates expire?", a: "The law sets no expiry period for a first aid certificate of competency. A three year refresh cycle is industry practice rather than a legal rule. The issuing body and your own risk assessment should drive how often your staff retrain, so check both before setting a cycle." },
      { q: "Can first aid training be done at our school?", a: "Yes. RSTL Centre can deliver training on site at your school, which keeps staff on the premises and avoids a full day away. On-site delivery suits a whole staff complement or a group of creches sharing one venue. Book through the contact page." },
      { q: "What is the difference between First Aid Level 1, 2 and 3?", a: "Level 1 covers the basic emergencies most staff will meet, including bleeding, burns, choking and fractures. Level 2 goes further into serious emergencies, and Level 3 is aimed at the person managing first aid across a site. Each level runs for one day and costs R650." },
      { q: "Do creche and daycare centres need the same training?", a: "They need first aid training built for younger children, which is why the creche and daycare version focuses on choking, falls, allergic reactions and burns. Emergency evacuation training also matters more, because toddlers cannot evacuate themselves and staff must carry them out." },
      { q: "How does a school evacuate young children safely?", a: "Plan around ratios and roles. Staff need to know who collects which group, which children must be carried, who takes the register and where the assembly point is. Emergency Evacuation Training covers all of that, and it can be run on your own site with your own buildings." },
    ],
    closingHeading: "Book first aid and emergency training for your school",
    courseLinks: [
      { href: "/courses/first-aid-level-1", label: "First Aid Level 1 course page" },
      { href: "/courses/basic-firefighting", label: "Basic Firefighting" },
      { href: "/courses/emergency-evacuation-training", label: "Emergency Evacuation Training" },
    ],
  },
  {
    slug: "occupational-medicals-mthatha",
    title: "Occupational Medicals in Mthatha: Pre-Employment, Fitness to Work and Mobile Units",
    metaTitle: "Occupational Medicals in Mthatha: Employer Guide",
    metaDescription: "Occupational medicals Mthatha employers book: pre-employment, fitness to work and working at heights medicals at our clinic or on site with mobile units.",
    primaryKeyword: "occupational medicals mthatha",
    secondaryKeywords: ["pre-employment medical", "working at heights medical examination", "fitness to work certificate", "occupational health medicals"],
    category: "Medicals",
    date: "2026-09-21",
    readMinutes: 7,
    excerpt: "Occupational medicals in Mthatha, from pre-employment to working at heights. Why the fall protection plan makes the medical compulsory and how mobile units reach your site.",
    intro: [
      "Occupational medicals Mthatha employers book through RSTL Centre run from a real clinic in town and from mobile units that travel to a site. The branch sits at 1st Floor, Old Mutual Building, corner of York Road and Leeds Road, Mthatha, and the number is 078 045 2852.",
      "The medicals fall into four common groups: pre-employment, fitness to work, working at heights, and periodic medical surveillance. Which one your employee needs depends on the job and on the risk assessment behind it, not on a general rule of thumb.",
      "One of these medicals is not optional paperwork. For any employee working at a fall risk position, Regulation 10 of the Construction Regulations 2014 puts a medical fitness evaluation directly inside the fall protection plan.",
    ],
    closing: [
      "Send your employee numbers, the roles involved and the site location through [the contact page](/contact) and RSTL Centre will confirm a clinic appointment or a mobile unit visit. Add the [Working at Heights course](/courses/working-at-heights) or [Fall Protection Planning](/courses/fall-protection-planning) if your crew needs the training that goes with the medical, and the [full course range](/courses) covers the rest.",
    ],
    sections: [
      {
        heading: "Why a heights medical sits inside the fall protection plan",
        paragraphs: [
          "Construction Regulations 2014 Regulation 10 requires a fall protection plan that includes the processes for evaluating employees' medical fitness to work at a fall risk position, together with the records of that evaluation. A working at heights medical is therefore part of a compliant plan, not a document you add afterwards.",
          "The same regulation requires the contractor to designate a competent person to prepare the plan, and to implement, amend, maintain and enforce it. The plan must also carry a risk assessment of all work from a fall risk position, a training programme for those workers with records, and a rescue plan with the people and equipment to rescue someone who falls.",
          "That rescue plan has to be implemented immediately, which is why the training and the medical belong together. A competent person who is medically unfit for the position cannot form part of the rescue arrangement, and a fit worker who has never been trained on the rescue procedure is no better off.",
          "The construction manager must hold the most recently updated version of the plan. When an inspector or a principal contractor asks for it, the medical records must be in it.",
        ],
      },
      {
        heading: "The types of medical employers ask for",
        paragraphs: [
          "A pre-employment medical is done before somebody starts, and it establishes a baseline. It tells the employer whether the person can do the job they are being hired for, and it gives the clinic a starting point if a health issue is raised later.",
          "A fitness to work certificate answers a narrower question about a specific role. It is the document that says this person can work in this position, and it is what a contractor produces when a client or a tender asks for proof.",
          "A working at heights medical examination links the employee to the fall risk position under Regulation 10. Periodic medical surveillance is the ongoing version, done at intervals for employees exposed to particular hazards. Your risk assessment and your appointment of a medical practitioner should set the scope, so ask before you book.",
        ],
      },
      {
        heading: "Who needs occupational medicals in the district",
        paragraphs: [
          "Construction contractors working on the N2 Wild Coast Road corridor need medicals for anyone at a fall risk position, and for site staff whose roles carry health requirements. The district water and sanitation programme, with about 122 projects running, generates the same demand across many smaller contractors.",
          "Quarry and forestry employers add to it. Transkei Quarries at Mthatha runs heavy plant and haulage work, and the Langeni sawmill and Singisi forestry operations employ people in physically demanding roles. Municipalities are a steady source of pre-employment and fitness to work medicals as well.",
          "Government, retail, health, education and services employ most of the local workforce, and not every role needs a medical. The roles that do are usually the ones with a physical demand, a height risk, a driver requirement or a client contract that specifies it.",
        ],
      },
      {
        heading: "A Mthatha clinic rather than a service driving in",
        paragraphs: [
          "Occupational medicals in Mthatha are a competitive local market. Several practitioners and practices already offer them, so this is not somewhere a provider wins on novelty. The practical difference is having a physical clinic in town with mobile units that can come to you.",
          "A clinic in Mthatha means you are not waiting on a team driving in from another province to fill a slot on a route. It also means records and follow-ups stay with a local practice, and a working at heights medical can be booked in the same place as the training that goes with it.",
          "Mobile units change the maths on a construction site. If you have a crew that cannot leave the site for a day, the unit travels to the site, and your people are seen without the project losing a day of work. Ask about mobile delivery when you book, and give the location and crew numbers.",
        ],
      },
      {
        heading: "Booking medicals and heights training together",
        paragraphs: [
          "Medicals and working at heights training can be booked together, which suits contractors who need both for the same crew. Book the [Working at Heights course](/courses/working-at-heights) and the medicals in one arrangement, and the records arrive in a form you can drop straight into the fall protection pack.",
          "If you are rebuilding the plan itself, the [Fall Protection Planning course](/courses/fall-protection-planning) covers how the plan is put together, including the medical fitness and training records it has to carry. That is the cleaner route for a contractor preparing for a client audit or a discovery inspection.",
        ],
        table: {"head": ["Medical type", "Which employees usually need it"], "rows": [["Pre-employment medical", "New hires in physically demanding, driving or safety-critical roles"], ["Fitness to work certificate", "Employees whose role has a specific health requirement set by contract"], ["Working at heights medical", "Anyone working at a fall risk position under a fall protection plan"], ["Periodic medical surveillance", "Employees exposed to particular hazards, at intervals set by the risk assessment"]]},
      },
    ],
    faqs: [
      { q: "Why is a working at heights medical required?", a: "Construction Regulations 2014 Regulation 10 requires a fall protection plan to include the processes for evaluating employees' medical fitness to work at a fall risk position, with records. The medical is therefore part of the compliant plan, not an optional extra. A contractor cannot leave it out." },
      { q: "What is a fitness to work certificate?", a: "It is a document confirming that an employee is medically fit for a specific role. Employers produce it when a client, a principal contractor or a tender requires proof that the person can do the job. The scope should follow the risk assessment for that position." },
      { q: "Where is the RSTL Centre Mthatha clinic?", a: "The Mthatha branch is at 1st Floor, Old Mutual Building, corner of York Road and Leeds Road, Mthatha. The branch number is 078 045 2852. Training hours are Monday to Friday from 08:00 to 16:30, with Saturday sessions by arrangement." },
      { q: "Can medicals be done on our site instead of at the clinic?", a: "Yes. RSTL Centre runs mobile units that can travel to a site, which suits a construction crew that cannot leave the project for a day. Give the location and the number of employees when you book so the visit can be planned properly." },
      { q: "Do you need a pre-employment medical for every new employee?", a: "No. It depends on the role and on what the employer's risk assessment and client contracts require. Roles with physical demands, height risks, driving duties or specific contract conditions are the ones that normally need it before the employee starts work." },
      { q: "Can medicals and working at heights training be booked together?", a: "Yes, and it is the sensible way to do it. A crew that needs heights training almost always needs the matching medical, and booking both together keeps the records consistent. Use the contact page to arrange both in one request." },
      { q: "Do medicals have a fixed validity period?", a: "No single period applies across the board. How often a medical is repeated follows from the risk assessment, the role and any requirement set by a client or a tender. Ask the clinic to confirm the interval for your specific positions rather than working from a general assumption." },
    ],
    closingHeading: "Book occupational medicals in Mthatha",
    courseLinks: [
      { href: "/courses/working-at-heights", label: "Working at Heights course" },
      { href: "/courses/fall-protection-planning", label: "Fall Protection Planning course" },
    ],
  },
  {
    slug: "working-at-heights-certificate-validity-south-africa",
    title: "How Long Is a Working at Heights Certificate Valid in South Africa?",
    metaTitle: "Working at Heights Certificate Validity in SA",
    metaDescription: "The Construction Regulations set no expiry date for a working at heights certificate. Here is what actually drives a refresher, and how to keep records ready.",
    primaryKeyword: "working at heights certificate validity",
    secondaryKeywords: ["how long does a working at heights certificate last", "working at heights certificate expiry", "fall arrest training validity", "working at heights training"],
    category: "Compliance",
    date: "2026-09-21",
    readMinutes: 7,
    excerpt: "Search results for working at heights certificate validity in South Africa often answer for Singapore, Australia or the UK. Here is the honest South African position.",
    intro: [
      "Search for working at heights certificate validity in South Africa and you land on pages written for Singapore, Australia and the United Kingdom. Singapore runs a Work at Height Course with its own renewal rule. Australia has its own licence regime. The United Kingdom publishes refresher guidance for its own sites. None of it governs a South African workplace.",
      "The Construction Regulations 2014 do not put a number of years on a working at heights certificate. Regulation 10 sets out what a fall protection plan must contain, and a training programme with records is on that list. It never adds a line saying the certificate lapses after two, three or five years.",
      "So the useful question is not what the expiry date is. It is who decides when a refresher is due, and on what basis. On a real site that answer sits with the employer's risk assessment and with the safety specification of the client or principal contractor. A decision made without records behind it is a guess. Made with them, it is a position that holds up when a client, an inspector or an insurer asks why a person was working on the edge.",
    ],
    closing: [
      "The course most sites ask for is [Working at Heights](/courses/working-at-heights), one day at R700. Employers who need to build the plan behind the certificate usually pair it with [Fall Protection Planning](/courses/fall-protection-planning), also one day at R700, and book medical fitness evaluations through [occupational medicals](/medicals).",
      "RSTL Centre trains Monday to Friday, 08:00 to 16:30, with Saturday sessions by arrangement. Classes run daily with no waiting period, at a centre or on site. Browse the full list on the [courses page](/courses), then send your booking request through the [contact page](/contact).",
    ],
    sections: [
      {
        heading: "What the Construction Regulations Say About a Certificate Expiring",
        paragraphs: [
          "The Construction Regulations 2014 set no expiry period for a working at heights certificate. Regulation 10 requires a fall protection plan that includes a training programme for employees who work from a fall risk position, together with the records of that training. Nothing in the regulation names a number of years or a renewal interval.",
          "That single fact clears up most of the confusion. A certificate is not valid or invalid because of its age. It counts because the person is trained for the work and the equipment in front of them, and because the employer can produce the record when it is asked for.",
          "Consider what an inspector, a client or a principal contractor actually checks on site. They want to see a fall protection plan, a training programme behind that plan, medical fitness records, and an inspection regime for the equipment. A certificate with no records attached proves very little. A current training record tied to a live plan proves a great deal.",
        ],
      },
      {
        heading: "What Regulation 10 Requires the Employer to Do",
        paragraphs: [
          "Regulation 10 requires the contractor to designate a competent person to prepare a fall protection plan, then implement, amend, maintain and enforce it. The plan must include a risk assessment of all work from a fall risk position, medical fitness evaluations with records, a training programme with records, an equipment inspection and maintenance procedure, and a rescue plan.",
          "Each item on that list has a purpose. The risk assessment tells you where the fall risk sits and how the work will be done at each position. The medical fitness evaluation keeps a person whose condition makes a fall more likely away from the edge. The training programme builds the competence the work demands, and the records are what you show afterwards. The equipment procedure keeps harnesses, lanyards and anchors fit for use between inspections. The rescue plan is the part most sites leave until too late, and it is the part that matters after a fall arrest has already happened.",
          "Two rules sit underneath all of this. Fall arrest is permitted only where fall prevention is not reasonably practicable, so prevention is the first answer rather than the fallback. Every unprotected opening in a floor, edge, slab, hatchway or stairway must be adequately guarded, fenced or barricaded.",
          "The construction manager must also hold the most recently updated version of the plan. If the plan on site is a year out of date, that is a failure before anyone clips a lanyard on.",
        ],
      },
      {
        heading: "What Actually Drives a Refresher",
        paragraphs: [
          "A refresher is driven by the site, not by a calendar. A new site, a new principal contractor's safety specification, a gap in the training records, a change in the fall protection equipment used, or an incident all create a reason to retrain. The employer's own risk assessment sets the cycle, and the client can set a stricter one.",
          "Practical triggers come up more often than people expect. A new contract usually means a new safety file and a fresh set of expectations about who is competent for what. A change from a work positioning system to a fall arrest system changes the technique and the rescue plan with it. An incident, even a near miss, shows that something in the plan or the training did not hold.",
          "The table below sets out the triggers and what to do about each one.",
        ],
        table: {"head": ["Trigger", "Why it forces a refresh", "Practical action"], "rows": [["New site or project", "Different heights, access routes and hazards", "Re-check the fall protection plan and retrain against the new methods"], ["New principal contractor", "Their safety specification sets its own competency requirements", "Read the specification before mobilising and book training that matches it"], ["Gap in the training records", "You cannot show competence on the day it is asked for", "Rebuild the records and retrain where the gap is real"], ["Change of fall protection equipment", "Work positioning, rope access and fall arrest kit need different technique", "Retrain on the specific system in use"], ["Incident or near miss", "The plan or the training did not hold in practice", "Investigate, amend the plan and retrain the team"], ["Long break from height work", "Skills fade and site conditions change", "Put the person through a refresher before they go back up"]]},
      },
      {
        heading: "Why a Fixed Number of Years Keeps Appearing",
        paragraphs: [
          "Any source that states a fixed number of years as a South African legal requirement is not quoting the regulation. Singapore, Australia and the United Kingdom each run their own regime for work at height, and South African pages repeat those numbers because they rank well. A number copied from another country's rule is not law here.",
          "There is a second reason the figure keeps turning up. Many clients and principal contractors write a refresher interval into their own safety specification. That interval is contractual, not statutory. It is still binding on the contractor who signed up to it. If a mine, a state owned enterprise or a large construction group asks for a refresher every two years, the site must meet that requirement or the crew does not work.",
          "The difference matters when you quote a client. Saying that the law requires it when the regulation is silent is the kind of claim that gets pulled apart in a hearing. Saying that their specification requires it is accurate and easy to prove.",
        ],
      },
    ],
    faqs: [
      { q: "How long does a working at heights certificate last in South Africa?", a: "The Construction Regulations 2014 set no expiry period, so a certificate does not lapse after a fixed number of years. How long it stays useful depends on the employer's risk assessment, the equipment used, and the requirements of the client or principal contractor on the site." },
      { q: "Is there a legal expiry date for working at heights training?", a: "No. Regulation 10 requires a training programme and its records as part of the fall protection plan, but it names no renewal interval. Any figure you see presented as South African law is coming from another country's regime or from a training provider's own recommendation." },
      { q: "Does a working at heights certificate expire after two years?", a: "Not by law. A two year cycle is common as a contractor or client requirement, and as an industry habit, and it is a reasonable choice for many sites. It is a specification or a policy decision, not something the Construction Regulations impose on an employer." },
      { q: "Why does my site ask for an annual refresher then?", a: "Because the site can. A principal contractor or client may set a stricter interval than the law requires, and their safety specification governs who works on their property. If you signed the contract, that interval applies to you even though the regulation itself is silent." },
      { q: "What is fall arrest training validity based on?", a: "It rests on competence and records rather than a date. The person must be trained for the system in use, medically fit for the work, and covered by a current fall protection plan. Add a rescue plan that has actually been rehearsed, and the training is doing its job." },
      { q: "Do I need a medical to work at heights?", a: "Regulation 10 requires a medical fitness evaluation for anyone working from a fall risk position, with records kept. RSTL Centre runs occupational medicals, including fitness to work assessments, and the evaluation sits alongside the training rather than replacing it." },
      { q: "Where can I do working at heights training in South Africa?", a: "RSTL Centre delivers working at heights training at its Midrand, Durban and Mthatha centres, and on site at a client's premises anywhere in the country. The course runs one day and costs R700. Book through the contact page." },
    ],
    closingHeading: "Book Working at Heights Training With RSTL Centre",
    courseLinks: [
      { href: "/courses/working-at-heights", label: "Working at Heights" },
      { href: "/courses/fall-protection-planning", label: "Fall Protection Planning" },
    ],
  },
  {
    slug: "first-aid-training-mthatha",
    title: "First Aid Training in Mthatha: Level 1, 2 or 3 and What Your Team Actually Needs",
    metaTitle: "First Aid Course Mthatha: Level 1, 2 or 3 Guide",
    metaDescription: "First aid course Mthatha employers can book: the legal requirement, the difference between Level 1, 2 and 3, and what RSTL Centre charges for each of them.",
    primaryKeyword: "first aid course mthatha",
    secondaryKeywords: ["first aid training Mthatha", "first aid level 1 course price south africa", "first aid level 2 Mthatha", "first aid level 3"],
    category: "Mthatha",
    date: "2026-09-14",
    readMinutes: 7,
    excerpt: "How many first aiders a Mthatha workplace needs, which of Level 1, 2 or 3 to book, and what the law actually says about how long a certificate lasts.",
    intro: [
      "A first aid course in Mthatha is a legal requirement for most workplaces, not an optional extra. Once a business passes 10 employees, the General Safety Regulations require a trained first aider to be readily available during normal working hours, and the certificate has to come from an approved body.",
      "RSTL Centre charges R650 for First Aid Level 1, Level 2 and Level 3, each run as a one day course at the Mthatha branch or on site. The level you book depends on the risk in the workplace and what the employer's risk assessment says, not on the size of the team alone.",
      "This guide covers the legal trigger, the difference between the three levels, and the question employers get wrong most often, which is how long the certificate lasts.",
    ],
    closing: [
      "Email the branch through the [contact page](/contact) to book First Aid Level 1, 2 or 3 at R650 a delegate, or compare the three on the course pages for [Level 1](/courses/first-aid-level-1), [Level 2](/courses/first-aid-level-2) and [Level 3](/courses/first-aid-level-3). The [full course list](/courses) covers the firefighting and evacuation courses that usually get booked alongside first aid.",
    ],
    sections: [
      {
        heading: "What the law requires of a Mthatha employer",
        paragraphs: [
          "More than 5 employees means a first aid box is required. More than 10 employees means the employer must ensure that for every group of up to 50 employees, or up to 100 in a shop or office, at least one person is readily available during normal working hours with a valid certificate of competency in first aid.",
          "The certificate must be issued or endorsed by the SA Red Cross Society, St John Ambulance, the SA Noodhulpliga, or an organisation approved by a chief inspector. The first aider's name must appear on the first aid box, and every box location must be clearly signposted.",
          "Where dangerous or high-risk substances are used, the first aider needs additional training in first aid for acute poisoning and spillage. The box itself has to contain at least the items listed in the Annexure to the regulations.",
          "Notice what the rule does not say. It sets no stated expiry period, and it says nothing about the level of course. Those two gaps are where most workplace first aid policies go wrong.",
        ],
      },
      {
        heading: "Level 1, Level 2 and Level 3: what changes",
        paragraphs: [
          "Level 1 covers the basics any workplace needs: scene safety, the primary survey, CPR, choking, bleeding, shock, burns and basic fractures. It suits offices, retail, schools, crèches and smaller sites where the risk is low and the first aider is the first link in the chain.",
          "Level 2 builds on that with broader assessment and more conditions, and it is the level most construction sites, factories, warehouses and larger employers book. Level 3 is the most detailed and suits high risk operations, larger teams, and people who are expected to manage a casualty for longer before help arrives.",
          "No rule forces a business to buy the highest level. The employer's risk assessment drives the choice, and a well trained Level 1 first aider supported by a solid evacuation plan is often enough in a low risk office. The mistake is booking the cheapest level for a high risk site and calling the duty done.",
        ],
        table: {"head": ["", "Level 1", "Level 2", "Level 3"], "rows": [["Typical audience", "Offices, retail, schools, crèches", "Construction sites, factories, warehouses", "High risk sites, large teams, first aid coordinators"], ["Depth", "Core life support and common injuries", "Broader assessment and more conditions", "Most detailed, extended care until help arrives"], ["Duration at RSTL", "1 day", "1 day", "1 day"], ["Price", "R650", "R650", "R650"], ["Best suited to", "Low risk and small teams", "Medium to high risk", "High risk or several trained first aiders"]]},
      },
      {
        heading: "How long a first aid certificate lasts",
        paragraphs: [
          "The law sets no expiry period for a first aid certificate. Regulation 3 requires a valid certificate, but it does not say the certificate lapses after a set number of years, so any provider who tells you it expires after three years is describing a convention rather than a legal rule.",
          "Three years has become the accepted cycle in most industries, largely because issuing bodies and employers work to it. The real driver is the body that issued the certificate and the employer's own risk assessment, and both can set a shorter or longer interval.",
          "The sensible approach is to know who issued your certificate, follow that body's guidance, and revisit the position at each risk assessment. A booking reminder is not a legal deadline, and a lapsed-looking certificate is not automatically invalid.",
        ],
      },
      {
        heading: "What a first aid class in Mthatha looks like",
        paragraphs: [
          "Classes run Monday to Friday, 08:00 to 16:30, with Saturday sessions by arrangement. RSTL Centre delivers at its Mthatha centre at 1st Floor, Old Mutual Building, Cnr York Road and Leeds Road, on site at the client's premises, or online where the course allows.",
          "The practical sections are best done in person. For a school, a clinic, a retail floor or a construction team, the on site option keeps the whole group together and lets the trainer build scenarios around the actual workplace rather than a generic classroom.",
          "Delegates leave with a certificate, and the employer keeps a record for the safety file. Municipal and provincial work often requires those records to be produced, so a copy of each certificate is worth the few minutes it takes.",
        ],
      },
    ],
    faqs: [
      { q: "How many first aiders does my business need?", a: "The rule starts at more than 10 employees. For every group of up to 50 employees, or up to 100 in a shop or office, at least one person with a valid first aid certificate must be readily available during normal working hours. A 40 person office needs one, a 140 person factory needs three." },
      { q: "Does a first aid certificate expire?", a: "No expiry period is set in law. Regulation 3 requires a valid certificate but states no time limit. Three years is industry practice rather than a legal rule, and the issuing body and the employer's risk assessment are what drive when a refresher is actually needed." },
      { q: "Which level should a construction site book?", a: "Most construction sites and factories book Level 2, because the risk is higher and injuries are more varied. Level 1 suits low risk offices, schools and crèches, and Level 3 suits high risk operations or workplaces that need several well trained first aiders." },
      { q: "What does first aid training cost in Mthatha?", a: "RSTL Centre charges R650 for First Aid Level 1, 2 and 3, each as a one day course. Published prices seen in search results on 10 September 2026 showed St John first aid courses from R239 up to R1,490 and Absolute Health at R975." },
      { q: "Where can I do first aid training near Mthatha?", a: "RSTL Centre has a Mthatha branch at 1st Floor, Old Mutual Building, Cnr York Road and Leeds Road, on 078 045 2852. Classes also run at the Midrand and Durban centres, on site, or online where the course allows." },
      { q: "Is the certificate recognised for a tender?", a: "The certificate has to be issued or endorsed by the SA Red Cross Society, St John Ambulance, the SA Noodhulpliga, or an organisation approved by a chief inspector. OR Tambo District Municipality requires accreditation letters as a mandatory condition on its training quotations." },
      { q: "Can we train the whole team at our premises?", a: "Yes. On site delivery keeps the group together and lets the trainer work with your actual layout and equipment. It suits schools, clinics, retail groups and construction teams, and a full class can usually be arranged quickly because the centre runs daily classes with no waiting period." },
    ],
    closingHeading: "Book first aid training in Mthatha",
    courseLinks: [
      { href: "/courses/first-aid-level-1", label: "Level 1" },
      { href: "/courses/first-aid-level-2", label: "Level 2" },
      { href: "/courses/first-aid-level-3", label: "Level 3" },
    ],
  },
  {
    slug: "working-at-heights-scaffolding-mthatha",
    title: "Working at Heights and Scaffolding in Mthatha: What Contractors Must Prove on Site",
    metaTitle: "Working at Heights Mthatha: Contractor Guide",
    metaDescription: "Working at heights training in Mthatha, fall protection plans, scaffolding roles and the records contractors must produce on site under the 2014 regulations.",
    primaryKeyword: "working at heights training mthatha",
    secondaryKeywords: ["scaffolding training Mthatha", "fall protection plan", "working at heights course", "fall arrest training"],
    category: "Mthatha",
    date: "2026-09-14",
    readMinutes: 8,
    excerpt: "What the Construction Regulations require of contractors working in Mthatha, from the fall protection plan to scaffold erectors, inspectors and rescue.",
    intro: [
      "Working at heights training in Mthatha is not a formality for contractors on the N2 Wild Coast Road or the district water programme. Regulation 10 of the Construction Regulations 2014 requires a fall protection plan, and that single requirement pulls heights training, fall arrest, rescue training and occupational medicals into one package.",
      "RSTL Centre charges R700 each for Working at Heights, Fall Protection Planning, Scaffolding Erector and Scaffolding Inspector, all one day courses. On a site facing an inspection or a main contractor audit, those are the certificates that get asked for first.",
      "This guide explains what Regulation 10 and Regulation 16 require, what a fall protection plan must contain, and why the region makes both urgent right now.",
    ],
    closing: [
      "Email the branch through the [contact page](/contact) to book [Working at Heights](/courses/working-at-heights), Fall Protection Planning, Scaffolding Erector or Scaffolding Inspector at R700 each, or arrange the medicals the plan requires through [medicals](/medicals). The [course list](/courses) has everything else.",
    ],
    sections: [
      {
        heading: "What Regulation 10 requires of a contractor",
        paragraphs: [
          "The contractor must designate a competent person to prepare a fall protection plan, then implement, amend, maintain and enforce it. The plan must include a risk assessment for every work location at a fall risk, medical fitness evaluations with records, a training programme with records, an equipment inspection and maintenance procedure, and a rescue plan.",
          "That list is why one regulation justifies several courses and a medical at the same time. The plan is not a document that sits in a file. It is the reason the employer has to train the right people, medically assess them, inspect the equipment, and prove all of it with records.",
          "The construction manager must hold the most recently updated version of the plan. An out of date plan with no records behind it is the kind of finding that stops work, and it is also the finding most likely to come up when a main contractor audits a subcontractor.",
        ],
      },
      {
        heading: "What the fall protection plan must contain",
        paragraphs: [
          "A fall protection plan must contain a risk assessment of every fall risk position with a method per location, medical fitness evaluations with records, a training programme with records, an equipment inspection and maintenance procedure, and a rescue plan. Each element is a separate deliverable the contractor must be able to produce on demand.",
        ],
        table: {"head": ["Required element", "What it means in practice", "RSTL support"], "rows": [["Risk assessment", "Identify every fall risk position and set out the method for each location", "Fall Protection Planning, R700"], ["Medical fitness evaluation", "Assess everyone working at a fall risk position, and keep the records", "Occupational medicals"], ["Training programme", "Train those workers and keep competence records", "Working at Heights, R700"], ["Equipment procedure", "How fall protection equipment is inspected, tested and maintained", "Working at Heights, R700"], ["Rescue plan", "The procedure, people and equipment to rescue a fallen worker, implemented immediately", "Working at Heights and on site planning"]]},
      },
      {
        heading: "Fall prevention before fall arrest",
        paragraphs: [
          "The regulations draw a firm line here. Fall arrest is permitted only where fall prevention is not reasonably practicable, so the employer has to show why prevention was ruled out before reaching for a harness. The default answer to a fall risk is to remove the risk, not to catch the person.",
          "All unprotected openings in floors, edges, slabs, hatchways and stairways must be adequately guarded, fenced or barricaded. Where work near an edge cannot be guarded, that is where a fall arrest system and a trained, medically fit user come in.",
          "Work at heights training covers the equipment and the method, but its real value is the discipline behind the choice. Contractors who train teams in [fall protection planning](/courses/fall-protection-planning) as well as [working at heights](/courses/working-at-heights) tend to argue about prevention first, which is the way the regulation is written.",
        ],
      },
      {
        heading: "Scaffolding: three roles under Regulation 16",
        paragraphs: [
          "Regulation 16 requires the contractor to appoint a competent person in writing to supervise all scaffolding work, and to make sure all scaffold erectors, team leaders and inspectors are competent. Access scaffolding must be inspected and maintained, and it must comply with SANS 10085.",
          "The regulation names three distinct roles: erector, inspector and supervisor. They are not interchangeable. An erector builds the scaffold, an inspector checks and signs it off, and a supervisor controls the work and the persons doing it. A site that treats them as one blanket competency is exposed.",
          "RSTL Centre runs [Scaffolding Erector](/courses/scaffolding-erector) and [Scaffolding Inspector](/courses/scaffolding-inspector) as separate one day courses at R700 each, so a contractor can put the right people through the right course rather than sending everyone on the same class. The written appointment of the supervisor is a site decision the employer makes and keeps on file.",
        ],
      },
      {
        heading: "Why the Mthatha region makes this urgent",
        paragraphs: [
          "The N2 Wild Coast Road is a roughly R20 billion, 110km project in the region, with Package Four led by the WBHO-Edwin Construction Joint Venture and Package Five by the WBHO-H&I Joint Venture. Work of that scale means local subcontractors on site, and subcontractors carry the same fall protection duties as the main contractor.",
          "SANRAL ran a contractor development programme session in Mthatha for local contractors, which is a signal that local firms are being brought onto that work. Any firm that moves from smaller jobs to a project of that size needs its fall protection plan and its training records in order before it starts, not after an audit.",
          "The district water and sanitation programme adds the same pressure closer to town. With about 122 projects running and civil tender documents requiring a quarterly training needs analysis, contractors have to show a training plan that is refreshed through the contract, and heights and scaffolding training sit in that plan.",
        ],
      },
    ],
    faqs: [
      { q: "What must a fall protection plan contain?", a: "It must include a risk assessment of all work from a fall risk position with methods per location, medical fitness evaluations with records, a training programme with records, a procedure for inspection, testing and maintenance of fall protection equipment, and a rescue plan with the procedure, people and equipment to rescue a fallen worker." },
      { q: "Is fall arrest always allowed?", a: "No. Fall arrest is permitted only where fall prevention is not reasonably practicable. Prevention comes first, and the employer has to be able to explain why an edge could not be guarded, fenced or barricaded before relying on a harness system." },
      { q: "What is the difference between a scaffold erector and an inspector?", a: "An erector builds and dismantles the scaffold. An inspector checks it and signs it off as safe for use. Regulation 16 names erector, inspector and supervisor as three distinct roles, and a site should not treat one course as covering all three." },
      { q: "Which scaffolding standard applies?", a: "Access scaffolding must comply with SANS 10085 and must be inspected and maintained. The contractor must also appoint a competent person in writing to supervise all scaffolding work, and ensure that erectors, team leaders and inspectors are competent." },
      { q: "How much does heights and scaffolding training cost?", a: "RSTL Centre charges R700 each for Working at Heights, Fall Protection Planning, Scaffolding Erector and Scaffolding Inspector, each a one day course. Occupational medicals for staff working at a fall risk position are arranged separately through the centre." },
      { q: "Do workers at height need a medical?", a: "Yes. The fall protection plan must include a medical fitness evaluation for anyone working at a fall risk position, and the records have to be kept. That fitness evaluation can be arranged through the centre's occupational medicals service." },
      { q: "Can this training be done on our site?", a: "Yes. RSTL Centre delivers at its Mthatha branch, on site at the client's premises, or online where the course allows. Heights and scaffolding courses carry practical work, so those sessions are delivered in person." },
    ],
    closingHeading: "Book heights and scaffolding training in Mthatha",
    courseLinks: [
      { href: "/courses/fall-protection-planning", label: "fall protection planning" },
      { href: "/courses/working-at-heights", label: "working at heights" },
      { href: "/courses/scaffolding-erector", label: "Scaffolding Erector" },
      { href: "/courses/scaffolding-inspector", label: "Scaffolding Inspector" },
    ],
  },
  {
    slug: "she-rep-training-mthatha",
    title: "SHE Rep Training in Mthatha: Who Your Business Must Appoint, and What It Costs",
    metaTitle: "SHE Rep Course Mthatha: Who to Appoint and Cost",
    metaDescription: "SHE Rep training in Mthatha: who must be appointed, how many representatives your workplace needs, and what the one day SHE Rep course costs at RSTL Centre.",
    primaryKeyword: "she rep course mthatha",
    secondaryKeywords: ["health and safety representative training", "SHE Rep training Mthatha", "she rep appointment", "SHE Rep course price"],
    category: "Mthatha",
    date: "2026-09-10",
    readMinutes: 7,
    excerpt: "Who must be appointed as a health and safety representative in Mthatha, how many your headcount requires, and what the one day SHE Rep course costs.",
    intro: [
      "The Eastern Cape Department of Public Works and Infrastructure issued quotation ORT5-25/26-0017 for the training of 34 employees on health and safety (SHE Rep) in the O.R. Tambo District over three days. Public sector buyers were already booking a SHE Rep course in Mthatha, and private employers in the district carry exactly the same duty.",
      "A SHE Rep course in Mthatha at RSTL Centre costs R600 a delegate for a one day class. That published price matters, because the closest national alternatives are several times higher once you read their rate cards.",
      "What follows is the law on who must be appointed, how many representatives a workplace actually needs, and what the course costs against the prices competitors publish.",
    ],
    closing: [
      "Email the branch through the [contact page](/contact) to book the one day SHE Rep course at R600 a delegate, and note your headcount so the team can advise how many seats you need. Full details of the course are on the [SHE Rep page](/courses/health-and-safety-representative), and the [course list](/courses) covers the OHS Act, risk assessment and committee courses that usually follow.",
      "The Mthatha branch is on 078 045 2852 if you would rather speak to someone about a group booking.",
    ],
    sections: [
      {
        heading: "Who must appoint a health and safety representative",
        paragraphs: [
          "Any employer with more than 20 employees must designate health and safety representatives, and the designation has to be in writing. That duty begins within four months of the business starting, or of the headcount passing 20. Only full-time employees who know the workplace's conditions and activities can be appointed.",
          "The writing requirement is where many small employers slip. A verbal understanding is not a designation. The employer should keep a signed appointment for each representative, and the representative should hold a copy for the safety file.",
          "It is worth naming the duties correctly, because they get mixed up. Employees' own duties sit in section 14 of the Act, while section 13 covers the duty to inform. A representative's functions are separate from both, and the appointment letter should reflect the role the person is being given.",
        ],
      },
      {
        heading: "How many representatives a workplace needs",
        paragraphs: [
          "The ratio depends on the type of workplace, not just on headcount. The required minimum is one representative per 100 employees or part thereof in shops and offices, and one representative per 50 employees or part thereof in all other workplaces.",
          "That difference is large in practice. A distribution warehouse with 120 staff needs three representatives, because 120 falls into the third group of 50. A retail store with 120 staff needs two, because 120 falls into the second group of 100.",
          "The table below shows the minimum for common headcounts. It sets out the floor, so an employer with a higher risk profile can appoint more, but cannot appoint fewer.",
        ],
        table: {"head": ["Employees", "Shop or office (1 per 100)", "Other workplaces (1 per 50)"], "rows": [["20 or fewer", "None required", "None required"], ["21 to 50", "1", "1"], ["51 to 100", "1", "2"], ["101 to 150", "2", "3"], ["151 to 200", "2", "4"], ["201 to 250", "3", "5"]]},
      },
      {
        heading: "What the Act requires once a representative is appointed",
        paragraphs: [
          "Section 18(3) places a duty on the employer to provide the facilities, assistance and training a representative may reasonably require. Training is therefore not a favour the employer is granting, and the employer cannot reasonably refuse it where the representative needs it to do the job.",
          "Representatives carry out their duties during ordinary working hours, and that time counts as work time. Attending the SHE Rep course is covered by the same principle, so an employer cannot expect a representative to train on their own time or on unpaid leave.",
          "Once a workplace has two or more representatives, section 19 makes a health and safety committee mandatory, and that committee must meet at least once every three months. For most Mthatha employers with more than 20 staff, that means the first appointment quickly leads to a recurring meeting and a written record of it.",
        ],
      },
      {
        heading: "Which SHE Rep course to book and who should attend",
        paragraphs: [
          "The one day [SHE Rep course](/courses/health-and-safety-representative) is built around the representative's functions under the Act: inspecting the workplace, identifying hazards, investigating incidents, and taking part in the committee. It suits anyone about to be designated, and anyone already in the role who has never been formally trained.",
          "Delegates should be full-time employees who know the workplace, because that is who the Act allows to be designated. Sending a contractor or a part-time staff member to the course tends to create a representative who cannot lawfully hold the appointment.",
          "RSTL Centre runs the class from Monday to Friday, 08:00 to 16:30, at the Mthatha branch or on site for a group. Larger employers often add the [OHS Act course](/courses/ohs-act) for the people who support the representatives, and pair the appointment with [risk assessment training](/courses/risk-assessment-hira).",
        ],
      },
      {
        heading: "What SHE Rep training costs in Mthatha",
        paragraphs: [
          "RSTL Centre charges R600 for the one day SHE Rep course. Published prices seen in search results on 10 September 2026 showed the same course at R2,950 from NOSA, R800 from Funda Institute, and R1,800 from one Facebook trainer. Those are advertised rates, and they differ for reasons that are not always visible.",
          "Price on its own does not settle the decision. The certificate has to be worth something when a client, a main contractor or a municipality asks for it, so it is worth checking what the provider's course covers and whether the accreditation is stated on the course page.",
          "A directory's own estimate at the time put the average for safety training in Mthatha at about R3,250, within a range of R1,500 to R5,000. That figure is the directory's estimate rather than a surveyed average, but it does suggest local buyers are used to paying well above R600 for a day of safety training.",
        ],
      },
    ],
    faqs: [
      { q: "When must a Mthatha employer appoint a SHE Rep?", a: "The trigger is more than 20 employees. The appointment must be made in writing within four months of starting the business or of the headcount passing 20. Employers who fall under 20 employees are not required to appoint representatives, though many still do." },
      { q: "How many health and safety representatives do I need?", a: "At least one per 100 employees or part thereof in shops and offices, and at least one per 50 employees or part thereof in all other workplaces. A 60 person factory needs two representatives, while a 60 person office needs one." },
      { q: "Can I appoint someone who works part time?", a: "No. Only full-time employees who know the workplace's conditions and activities can be designated as representatives. That rule is why the person who knows the floor is usually a better choice than a manager who is rarely on site." },
      { q: "Is the training done in work time?", a: "Yes. Representatives carry out their duties during ordinary working hours, and that time counts as work time. Section 18(3) also obliges the employer to provide the training a representative may reasonably require to do the job." },
      { q: "How much does the SHE Rep course cost?", a: "RSTL Centre charges R600 for the one day SHE Rep course. For comparison, published prices seen in search results on 10 September 2026 showed the course at R2,950 from NOSA, R800 from Funda Institute, and R1,800 from one Facebook trainer." },
      { q: "Do we need a safety committee as well?", a: "Once two or more representatives are appointed, a health and safety committee is mandatory under section 19, and it must meet at least once every three months. Most workplaces with more than 20 employees will pass that threshold quickly." },
      { q: "Can the SHE Rep course be run at our premises?", a: "Yes. RSTL Centre delivers the course at its Mthatha branch at 1st Floor, Old Mutual Building, Cnr York Road and Leeds Road, on site, or online where the course allows. On site training keeps a full group together and suits shift work." },
    ],
    closingHeading: "Book SHE Rep training in Mthatha",
    courseLinks: [
      { href: "/courses/health-and-safety-representative", label: "SHE Rep course" },
      { href: "/courses/ohs-act", label: "OHS Act course" },
      { href: "/courses/risk-assessment-hira", label: "risk assessment training" },
    ],
  },
  {
    slug: "she-rep-duties-appointment-letter",
    title: "SHE Rep Duties and Responsibilities in South Africa (and How to Appoint One)",
    metaTitle: "SHE Rep Duties and How to Appoint One",
    metaDescription: "SHE Rep duties under the OHS Act: who must be appointed, how many are needed, what the employer provides, and what an appointment letter has to contain.",
    primaryKeyword: "she rep duties",
    secondaryKeywords: ["she rep duties and responsibilities", "she rep duties in construction", "she rep appointment letter template", "she rep functions"],
    category: "Compliance",
    date: "2026-09-10",
    readMinutes: 7,
    excerpt: "SHE Rep duties, the ratios that decide how many representatives a workplace needs, and a step by step appointment process, including what an appointment letter must contain.",
    intro: [
      "She rep duties are easy to list and harder to carry out, because the representative is a colleague first and a safety role second. The Act does not hand that person a clipboard and a corner office. It gives them a defined set of functions, a right to time and training, and a place in a committee that management has to answer.",
      "The Occupational Health and Safety Act 85 of 1993 covers the whole arrangement. It sets out when an employer must designate a representative, how many are needed, what the employer must provide, and when a health and safety committee becomes compulsory. Getting the appointment right takes an afternoon. Getting it wrong shows up the first time an inspector or a client audits the safety file.",
      "Most workplaces get the duties roughly right and the appointment wrong, or the other way around. Both need to be on paper, and both are simple to check.",
    ],
    closing: [
      "The [SHE Rep course](/courses/health-and-safety-representative) runs one day and costs R600. Most employers pair it with the [OHS Act course](/courses/ohs-act) at R650, and many add [Risk Assessment HIRA](/courses/risk-assessment-hira) at R700 so the representative can read the risk assessment they will be working from.",
      "RSTL Centre trains at its Midrand, Durban and Mthatha centres and on site at a client's premises nationally. Classes run daily, Monday to Friday, 08:00 to 16:30, with Saturday by arrangement. See the full list on the [courses page](/courses), then book through the [contact page](/contact).",
    ],
    sections: [
      {
        heading: "What Are the Duties of a SHE Rep?",
        paragraphs: [
          "A health and safety representative represents employees on health and safety matters. The work is to identify hazards, inspect the workplace, report unsafe conditions and unsafe practices, take part in investigations, and put the employees' view to the employer during ordinary working hours. That time counts as work time.",
          "In practice the representative is the eyes of the workforce. They walk the workplace rather than wait to be told what changed. They keep a note of what they find. They raise it with the person who can fix it, and they follow up when the answer is slow. Where an incident happens, they are part of the investigation rather than a spectator to it.",
          "One limit is worth stating. The representative does not carry the legal duty to fix the hazard. That duty stays with the employer. The representative's job is to see the problem, put it on the record, and push until it is dealt with.",
        ],
      },
      {
        heading: "Who Must Be Appointed, and When",
        paragraphs: [
          "An employer with more than 20 employees must designate health and safety representatives in writing within four months of starting business or of the headcount passing 20. The number required is at least one per 100 employees or part thereof in shops and offices, and at least one per 50 employees or part thereof in all other workplaces.",
          "The ratios decide the headcount for you. A shop with 250 employees needs at least three representatives, because the count runs one per 100 employees or part thereof. A workshop, plant or construction operation with 250 employees needs at least five, because the count there runs one per 50.",
          "Eligibility is narrow in one respect. Only full-time employees who know the workplace's conditions and activities can be designated. That rules out a contractor's casual hand who has never walked the site, and it points you towards the people who understand how the work actually runs.",
        ],
      },
      {
        heading: "What the Employer Must Provide",
        paragraphs: [
          "Section 18(3) requires the employer to provide the facilities, assistance and training that a representative may reasonably require. Duties and any training happen during ordinary working hours and count as work time. Section 19 makes a health and safety committee mandatory once there are two or more representatives, and that committee must meet at least once every three months.",
          "The facilities clause covers simple things: somewhere to keep records, access to the areas being represented, and the information needed to do the job. Assistance can mean admin support or an hour with a manager. Training is the piece most employers underestimate, and it is the reason a representative ends up unsure whether they are allowed to stop a job.",
          "Once there are two or more representatives, the committee becomes part of the structure. It is where individual findings turn into decisions that management has to answer. A representative who raises a hazard and gets no response has a next step: the committee item, minuted and dated.",
        ],
      },
      {
        heading: "Section 13, 14 and 18 Are Not the Same Duty",
        paragraphs: [
          "Section 13 is the duty to inform, section 14 holds the employees' own duties, and section 18 deals with health and safety representatives. A representative carries the section 18 functions. Every employee, representative or not, still carries the section 14 duty to take reasonable care of their own safety and that of others.",
          "The confusion matters in a dispute. An employer who says the representative should have stopped the job is mixing the two roles together. An employee who thinks the representative is responsible for compliance has the wrong end of the arrangement. Keeping the sections apart makes the whole conversation clearer.",
        ],
      },
      {
        heading: "What a SHE Rep Does Week to Week",
        paragraphs: [
          "The weekly work depends on the setting. A construction representative walks the site, checks fall protection and access equipment and records what is unsafe. A retail representative checks aisles, storerooms and fire exits. An office representative checks walkways, electrical equipment and housekeeping. All three feed their findings into the same committee structure.",
        ],
        table: {"head": ["Setting", "Common duties", "What gets reported", "Typical rhythm"], "rows": [["Construction site", "Walk work areas, check fall protection, access equipment and the first aid box, watch for unsafe acts", "Hazards, near misses, repeated unsafe practices, equipment defects", "Daily walk, weekly inspection record, monthly report to the committee"], ["Retail", "Check aisles, storerooms, fire exits, stacking and slip risks", "Blocked exits, damaged shelving, poor housekeeping, wet floors", "Weekly floor walk, report to the manager, monthly committee item"], ["Office", "Check walkways, electrical leads, kitchen areas and the first aid box", "Trailing cables, blocked fire doors, faulty equipment", "Weekly walk, monthly committee item"]]},
      },
      {
        heading: "How to Appoint a Health and Safety Representative",
        paragraphs: [
          "Appointment runs in a sequence. Work out how many representatives the ratios require, consult the employees, let them nominate or elect a candidate, designate the person in writing, give them the time and the training, and set up a committee if two or more representatives exist. Skipping the consultation step is the most common mistake.",
          "Consultation is not decoration. Employees who choose their own representative use that person, and a representative imposed from above gets ignored. Where the workforce is large, divide the workplace into areas and let each area choose.",
          "The written designation is the part an auditor will ask for. It should be a single page, signed and dated. Keep a copy in the safety file and give the representative one.",
          "The last step is the committee. Two representatives mean a committee, and a committee means minuted meetings at least every three months. From there the representative has a channel, and management has a record that the hazards were raised.",
        ],
      },
      {
        heading: "What a SHE Rep Appointment Letter Must Contain",
        paragraphs: [
          "An appointment letter must name the employer and the workplace, name the representative, state the legal basis under the OHS Act, describe the area or section represented, give the number of employees and the date the appointment takes effect, and carry the signatures of both parties.",
          "The rest of the letter does the useful work. It should confirm that duties and training happen during ordinary working hours and count as work time, set out the facilities and assistance available, and point to the health and safety committee if one exists. Each signature needs a date beside it.",
          "Write it on the employer's letterhead and keep it to one page. There is no official prescribed wording, so what matters is that every field above appears and that the document is signed and dated. RSTL Centre's SHE Rep course runs one day at R600 and covers these duties in full.",
        ],
      },
    ],
    faqs: [
      { q: "What are the duties of a SHE rep?", a: "A representative identifies hazards, inspects the workplace, reports unsafe conditions and practices, takes part in incident investigations and puts the employees' view to management. The work is done during ordinary working hours and counts as work time. The duty to fix a hazard stays with the employer." },
      { q: "How many SHE reps does a workplace need?", a: "It depends on the ratio. Shops and offices need at least one per 100 employees or part thereof. All other workplaces need at least one per 50 employees or part thereof. An employer with more than 20 employees must make those designations, in writing, within four months." },
      { q: "Must a SHE rep be appointed in writing?", a: "Yes. Where there are more than 20 employees, the employer must designate representatives in writing within four months of starting business or of the headcount passing 20. The written designation is what an inspector or a client will ask for, so keep a signed, dated copy in the safety file." },
      { q: "Does a SHE rep need training?", a: "The employer must provide the training a representative may reasonably require, under section 18(3) of the Act, and that training happens in ordinary working hours and counts as work time. RSTL Centre's SHE Rep course runs one day and costs R600." },
      { q: "Is a health and safety committee compulsory?", a: "It becomes compulsory once there are two or more health and safety representatives, under section 19 of the Act. A single representative does not trigger the committee, but two do. The committee is where individual findings turn into decisions that management must answer." },
      { q: "How often must the committee meet?", a: "A health and safety committee must meet at least once every three months. Some workplaces meet monthly, which is usually easier to keep on top of. Minutes of every meeting should be kept, because they show what hazards were raised and how they were answered." },
      { q: "Does a SHE rep do the work in their own time?", a: "No. Representatives' duties and any training happen during ordinary working hours and count as work time. An employer cannot shift the role onto a lunch break or expect it after hours. The time is part of the job, not a favour." },
    ],
    closingHeading: "Book SHE Rep Training With RSTL Centre",
    courseLinks: [
      { href: "/courses/health-and-safety-representative", label: "SHE Rep course" },
      { href: "/courses/ohs-act", label: "OHS Act course" },
      { href: "/courses/risk-assessment-hira", label: "Risk Assessment HIRA" },
    ],
  },
  {
    slug: "forklift-licence-south-africa-cost",
    title: "How Much Does a Forklift Licence Cost in South Africa? (2026 Guide)",
    metaTitle: "Forklift Licence Cost in South Africa 2026",
    metaDescription: "How much does a forklift licence cost in South Africa in 2026? RSTL Centre charges R1,500 for the one day course, with published prices from about R600.",
    primaryKeyword: "how much does a forklift licence cost in south africa",
    secondaryKeywords: ["forklift licence training", "forklift operator course fees", "forklift licence south africa", "forklift operator course"],
    category: "Machine & Plant",
    date: "2026-09-10",
    readMinutes: 7,
    excerpt: "A straight answer on forklift licence costs in South Africa in 2026, what a course price normally includes, and what the word licence actually means in law.",
    intro: [
      "How much does a forklift licence cost in South Africa? RSTL Centre charges R1,500 for its one day Forklift Operator course. Published prices from small training academies that appeared in search results on 10 September 2026 range from about R600 to R4,500, and one Facebook operator advertises R2,300 to R6,800.",
      "That spread is wide because the quotes are not all for the same thing. Some are for a short course with assessment included, some are for a refresher, and some are for a group rate or a site visit. Two prices that look comparable often are not.",
      "This guide sets out what a forklift course price normally covers, what pushes the number up or down, and what the everyday word licence actually refers to in South African law. If you are budgeting for a crew, the last part matters more than the first.",
      "The figures below are for the forklift operator course specifically. Machine operator training for a TLB, excavator or grader sits in a different price band, and RSTL Centre quotes those on request.",
    ],
    closing: [
      "Send your delegate numbers and the machine types you run through [the contact page](/contact) and RSTL Centre will confirm a date and a quote. The [Forklift Operator course](/courses/forklift-operator) runs daily with no waiting period, and the [full machine and plant range](/courses) covers TLB, excavator, grader and the rest of the fleet.",
    ],
    sections: [
      {
        heading: "What a forklift operator course price normally includes",
        paragraphs: [
          "A forklift operator course price normally covers a day of training, the practical assessment on a machine, and the issuing of a certificate of training. At RSTL Centre that is one day, Monday to Friday, 08:00 to 16:30, delivered in Johannesburg and Midrand — at our Midrand centre or on your site.",
          "Some providers quote the training only and add the assessment as a separate charge. Others roll everything into one figure but limit how many delegates can share a machine in a day. Ask what the fee covers before you compare it with a lower quote, because the cheapest headline often grows once the extras are added.",
          "A few things sit outside most course prices. Travel to a remote site, machine hire, and re-assessment after a failed practical are the usual extras. If your site sits at the edge of the Johannesburg/Midrand area, ask about travel before you confirm.",
        ],
      },
      {
        heading: "What drives the price up or down",
        paragraphs: [
          "Accreditation is the first factor. A provider accredited by TETA and approved by the Chief Inspector carries the cost of maintaining that status, and its price reflects it. A cheaper trainer without that standing may not issue a certificate that satisfies the regulation, which makes the saving worthless.",
          "The machine type is the second factor. A forklift course and a TLB course are not priced the same, because the machine, the fuel, the load and the risk differ. RSTL Centre charges R1,500 for the [Forklift Operator course](/courses/forklift-operator) and R4,500 for the [TLB Operator course](/courses/tlb-operator), quoted on request.",
          "Travel, group size and whether assessment is included make up the rest. On-site training saves a fleet of vehicles a trip to town, and a group booking spreads the trainer's day across more delegates. Ask for both figures, the centre price and the on-site price.",
          "One delivery point to plan around: RSTL Centre runs its forklift and other machine operator courses in Johannesburg and Midrand only. The courses are held at our Midrand centre or on site in the Johannesburg/Midrand area, and they are not offered at the Durban, Mthatha or Nelspruit centres.",
        ],
      },
      {
        heading: "What a forklift licence actually means in South African law",
        paragraphs: [
          "In South African law the everyday word licence refers to a certificate of training. The Driven Machinery Regulations 2015 require an operator of a lifting machine to hold a certificate of training from a provider accredited by TETA, the Transport SETA, and approved by the Chief Inspector.",
          "The duty falls on the employer. Before a forklift is used, the employer must be satisfied that the operator holds the certificate, and an inspector who arrives on site will ask for it. Experience alone does not answer the question.",
          "That is why a certificate from an unaccredited trainer is not a bargain at any price. If it does not come from an accredited provider, it does not satisfy the regulation, and the employer carries the consequence. Check a provider's accreditation before you pay, and keep the certificate on file.",
        ],
      },
      {
        heading: "What changed on 30 January 2026",
        paragraphs: [
          "The National Code of Practice for Training Providers of Lifting Machine Operators says a carry card is valid for up to 24 months. That is the practical position most workplaces work to today, and it is why carry cards get checked and renewed as a routine.",
          "The position changed on 30 January 2026. A Correction Notice from the Chief Inspector replaced re-certification with relicensing, confirmed that certificates are issued only once, and allowed providers to keep issuing carry cards while a licensing body is being set up. That body has a deadline of 29 May 2027.",
          "Treat this as a regime in transition. Do not treat a fixed validity period as settled law, and do not assume a card that looks current will still be current once the licensing body begins its work. Ask before you book, and get the answer in writing.",
        ],
        table: {"head": ["Price element", "What it usually covers"], "rows": [["Training day", "Theory and machine time with a competent assessor, normally one day"], ["Practical assessment", "Observation of the operator on the machine, with real loads"], ["Certificate issuing", "The certificate of training from the accredited provider"], ["Course material", "Workbook or notes, where the provider supplies them"], ["Travel to site", "The provider's trip to your premises, often quoted separately"], ["Re-assessment", "A second practical assessment after a failed attempt, usually charged again"]]},
      },
    ],
    faqs: [
      { q: "How much does a forklift licence cost in South Africa?", a: "RSTL Centre charges R1,500 for the one day Forklift Operator course. Published prices from small training academies seen in search results on 10 September 2026 run from about R600 to R4,500, and one Facebook operator advertises R2,300 to R6,800. Compare what each fee includes." },
      { q: "How long does the forklift operator course take?", a: "One day. Training at RSTL Centre runs Monday to Friday from 08:00 to 16:30, with Saturday sessions by arrangement and no waiting period between classes. The day includes theory and practical assessment on the machine, so the delegate must be present in person." },
      { q: "Is a forklift licence the same as a certificate of training?", a: "In everyday language people say licence. In law, the Driven Machinery Regulations 2015 refer to a certificate of training from a provider accredited by TETA and approved by the Chief Inspector. Employers should ask for the certificate, not for a licence card." },
      { q: "Does a forklift certificate expire?", a: "Be careful here. The National Code of Practice sets a carry card at up to 24 months, and a Correction Notice dated 30 January 2026 moved the regime to relicensing with a licensing body due by 29 May 2027. Do not treat a fixed validity period as settled law." },
      { q: "Can I do forklift training online?", a: "No. Forklift training is practical and cannot be delivered online. The operator has to be assessed on a machine with real loads and a competent assessor watching. Theory may be handled in a blended format, but the practical assessment is always in person." },
      { q: "What is included in the R1,500 forklift course fee?", a: "It covers the one day operator course, the practical assessment on the machine and the issuing of the certificate of training. Training runs in Johannesburg and Midrand — at our Midrand centre or on your site — and the final price is quoted on request once RSTL Centre knows your venue and delegate numbers." },
      { q: "Does RSTL Centre also train TLB and other machine operators?", a: "Yes. RSTL Centre runs 34 machine and plant courses, including TLB, excavator, grader, dump truck and front end loader operators. Machine operator courses are delivered in Johannesburg and Midrand only — at our Midrand centre or on site in the Johannesburg/Midrand area. The TLB Operator course costs R4,500 and is quoted on request. The full range is listed on the course page." },
    ],
    closingHeading: "Book a forklift operator course",
    courseLinks: [
      { href: "/courses/forklift-operator", label: "Forklift Operator course" },
      { href: "/courses/tlb-operator", label: "TLB Operator course" },
    ],
  },
];

/** Newest first is the publishing order we want on the index, so keep array order. */
export const PUBLISHED_ARTICLES: Article[] = ALL_ARTICLES;

export const ARTICLE_BY_SLUG: Record<string, Article> = Object.fromEntries(
  ALL_ARTICLES.map((a) => [a.slug, a])
);

export function articleUrl(article: Article | string): string {
  const slug = typeof article === "string" ? article : article.slug;
  return `/articles/${slug}`;
}

/** Other articles to cross-link, excluding the current one. */
export function otherArticles(slug: string, limit = 3): Article[] {
  return ALL_ARTICLES.filter((a) => a.slug !== slug).slice(0, limit);
}
