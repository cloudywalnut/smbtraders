type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "quote"; text: string };

type Post = {
  slug: string;
  title: string;
  dek: string;
  date: string;
  readMins: number;
  tag: "Procurement" | "Pricing" | "Paints" | "Quality" | "Legacy";
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "one-supplier-vs-ten-vendors",
    title: "One supplier vs. ten vendors: the hidden cost of fragmented procurement",
    dek: "Why Karachi's plant managers are consolidating MRO purchasing under a single general order supplier, and what it actually saves.",
    date: "2026-11-28",
    readMins: 6,
    tag: "Procurement",
    body: [
      { t: "p", text: "Walk into almost any factory store in Korangi, SITE or Port Qasim and you will find the same thing: a drawer full of visiting cards. One for the pipe dealer, one for valves and flanges, one for cable, one for paint, another for safety shoes and welding rods. Each one is a relationship someone has to manage, each one sends its own invoice, and each one has its own idea of what 'delivered tomorrow' means." },
      { t: "p", text: "None of those vendors is necessarily bad. The cost is in the gaps between them." },
      { t: "h2", text: "Where the money actually goes" },
      { t: "p", text: "Procurement teams usually compare unit prices. But the unit price is rarely where a maintenance budget leaks. It leaks in the work that surrounds every purchase:" },
      { t: "ul", items: [
        "Raising separate purchase orders, approvals and GRNs for each vendor, every time.",
        "Chasing five delivery schedules for one shutdown job, where the slowest part sets the restart date.",
        "Reconciling different invoice formats, tax treatments and credit terms at month end.",
        "Returning wrong-spec parts, because a counter salesman guessed at a part number.",
        "Downtime: the hours a line sits idle waiting for the one component nobody owned.",
      ] },
      { t: "quote", text: "A cheaper valve that arrives two days late is the most expensive valve you will ever buy." },
      { t: "h2", text: "What a general order supplier changes" },
      { t: "p", text: "A general order supplier takes one requirement list, however mixed, and returns one quotation, one delivery plan and one invoice. Pipe, valves, flanges, steel, paint, cable and site consumables arrive together, checked against your specification before they leave the warehouse." },
      { t: "p", text: "That consolidation does three things. It shortens your purchasing cycle, because one PO replaces many. It gives you a single point of accountability, so when something is wrong there is exactly one number to call. And it gives your supplier enough volume across categories to negotiate better rates with manufacturers and distributors, savings that can be passed back to you." },
      { t: "h2", text: "When it makes sense — and when it doesn't" },
      { t: "p", text: "If you buy one specialised item in very large volume, going direct to the manufacturer may still win. But most facilities don't buy that way. They buy hundreds of line items in small and medium quantities across many categories. That is exactly the purchasing pattern a general order supplier is built for." },
      { t: "p", text: "Since 2007, that has been SMB Traders' work: taking the drawer of visiting cards and turning it into one dependable line." },
    ],
  },
  {
    slug: "how-to-read-an-industrial-quotation",
    title: "How to read an industrial quotation (and spot the ones hiding something)",
    dek: "Lowest total isn't always lowest cost. Here is what an honest, itemised quote should show you, line by line.",
    date: "2026-10-14",
    readMins: 5,
    tag: "Pricing",
    body: [
      { t: "p", text: "Two quotations arrive for the same requirement list. One is 8% cheaper. Before you sign it, read both again, slowly. In industrial supply, the price gap between quotes is often explained by what is quietly missing from the cheaper one." },
      { t: "h2", text: "Six things every line should tell you" },
      { t: "ul", items: [
        "Make and model, or a clear statement that an equivalent is offered and which one.",
        "Exact specification: rating, size, grade, standard. 'Gate valve 6 inch' is not a specification; '6 inch, Class 150, flanged, cast steel body' is.",
        "Unit of measure and quantity, so a 'coil' cannot quietly become 90 metres instead of 100.",
        "Unit price and line total, with sales tax shown separately rather than buried.",
        "Delivery lead time per line, not one optimistic date for the whole order.",
        "Validity period. Prices in Pakistan move with the rupee and import duties, and an honest quote says how long it holds.",
      ] },
      { t: "h2", text: "Red flags" },
      { t: "p", text: "Be careful with quotes that give a single lump sum, leave out brand names, or describe items more loosely than your enquiry did. Be careful, too, with prices far below the market. Genuine valves, seamless pipe, cable and coatings have a floor price set by the manufacturer. Anything far under it is either old stock, a grey import, or not what it claims to be." },
      { t: "quote", text: "A transparent quote is a promise you can hold someone to." },
      { t: "h2", text: "How we quote" },
      { t: "p", text: "Every SMB Traders quotation is itemised line by line, with brand, specification, unit, lead time and tax shown separately. If we propose an alternative to the brand you asked for, we say so on the line and explain why. If a price depends on the exchange rate, we tell you how long it holds. That is not a sales technique. It is how we have kept clients across four provinces for nearly two decades." },
    ],
  },
  {
    slug: "matching-paint-to-the-drawing",
    title: "Matching paint to the drawing: RAL codes, shade cards and batch consistency",
    dek: "The designer specified 'warm grey.' The site received three different greys. Here's how to make sure that never happens.",
    date: "2026-09-02",
    readMins: 7,
    tag: "Paints",
    body: [
      { t: "p", text: "Colour is the one specification everyone thinks they've communicated clearly, and almost no one has. 'Off-white', 'warm grey' and 'company green' mean something different to the designer, the contractor, the tinting machine and the painter on the scaffold." },
      { t: "h2", text: "Start with a reference system" },
      { t: "p", text: "For industrial work, the RAL Classic system is the common language: RAL 7035 is the same light grey in Karachi as it is in Hamburg. For decorative work, manufacturers' own shade cards are standard, but always record both the shade name and its code. A code survives a phone call; a name rarely does." },
      { t: "ul", items: [
        "Specify a code (RAL, NCS or the manufacturer's card number), never only a name.",
        "Specify the sheen: matt, eggshell, satin, semi-gloss or gloss. The same tint reads very differently in each.",
        "Specify the substrate: concrete, plaster, mild steel, galvanised steel or timber. It decides the primer.",
        "Approve a physical sample patch on site, in site lighting, before bulk tinting.",
      ] },
      { t: "h2", text: "Batch consistency is the silent problem" },
      { t: "p", text: "Even machine-tinted paint can drift slightly between batches. On a hotel corridor or a factory façade, that drift shows up as a visible line where one batch ends and the next begins. The fix is simple but requires planning: estimate the full quantity up front and have it tinted and supplied from a single batch, or box (inter-mix) the batches before application." },
      { t: "quote", text: "Order the whole wall's worth of colour at once, not one bucket at a time." },
      { t: "h2", text: "Use the colour field in our quote form" },
      { t: "p", text: "Our quote builder lets you pick from a RAL fan-deck, type a custom code or hex value, choose the finish and the substrate, and attach notes from your designer. We tint to that specification, supply data sheets for the system, and batch-match the full quantity." },
    ],
  },
  {
    slug: "genuine-parts-why-it-matters",
    title: "Genuine vs. lookalike: why provenance matters in valves, pipe and cable",
    dek: "Counterfeit industrial parts don't just fail early. They fail dangerously. A practical guide to buying with confidence.",
    date: "2026-07-19",
    readMins: 5,
    tag: "Quality",
    body: [
      { t: "p", text: "A valve that weeps under pressure, a cable undersized for its rating, a fall-arrest harness with stitching that gives way. These are not just quality problems; they are safety incidents waiting for a date. And lookalike parts are designed specifically to pass a quick glance at a store counter." },
      { t: "h2", text: "Practical checks before you accept a delivery" },
      { t: "ul", items: [
        "Packaging: genuine products carry consistent printing, batch codes and holograms where the brand uses them.",
        "Weight and finish: lookalike valves, fittings and cable are often noticeably lighter, thinner-walled or roughly finished.",
        "Documentation: ask for test certificates or the manufacturer's data sheet for critical items.",
        "Price: if it is far below the market rate, ask why before you ask how soon.",
        "Traceability: your supplier should be able to tell you where the part came from.",
      ] },
      { t: "h2", text: "Our position" },
      { t: "p", text: "We source through established distribution channels, inspect deliveries against your specification before dispatch, and we will tell you plainly when an item is an equivalent rather than the brand you named. Hotels, airlines, refineries and manufacturers trust us with their sites for one reason: what arrives is what was quoted." },
      { t: "quote", text: "Trust is not a slogan on our letterhead. It is a delivery note that matches the invoice." },
    ],
  },
  {
    slug: "earn-trust-with-business",
    title: "Earn trust with business: lessons from nearly two decades on Karachi's supply lines",
    dek: "SMB Traders was registered in 2007 with one principle. Here's what it has meant in practice.",
    date: "2026-05-06",
    readMins: 4,
    tag: "Legacy",
    body: [
      { t: "p", text: "There's a notion that to grow a business you have to be ruthless. We have always believed there is a better way to grow: one where what is good for the company is also good for the client, and for the people on the shop floor who depend on the parts we deliver." },
      { t: "p", text: "SMB Traders was established and registered in 2007, with its main office in Karachi. The principle on the door was short: earn trust with business." },
      { t: "h2", text: "What that has meant, day to day" },
      { t: "ul", items: [
        "Answering the phone at 7pm when a line is down, and treating the problem as ours.",
        "Quoting honestly, even when it means telling a client a cheaper option exists.",
        "Saying 'we can't get that by Thursday' rather than promising and missing.",
        "Delivering across Sindh, Punjab, Balochistan and Khyber Pakhtunkhwa with the same standard.",
      ] },
      { t: "p", text: "That approach built relationships with hotels, airlines, energy companies and manufacturers who could choose any supplier in the city and kept choosing us." },
      { t: "quote", text: "Customer satisfaction is the ultimate goal of our company." },
      { t: "p", text: "Our vision has stayed the same since day one: to be the most trusted name in electrical, mechanical and pneumatic hardware, and in industrial and decorative paints trading. The website has changed. The principle hasn't." },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
