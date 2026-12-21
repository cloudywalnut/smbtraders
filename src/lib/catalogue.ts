/**
 * SMB Traders supply catalogue.
 * Divisions are ordered by purchase volume and gross profit (2025–26 procurement and sales data).
 * Items carry no prices: everything is quoted per enquiry.
 */

export type Item = {
  sku: string;
  name: string;
  spec: string;
  unit: string;
  tags?: string[];
};

export type Category = {
  slug: string;
  /** Two-letter division code, also selects the division's glyph. */
  code: string;
  name: string;
  short: string;
  blurb: string;
  sectors: string[];
  accent: string;
  /** Shows the RAL colour strip on the division page. */
  colourMatched?: boolean;
  items: Item[];
};

/** A catalogue item with its division attached, for flat listings and search. */
export type CatalogueItem = Item & { category: string; categoryCode: string; categoryName: string };

export const categories: Category[] = [
  {
    slug: "pipes-tubes",
    code: "PT",
    name: "Pipes & Tubes",
    short: "GI, MS, SS, HDPE & UPVC pipe",
    blurb:
      "Our largest line. Seamless and ERW MS pipe in every common schedule, galvanised and stainless pipe, and HDPE and UPVC for water and process lines. Cut to length or by the full joint, with mill certificates on request.",
    sectors: ["Process plants", "Utilities", "Fire-fighting lines", "Contractors"],
    accent: "#01a459",
    items: [
      { sku: "PT-101", name: "MS Seamless Pipe", spec: "½\"–12\" · Sch 40 / Sch 80 · ASTM A106 Gr B", unit: "ft", tags: ["ms", "seamless"] },
      { sku: "PT-102", name: "MS ERW Pipe", spec: "½\"–8\" · light / medium / heavy", unit: "ft", tags: ["ms", "erw"] },
      { sku: "PT-103", name: "GI Pipe", spec: "½\"–6\" · hot-dip galvanised · threaded / plain", unit: "ft", tags: ["gi"] },
      { sku: "PT-104", name: "SS Pipe & Tube", spec: "SS 304 / 316 · Sch 10 / 40 · seamless & welded", unit: "metre", tags: ["ss"] },
      { sku: "PT-105", name: "HDPE Pipe", spec: "20–315 mm · PN 6–16", unit: "ft", tags: ["plastic"] },
      { sku: "PT-106", name: "UPVC / PPR Pipe", spec: "½\"–6\" · pressure & drainage grades", unit: "ft", tags: ["plastic"] },
      { sku: "PT-107", name: "Square & Rectangular Tube", spec: "MS / GI hollow sections · 1–3 mm wall", unit: "ft", tags: ["structural"] },
    ],
  },
  {
    slug: "valves",
    code: "VL",
    name: "Valves",
    short: "Gate, ball, globe, check & butterfly",
    blurb:
      "Isolation and control valves from ½\" to 24\", in cast iron, carbon steel and stainless steel, flanged or screwed, Class 150 to 600. Matched to your line size, rating and media, with test certificates for critical service.",
    sectors: ["Water & steam", "Oil & gas", "Fire-fighting", "HVAC plant rooms"],
    accent: "#0f6269",
    items: [
      { sku: "VL-201", name: "Gate Valves", spec: "2\"–24\" · CS / MS / CI · flanged · Class 150–300", unit: "pcs", tags: ["isolation"] },
      { sku: "VL-202", name: "Ball Valves", spec: "½\"–8\" · brass / CS / SS 316 · full bore", unit: "pcs", tags: ["isolation"] },
      { sku: "VL-203", name: "Globe Valves", spec: "½\"–8\" · CS / SS · flanged & socket-weld", unit: "pcs", tags: ["control"] },
      { sku: "VL-204", name: "Check Valves", spec: "Swing / dual-plate / lift · ½\"–12\"", unit: "pcs", tags: ["non-return"] },
      { sku: "VL-205", name: "Butterfly Valves", spec: "2\"–24\" · wafer / lug · lever & gear operated", unit: "pcs", tags: ["isolation"] },
      { sku: "VL-206", name: "Needle & Instrument Valves", spec: "SS 316 · ¼\"–1\" NPT · up to 6000 psi", unit: "pcs", tags: ["instrumentation"] },
      { sku: "VL-207", name: "Strainers & Float Valves", spec: "Y-type strainers · float & foot valves", unit: "pcs", tags: ["ancillary"] },
    ],
  },
  {
    slug: "flanges-fittings",
    code: "FF",
    name: "Flanges & Fittings",
    short: "SORF, blind, elbows, tees & gaskets",
    blurb:
      "Everything that joins a line together: slip-on, weld-neck and blind flanges to ASME B16.5, butt-weld and threaded fittings, and the gaskets and stud bolts to seal them. Sized ½\" to 24\" and supplied by the piece or by the job.",
    sectors: ["Pipe fabricators", "Maintenance shutdowns", "Pump rooms", "New installations"],
    accent: "#19baaf",
    items: [
      { sku: "FF-301", name: "Slip-on / SORF Flanges", spec: "½\"–24\" · MS / CS · Class 150 / 300", unit: "pcs", tags: ["flanges"] },
      { sku: "FF-302", name: "Blind Flanges", spec: "Up to 24\" · 150 / 300 class · plate-cut options", unit: "pcs", tags: ["flanges"] },
      { sku: "FF-303", name: "Weld-neck Flanges", spec: "ASME B16.5 · CS A105 / SS 304 / 316", unit: "pcs", tags: ["flanges"] },
      { sku: "FF-304", name: "Butt-weld Fittings", spec: "Elbows, tees, reducers, caps · ASME B16.9 · Sch 40 / 80", unit: "pcs", tags: ["fittings"] },
      { sku: "FF-305", name: "GI & Threaded Fittings", spec: "Elbows, sockets, unions, nipples · ½\"–4\"", unit: "pcs", tags: ["fittings"] },
      { sku: "FF-306", name: "SS Fittings", spec: "SS 304 / 316 · butt-weld & screwed", unit: "pcs", tags: ["fittings", "ss"] },
      { sku: "FF-307", name: "Gaskets", spec: "CAF, rubber, PTFE, spiral-wound · all flange sizes", unit: "pcs", tags: ["sealing"] },
      { sku: "FF-308", name: "Stud Bolts & Nuts", spec: "B7 / 2H · zinc or plain · all flange sets", unit: "set", tags: ["fasteners"] },
      { sku: "FF-309", name: "UPVC, PPR & HDPE Fittings", spec: "Elbows, tees, sockets, unions, ball valves · ½\"–6\"", unit: "pcs", tags: ["fittings", "plastic"] },
    ],
  },
  {
    slug: "steel-sheets",
    code: "SS",
    name: "Steel & Sheets",
    short: "MS, GI & SS sheet, plate & sections",
    blurb:
      "Plate and sheet for fabrication, cladding and repairs, plus structural sections for frames, platforms and supports. MS, GI and stainless, supplied full-sheet or cut to size.",
    sectors: ["Fabrication shops", "Structural works", "Tank & duct makers", "Maintenance"],
    accent: "#313131",
    items: [
      { sku: "SS-401", name: "MS Plates", spec: "3–50 mm · full sheet or cut to size", unit: "kg", tags: ["ms", "plate"] },
      { sku: "SS-402", name: "GI Sheets", spec: "18–28 SWG · plain & corrugated", unit: "sheet", tags: ["gi", "sheet"] },
      { sku: "SS-403", name: "SS Sheets", spec: "SS 304 / 316 · 0.5–6 mm · 2B / BA / matt", unit: "sheet", tags: ["ss", "sheet"] },
      { sku: "SS-404", name: "Chequered Plate", spec: "MS / aluminium · 3–8 mm", unit: "sheet", tags: ["plate"] },
      { sku: "SS-405", name: "Beams & Channels", spec: "I-beams, H-beams, C-channels · 3\"–12\"", unit: "ft", tags: ["structural"] },
      { sku: "SS-406", name: "Angles & Flats", spec: "MS angle, flat bar & round bar · all common sizes", unit: "kg", tags: ["structural"] },
      { sku: "SS-407", name: "Expanded Metal & Grating", spec: "Walkway grating · expanded mesh", unit: "sheet", tags: ["fabrication"] },
    ],
  },
  {
    slug: "paints-coatings",
    code: "PC",
    name: "Paints & Coatings",
    short: "Enamels, primers, epoxy & emulsions",
    blurb:
      "Industrial and decorative paint in one place: red oxide and zinc primers, synthetic enamels, epoxy and PU systems, emulsions and weather coats, with the thinners and mixing oils to go with them. Tinted to RAL or shade-card code and batch-matched.",
    sectors: ["Plant maintenance", "Structural steel", "Hotels & offices", "Developers"],
    accent: "#c2410c",
    colourMatched: true,
    items: [
      { sku: "PC-501", name: "Synthetic Enamel Paint", spec: "Gloss / matt · full RAL & machine colours", unit: "litre", tags: ["enamel"] },
      { sku: "PC-502", name: "Red Oxide Primer", spec: "Anti-corrosive · steel & structures", unit: "litre", tags: ["primer"] },
      { sku: "PC-503", name: "Zinc & Epoxy Primers", spec: "Zinc-rich / zinc phosphate · 2-pack epoxy", unit: "litre", tags: ["primer"] },
      { sku: "PC-504", name: "Epoxy Floor Coating", spec: "Self-levelling & roller grade · RAL range", unit: "kg", tags: ["industrial", "floor"] },
      { sku: "PC-505", name: "Polyurethane Topcoat", spec: "UV-stable · gloss / semi-gloss", unit: "litre", tags: ["industrial"] },
      { sku: "PC-506", name: "High-Heat Silicone Paint", spec: "Up to 600°C · aluminium / black", unit: "litre", tags: ["specialty"] },
      { sku: "PC-507", name: "Road & Line Marking Paint", spec: "Chlorinated rubber · yellow / white", unit: "litre", tags: ["marking"] },
      { sku: "PC-508", name: "Interior Matt Emulsion", spec: "Low-VOC · washable · tintable", unit: "litre", tags: ["decorative", "interior"] },
      { sku: "PC-509", name: "Silk & Satin Emulsion", spec: "Wipeable sheen · tintable", unit: "litre", tags: ["decorative", "interior"] },
      { sku: "PC-510", name: "Weather-Shield Exterior", spec: "Anti-fungal · UV resistant", unit: "litre", tags: ["decorative", "exterior"] },
      { sku: "PC-511", name: "Textured & Designer Finishes", spec: "Stucco, metallic, sand-texture", unit: "kg", tags: ["decorative", "designer"] },
      { sku: "PC-512", name: "Wood Lacquers & Stains", spec: "NC / PU · clear & tinted", unit: "litre", tags: ["wood"] },
      { sku: "PC-513", name: "Thinners & Mixing Oil", spec: "Synthetic thinner, NC thinner, mixing oil, hardeners", unit: "litre", tags: ["ancillary"] },
      { sku: "PC-514", name: "Wall Putty, Brushes & Rollers", spec: "Acrylic putty, alkali-resistant primer, brushes, rollers", unit: "lot", tags: ["prep", "application"] },
      { sku: "PC-515", name: "Aerosol Spray Paint", spec: "400 ml cans · gloss, matt, metallic & heat-resistant", unit: "pcs", tags: ["aerosol"] },
    ],
  },
  {
    slug: "electrical",
    code: "EL",
    name: "Cables & Electrical",
    short: "Armoured cable, wires & switchgear",
    blurb:
      "Power and control cable from 1.5 to 300 mm², building wire, and the switchgear, lighting and accessories that finish an installation. Supplied by the metre or the drum, with the glands and lugs to terminate it.",
    sectors: ["Factories", "Commercial buildings", "Panel builders", "Utilities"],
    accent: "#2f6fd6",
    items: [
      { sku: "EL-601", name: "PVC Armoured Power Cable", spec: "2–4 core · 4–300 mm² · copper / aluminium", unit: "metre", tags: ["cable"] },
      { sku: "EL-602", name: "XLPE Power Cable", spec: "Single & multi-core · LT rated", unit: "metre", tags: ["cable"] },
      { sku: "EL-603", name: "Building & Flexible Wire", spec: "1.5–16 mm² · single core & flexible", unit: "coil", tags: ["wire"] },
      { sku: "EL-604", name: "Control & Instrument Cable", spec: "Multi-core · screened & unscreened", unit: "metre", tags: ["cable"] },
      { sku: "EL-605", name: "Miniature Circuit Breakers", spec: "1P/2P/3P · 6A–63A · B & C curve", unit: "pcs", tags: ["switchgear"] },
      { sku: "EL-606", name: "Moulded Case Circuit Breakers", spec: "100A–1600A · adjustable trip", unit: "pcs", tags: ["switchgear"] },
      { sku: "EL-607", name: "Contactors & Overload Relays", spec: "AC-3 duty · 9A–300A · coils 24–415V", unit: "pcs", tags: ["control"] },
      { sku: "EL-608", name: "Distribution Boards", spec: "Surface / flush · 4–36 way", unit: "pcs", tags: ["panels"] },
      { sku: "EL-609", name: "LED Flood & High-Bay Lights", spec: "50W–400W · IP65 · flood, high-bay, tube & street", unit: "pcs", tags: ["lighting"] },
      { sku: "EL-610", name: "Cable Trays, Glands & Lugs", spec: "Brass glands, copper lugs, GI cable trays", unit: "lot", tags: ["accessories"] },
      { sku: "EL-611", name: "Switches, Sockets & Conduit", spec: "Wiring accessories, extension boards, PVC conduit & casing", unit: "pcs", tags: ["wiring"] },
    ],
  },
  {
    slug: "welding-safety",
    code: "WS",
    name: "Welding & Safety",
    short: "Electrodes, gases, abrasives & PPE",
    blurb:
      "Consumables for the fabrication bay and protection for the people using them: electrodes, abrasives, gas-cutting sets and industrial gases, certified PPE, and site safety signage.",
    sectors: ["Fabrication", "Construction sites", "Maintenance crews", "Contractors"],
    accent: "#e11d48",
    items: [
      { sku: "WS-701", name: "Welding Electrodes", spec: "E6013 / E7018 · 2.5–5 mm", unit: "kg", tags: ["welding"] },
      { sku: "WS-702", name: "Cutting & Grinding Discs", spec: "4\"–14\" · steel & stainless", unit: "pcs", tags: ["welding", "abrasives"] },
      { sku: "WS-703", name: "Gas Cutting Sets & Regulators", spec: "Torches, nozzles, hoses, regulators", unit: "set", tags: ["welding"] },
      { sku: "WS-704", name: "Welding Machines & Holders", spec: "Inverter welders, holders, earth clamps, cable", unit: "pcs", tags: ["welding"] },
      { sku: "WS-705", name: "Safety Helmets & Shoes", spec: "EN 397 helmets · steel-toe S1P / S3 shoes", unit: "pcs", tags: ["ppe"] },
      { sku: "WS-706", name: "Gloves, Goggles & Masks", spec: "Leather, cut & chemical gloves · welding shields", unit: "pair", tags: ["ppe"] },
      { sku: "WS-707", name: "Harnesses & Coveralls", spec: "Full-body harness, lanyards, coveralls, hi-vis", unit: "pcs", tags: ["ppe"] },
      { sku: "WS-708", name: "Abrasives", spec: "Flap discs 4\"–7\", wire cup brushes, emery rolls & sheets", unit: "pcs", tags: ["abrasives"] },
      { sku: "WS-709", name: "Industrial Gases", spec: "Oxygen, acetylene, argon, CO₂, nitrogen · filled cylinders", unit: "cylinder", tags: ["welding", "gases"] },
      { sku: "WS-710", name: "Safety Signs & Barricading", spec: "Safety signage, traffic cones, barrier tape & chains", unit: "lot", tags: ["site safety"] },
    ],
  },
  {
    slug: "fire-safety",
    code: "FR",
    name: "Fire Safety",
    short: "Extinguishers, hose reels, hydrants & detection",
    blurb:
      "Fire-fighting and fire-protection equipment, supply only: portable and wheeled extinguishers, hose reels, hydrant and landing valves, sprinklers, cabinets, detection devices and emergency signage. Specified to your drawings or fire-safety plan and delivered ready to install.",
    sectors: ["Factories & warehouses", "Hotels", "Commercial buildings", "Contractors"],
    accent: "#dc2626",
    items: [
      { sku: "FR-1101", name: "Portable Fire Extinguishers", spec: "ABC dry powder, CO₂, foam, water · 1–12 kg · with wall brackets", unit: "pcs", tags: ["extinguishers"] },
      { sku: "FR-1102", name: "Wheeled Fire Extinguishers", spec: "Dry powder, CO₂, foam trolley units · 25–100 kg", unit: "pcs", tags: ["extinguishers"] },
      { sku: "FR-1103", name: "Fire Hose Reels", spec: "19–25 mm · 30 m · swing-type & fixed", unit: "pcs", tags: ["hose"] },
      { sku: "FR-1104", name: "Fire Hose & Couplings", spec: "RRL & canvas hose 1½\"–2½\" · instantaneous & Storz couplings", unit: "length", tags: ["hose"] },
      { sku: "FR-1105", name: "Landing Valves, Branch Pipes & Nozzles", spec: "Gun-metal / aluminium · oblique & right-angle landing valves", unit: "pcs", tags: ["hydrant"] },
      { sku: "FR-1106", name: "Fire Hydrants & Hydrant Valves", spec: "Pillar hydrants, OS&Y gate valves, butterfly & check valves", unit: "pcs", tags: ["hydrant"] },
      { sku: "FR-1107", name: "Sprinkler Heads & Grooved Fittings", spec: "Pendant, upright & sidewall · 68°C · grooved couplings & tees", unit: "pcs", tags: ["sprinkler"] },
      { sku: "FR-1108", name: "Fire Cabinets & Extinguisher Boxes", spec: "MS / SS hose-reel cabinets · extinguisher stands & boxes", unit: "pcs", tags: ["cabinets"] },
      { sku: "FR-1109", name: "Fire Alarm & Detection Devices", spec: "Smoke & heat detectors, manual call points, sounders, control panels", unit: "pcs", tags: ["detection"] },
      { sku: "FR-1110", name: "Fire Blankets, Buckets & Sand Stands", spec: "Fire blankets 1.2–1.8 m · fire buckets with stands", unit: "pcs", tags: ["first response"] },
      { sku: "FR-1111", name: "Emergency Lights & Exit Signs", spec: "Rechargeable emergency lights · photoluminescent exit & fire-point signs", unit: "pcs", tags: ["signage"] },
    ],
  },
  {
    slug: "fasteners-tools",
    code: "FT",
    name: "Fasteners, Hoses & Tools",
    short: "Fasteners, hoses, lifting, sealants & tools",
    blurb:
      "The general hardware every site runs through: anchor and high-tensile bolts, industrial and hydraulic hoses with couplings, lubricants, lifting and rigging gear, adhesives and tapes, gauges and test instruments, and hand and power tools.",
    sectors: ["Maintenance stores", "Workshops", "Erection crews", "Facilities"],
    accent: "#f0b429",
    items: [
      { sku: "FT-801", name: "Anchor Bolts", spec: "J / L type · with double nut & washer · M12–M64", unit: "set", tags: ["fasteners"] },
      { sku: "FT-802", name: "Bolts, Nuts & Washers", spec: "Gr 8.8 / 10.9 · MS / SS · M6–M48", unit: "kg", tags: ["fasteners"] },
      { sku: "FT-803", name: "Industrial & Hydraulic Hose", spec: "Air, water, fire & hydraulic · ½\"–4\"", unit: "ft", tags: ["hoses"] },
      { sku: "FT-804", name: "Hose Couplings & Clamps", spec: "Camlock, Storz, quick-release, clamps", unit: "pcs", tags: ["hoses"] },
      { sku: "FT-805", name: "Lubricants & Oils", spec: "Gear, hydraulic & engine oil · grease", unit: "litre", tags: ["lubricants"] },
      { sku: "FT-806", name: "Chain Blocks & Hoists", spec: "Chain blocks, lever hoists, beam trolleys · 0.5–10 ton", unit: "pcs", tags: ["lifting"] },
      { sku: "FT-807", name: "Slings, Shackles & Wire Rope", spec: "Polyester slings, wire rope, shackles, eye bolts, turnbuckles", unit: "pcs", tags: ["lifting", "rigging"] },
      { sku: "FT-808", name: "Adhesives & Sealants", spec: "Silicone, epoxy putty, thread-locker, gasket maker", unit: "pcs", tags: ["sealants"] },
      { sku: "FT-809", name: "Industrial Tapes", spec: "PTFE thread tape, PVC insulation, duct & masking tape", unit: "roll", tags: ["tapes"] },
      { sku: "FT-810", name: "Pressure & Temperature Gauges", spec: "Bourdon gauges 0–1000 bar · glycerine-filled · dial thermometers", unit: "pcs", tags: ["instruments"] },
      { sku: "FT-811", name: "Electrical Test Instruments", spec: "Multimeters, clamp meters, insulation testers", unit: "pcs", tags: ["instruments"] },
      { sku: "FT-812", name: "Measuring Tools", spec: "Verniers, micrometers, measuring tapes, spirit levels", unit: "pcs", tags: ["instruments"] },
      { sku: "FT-813", name: "Hand Tools", spec: "Spanners, sockets, pipe wrenches, insulated sets", unit: "pcs", tags: ["tools"] },
      { sku: "FT-814", name: "Power Tools", spec: "Drills, angle grinders, rotary hammers, cut-off saws", unit: "pcs", tags: ["tools"] },
      { sku: "FT-815", name: "Drill Bits & Cutting Blades", spec: "HSS & masonry bits, hole saws, hacksaw & jigsaw blades", unit: "pcs", tags: ["tools", "consumables"] },
      { sku: "FT-816", name: "Nails, Screws, Rivets & Wall Plugs", spec: "Wood & self-tapping screws, blind rivets, rawl plugs, nails", unit: "box", tags: ["fasteners"] },
      { sku: "FT-817", name: "Locks, Hinges & Door Hardware", spec: "Padlocks, hinges, door closers, handles, tower bolts", unit: "pcs", tags: ["hardware"] },
      { sku: "FT-818", name: "Chain, Wire Mesh & Barbed Wire", spec: "Link chain, welded & chain-link mesh, barbed & binding wire", unit: "kg", tags: ["hardware", "wire"] },
    ],
  },
  {
    slug: "facility-supplies",
    code: "FS",
    name: "Facility & Housekeeping",
    short: "Cleaning, HVAC, plumbing, furniture & office",
    blurb:
      "The general-order side of running a building: cleaning and hygiene consumables, HVAC and refrigeration spares, sanitary and plumbing fittings, furniture and storage, packaging, and office and pantry supplies, delivered on a schedule so stores never run dry.",
    sectors: ["Hotels", "Corporate offices", "Factories", "Institutions"],
    accent: "#7c9a3a",
    items: [
      { sku: "FS-901", name: "Soap, Handwash & Sanitiser", spec: "Liquid & bar · bulk cans & refills", unit: "litre", tags: ["hygiene"] },
      { sku: "FS-902", name: "Cleaning Chemicals", spec: "Floor cleaner, degreaser, bleach, phenyl", unit: "litre", tags: ["cleaning"] },
      { sku: "FS-903", name: "Tissue, Garbage Bags & Mops", spec: "Rolls, hand towels, bin liners, mops & wipers", unit: "lot", tags: ["housekeeping"] },
      { sku: "FS-904", name: "AC Compressors & Spares", spec: "Compressors, fan motors, capacitors, PCBs, contactors", unit: "pcs", tags: ["hvac"] },
      { sku: "FS-905", name: "Refrigerant Gas", spec: "R-22, R-32, R-134a, R-410A · cylinders", unit: "cylinder", tags: ["hvac", "gases"] },
      { sku: "FS-906", name: "Copper Pipe & Insulation", spec: "¼\"–1⅛\" soft & hard drawn · rubber insulation, AC tape", unit: "ft", tags: ["hvac"] },
      { sku: "FS-907", name: "AC Filters, Ducting & Grilles", spec: "Pre-filters, HEPA, flexible duct, grilles & diffusers", unit: "pcs", tags: ["hvac"] },
      { sku: "FS-908", name: "Taps, Mixers & Plumbing Valves", spec: "Pillar & bib cocks, mixers, angle & float valves", unit: "pcs", tags: ["sanitary", "plumbing"] },
      { sku: "FS-909", name: "Sanitary Fittings & Drains", spec: "WC fittings, flush valves, floor drains, traps, health faucets", unit: "pcs", tags: ["sanitary", "plumbing"] },
      { sku: "FS-910", name: "Office & Site Furniture", spec: "Desks, chairs, workstations, site-office furniture", unit: "pcs", tags: ["furniture"] },
      { sku: "FS-911", name: "Steel Racks, Lockers & Cabinets", spec: "Slotted-angle racks, staff lockers, filing & tool cabinets", unit: "pcs", tags: ["furniture", "storage"] },
      { sku: "FS-912", name: "Rubber, Plastic & Packaging", spec: "Rubber sheet, tarpaulin, stretch film, packing tape", unit: "lot", tags: ["packaging"] },
      { sku: "FS-913", name: "Office & Pantry Supplies", spec: "Stationery, printer paper, pantry consumables", unit: "lot", tags: ["office"] },
    ],
  },
  {
    slug: "mechanical-pneumatic",
    code: "MP",
    name: "Mechanical & Pneumatic",
    short: "Bearings, pumps, filters & pneumatics",
    blurb:
      "The moving parts of a plant: bearings, belts, couplings, pumps and seals, plus compressed-air hardware for automation lines. Matched to your part numbers, or cross-referenced when the original is unavailable.",
    sectors: ["Textile mills", "Packaging lines", "FMCG", "Workshops"],
    accent: "#5b6b73",
    items: [
      { sku: "MP-1001", name: "Ball & Roller Bearings", spec: "Deep groove, taper, spherical · all series", unit: "pcs", tags: ["bearings"] },
      { sku: "MP-1002", name: "Plummer Blocks & Housings", spec: "UCP / UCF / SN series", unit: "pcs", tags: ["bearings"] },
      { sku: "MP-1003", name: "V-Belts & Timing Belts", spec: "A/B/C/SPZ/SPA · HTD profiles", unit: "pcs", tags: ["power transmission"] },
      { sku: "MP-1004", name: "Couplings", spec: "Jaw, tyre, gear & chain types", unit: "pcs", tags: ["power transmission"] },
      { sku: "MP-1005", name: "Industrial Pumps & Spares", spec: "Centrifugal & submersible · impellers, seals", unit: "pcs", tags: ["pumps"] },
      { sku: "MP-1006", name: "Mechanical Seals", spec: "Single & double · pump & agitator", unit: "pcs", tags: ["sealing"] },
      { sku: "MP-1007", name: "Pneumatic Cylinders", spec: "ISO 15552 · Ø32–Ø200 · any stroke", unit: "pcs", tags: ["pneumatic"] },
      { sku: "MP-1008", name: "Compact & Guided Cylinders", spec: "Short-stroke · magnetic piston", unit: "pcs", tags: ["pneumatic"] },
      { sku: "MP-1009", name: "Solenoid Valves", spec: "3/2 · 5/2 · 5/3 · 24VDC / 220VAC", unit: "pcs", tags: ["pneumatic", "valves"] },
      { sku: "MP-1010", name: "FRL Units", spec: "Filter-regulator-lubricator · ¼\"–1\"", unit: "pcs", tags: ["pneumatic"] },
      { sku: "MP-1011", name: "PU & Nylon Tubing", spec: "4–16 mm OD · 100 m rolls", unit: "roll", tags: ["pneumatic"] },
      { sku: "MP-1012", name: "Push-in Fittings", spec: "Straight, elbow, tee · BSPT", unit: "pcs", tags: ["pneumatic"] },
      { sku: "MP-1013", name: "Air Guns & Quick Couplers", spec: "Euro / Japan profiles", unit: "pcs", tags: ["pneumatic"] },
      { sku: "MP-1014", name: "Oil, Air & Hydraulic Filters", spec: "Spin-on, cartridge & element · compressors, gensets, hydraulics", unit: "pcs", tags: ["filters"] },
      { sku: "MP-1015", name: "Machine Spares to Part Number", spec: "OEM & equivalent spares · cross-referenced on request", unit: "pcs", tags: ["spares"] },
    ],
  },
];

export const allItems: CatalogueItem[] = categories.flatMap((c) =>
  c.items.map((item) => ({ ...item, category: c.slug, categoryCode: c.code, categoryName: c.name })),
);

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

const numberWords = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen"];

/** Division count as a word ("Eleven"), so headings stay correct as the catalogue grows. */
export function divisionWord() {
  return numberWords[categories.length] ?? String(categories.length);
}
