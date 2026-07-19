export type ProductSpec = { label: string; value: string }
export type ProductFaq = { question: string; answer: string }
export type ChemicalComposition = { element: string; min?: string; max?: string }
export type MechanicalProperty = { property: string; value: string }

export type ProductTypeEntry = {
  name: string
  grade: string
  sizes: string | string[]
  desc: string
  standard?: string
  form?: string
  image?: string
  typeSlug?: string
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// Representative chemical composition & mechanical property sets per
// material family, used as sensible defaults so every product page shows
// real data instead of a "contact us" placeholder. These reflect typical
// published ranges for the most common grade in that family (e.g. 304/316
// for stainless, A106 Gr B for carbon steel) — exact figures vary by grade.
const compositionByFamily: Record<string, ChemicalComposition[]> = {
  'Stainless Steel Products': [
    { element: 'Carbon (C)', max: '0.08' },
    { element: 'Chromium (Cr)', min: '16.0', max: '18.5' },
    { element: 'Nickel (Ni)', min: '10.0', max: '14.0' },
    { element: 'Molybdenum (Mo)', min: '2.0', max: '3.0' },
    { element: 'Manganese (Mn)', max: '2.0' },
    { element: 'Silicon (Si)', max: '0.75' },
    { element: 'Phosphorus (P)', max: '0.045' },
    { element: 'Sulphur (S)', max: '0.03' },
    { element: 'Iron (Fe)', min: 'Balance' },
  ],
  'Carbon Steel Products': [
    { element: 'Carbon (C)', max: '0.30' },
    { element: 'Manganese (Mn)', min: '0.29', max: '1.06' },
    { element: 'Phosphorus (P)', max: '0.035' },
    { element: 'Sulphur (S)', max: '0.035' },
    { element: 'Silicon (Si)', min: '0.10' },
    { element: 'Iron (Fe)', min: 'Balance' },
  ],
  'Alloy Steel Products': [
    { element: 'Carbon (C)', min: '0.28', max: '0.33' },
    { element: 'Manganese (Mn)', min: '0.40', max: '0.60' },
    { element: 'Chromium (Cr)', min: '0.80', max: '1.10' },
    { element: 'Molybdenum (Mo)', min: '0.15', max: '0.25' },
    { element: 'Phosphorus (P)', max: '0.035' },
    { element: 'Sulphur (S)', max: '0.04' },
    { element: 'Iron (Fe)', min: 'Balance' },
  ],
  'Duplex Steel Products': [
    { element: 'Carbon (C)', max: '0.03' },
    { element: 'Chromium (Cr)', min: '21.0', max: '23.0' },
    { element: 'Nickel (Ni)', min: '4.5', max: '6.5' },
    { element: 'Molybdenum (Mo)', min: '2.5', max: '3.5' },
    { element: 'Nitrogen (N)', min: '0.08', max: '0.20' },
    { element: 'Manganese (Mn)', max: '2.0' },
    { element: 'Iron (Fe)', min: 'Balance' },
  ],
  'Super Duplex Steel Products': [
    { element: 'Carbon (C)', max: '0.03' },
    { element: 'Chromium (Cr)', min: '24.0', max: '26.0' },
    { element: 'Nickel (Ni)', min: '6.0', max: '8.0' },
    { element: 'Molybdenum (Mo)', min: '3.0', max: '5.0' },
    { element: 'Nitrogen (N)', min: '0.24', max: '0.32' },
    { element: 'Copper (Cu)', max: '0.5' },
    { element: 'Iron (Fe)', min: 'Balance' },
  ],
  'Nickel Alloy Products': [
    { element: 'Nickel (Ni)', min: '58.0' },
    { element: 'Chromium (Cr)', min: '20.0', max: '23.0' },
    { element: 'Molybdenum (Mo)', min: '8.0', max: '10.0' },
    { element: 'Iron (Fe)', max: '5.0' },
    { element: 'Niobium (Nb)', min: '3.15', max: '4.15' },
    { element: 'Carbon (C)', max: '0.1' },
  ],
  'Monel Products': [
    { element: 'Nickel (Ni)', min: '63.0' },
    { element: 'Copper (Cu)', min: '28.0', max: '34.0' },
    { element: 'Iron (Fe)', max: '2.5' },
    { element: 'Manganese (Mn)', max: '2.0' },
    { element: 'Carbon (C)', max: '0.3' },
    { element: 'Silicon (Si)', max: '0.5' },
  ],
  'Copper Nickel Products': [
    { element: 'Copper (Cu)', min: 'Balance' },
    { element: 'Nickel (Ni)', min: '9.0', max: '11.0' },
    { element: 'Iron (Fe)', min: '1.0', max: '1.8' },
    { element: 'Manganese (Mn)', min: '0.5', max: '1.0' },
    { element: 'Carbon (C)', max: '0.05' },
  ],
  'Other Products': [
    { element: 'Iron (Fe)', min: 'Balance' },
    { element: 'Carbon (C)', max: '0.25' },
    { element: 'Manganese (Mn)', max: '1.5' },
    { element: 'Chromium (Cr)', max: '18.0' },
  ],
}

const mechanicalByFamily: Record<string, MechanicalProperty[]> = {
  'Stainless Steel Products': [
    { property: 'Tensile Strength', value: '515 MPa min' },
    { property: 'Yield Strength (0.2% offset)', value: '205 MPa min' },
    { property: 'Elongation', value: '35% min' },
    { property: 'Hardness', value: '95 HRB max' },
  ],
  'Carbon Steel Products': [
    { property: 'Tensile Strength', value: '415-585 MPa' },
    { property: 'Yield Strength', value: '240 MPa min' },
    { property: 'Elongation', value: '30% min' },
    { property: 'Hardness', value: '143-187 HB' },
  ],
  'Alloy Steel Products': [
    { property: 'Tensile Strength', value: '655 MPa min' },
    { property: 'Yield Strength', value: '415 MPa min' },
    { property: 'Elongation', value: '20% min' },
    { property: 'Hardness', value: '197-235 HB' },
  ],
  'Duplex Steel Products': [
    { property: 'Tensile Strength', value: '620 MPa min' },
    { property: 'Yield Strength (0.2% offset)', value: '450 MPa min' },
    { property: 'Elongation', value: '25% min' },
    { property: 'Hardness', value: '290 HB max' },
  ],
  'Super Duplex Steel Products': [
    { property: 'Tensile Strength', value: '795 MPa min' },
    { property: 'Yield Strength (0.2% offset)', value: '550 MPa min' },
    { property: 'Elongation', value: '15% min' },
    { property: 'Hardness', value: '310 HB max' },
  ],
  'Nickel Alloy Products': [
    { property: 'Tensile Strength', value: '827 MPa min' },
    { property: 'Yield Strength (0.2% offset)', value: '414 MPa min' },
    { property: 'Elongation', value: '30% min' },
    { property: 'Hardness', value: '220 HB max' },
  ],
  'Monel Products': [
    { property: 'Tensile Strength', value: '480-690 MPa' },
    { property: 'Yield Strength (0.2% offset)', value: '170-380 MPa' },
    { property: 'Elongation', value: '35% min' },
    { property: 'Hardness', value: '110-230 HB' },
  ],
  'Copper Nickel Products': [
    { property: 'Tensile Strength', value: '275-345 MPa' },
    { property: 'Yield Strength (0.5% ext.)', value: '105 MPa min' },
    { property: 'Elongation', value: '30% min' },
    { property: 'Hardness', value: '65-100 HB' },
  ],
  'Other Products': [
    { property: 'Tensile Strength', value: '400 MPa min' },
    { property: 'Yield Strength', value: '235 MPa min' },
    { property: 'Elongation', value: '22% min' },
  ],
}

export type Product = {
  slug: string
  name: string
  category: string
  materialCategory: string
  tagline: string
  image: string
  gallery: string[]
  description: string
  overview: string
  features: string[]
  advantages: string[]
  applications: string[]
  industries: string[]
  materialGrades: string[]
  availableSizes: string[]
  standards: string[]
  productTypes: ProductTypeEntry[]
  specifications: ProductSpec[]
  technicalDetails: ProductSpec[]
  chemicalComposition: ChemicalComposition[]
  mechanicalProperties: MechanicalProperty[]
  equivalentGrades: { standard: string; grade: string }[]
  inspectionAndTesting: string[]
  packagingDetails: string[]
  marking: string[]
  supplyCapability: string
  downloads: { label: string; size: string }[]
  faqs: ProductFaq[]
  seoTitle: string
  seoDescription: string
  seoKeywords: string
}

const categories = [
  { id: 'pipes', name: 'Pipes & Tubes' },
  { id: 'buttweld', name: 'Butt Welded Fittings' },
  { id: 'flanges', name: 'Flanges' },
  { id: 'forged', name: 'Forged Fittings' },
  { id: 'fasteners', name: 'Fasteners' },
  { id: 'plates', name: 'Plates & Sheets' },
  { id: 'roundbar', name: 'Round Bar & Wire' },
  { id: 'perforated', name: 'Perforated Sheets' },
  { id: 'epfittings', name: 'Electropolished Fittings' },
  { id: 'eppipe', name: 'Electropolished Pipe' },
  { id: 'wiremesh', name: 'Wire Mesh' },
  { id: 'instrument', name: 'Instrument Fittings' },
  { id: 'valves', name: 'Valves' },
]

function steelGradeToProductType(grade: any, name: string, sizes: string[]): ProductTypeEntry {
  return {
    name: grade.label,
    grade: grade.grade,
    sizes: sizes,
    desc: grade.blurb,
  }
}

const baseSizes = [
  '1/8" to 24" (Seamless)',
  '1/2" to 60" (Welded)',
  'Custom sizes available',
]

const standardProduct = ({
  slug,
  name,
  category,
  materialCategory,
  image,
  tagline,
  description,
  productTypes,
}: {
  slug: string
  name: string
  category: string
  materialCategory: string
  image: string
  tagline: string
  description: string
  productTypes: ProductTypeEntry[]
}): Product => {
  const seenSlugs = new Set<string>()
  const typesWithSlugs = productTypes.map((t) => {
    let base = t.typeSlug || slugify(t.name)
    let unique = base
    let i = 2
    while (seenSlugs.has(unique)) {
      unique = `${base}-${i}`
      i += 1
    }
    seenSlugs.add(unique)
    return { ...t, typeSlug: unique }
  })

  return {
  slug,
  name,
  category,
  materialCategory,
  tagline,
  image,
  gallery: [image],
  description,
  overview: `${description} Manufactured with precision and high-grade materials.`,
  features: ['High quality', 'Corrosion resistant', 'Precision engineering', 'Durable construction'],
  advantages: ['Long service life', 'Low maintenance', 'High performance', 'Cost-effective'],
  applications: ['Industrial use', 'Oil and gas', 'Chemical processing', 'Power generation'],
  industries: ['Oil & Gas', 'Petrochemicals', 'Power Generation', 'Construction'],
  materialGrades: typesWithSlugs.map(t => t.grade),
  availableSizes: baseSizes,
  standards: ['ASTM', 'ASME', 'DIN', 'JIS'],
  productTypes: typesWithSlugs,
  specifications: [
    { label: 'Material', value: materialCategory },
    { label: 'Condition', value: 'New' },
  ],
  technicalDetails: [],
  chemicalComposition: compositionByFamily[materialCategory] || [],
  mechanicalProperties: mechanicalByFamily[materialCategory] || [],
  equivalentGrades: [],
  inspectionAndTesting: ['Visual inspection', 'Quality check'],
  packagingDetails: ['Standard packaging', 'Export worthy'],
  marking: ['Grade marking', 'Size marking'],
  supplyCapability: 'Large quantity available',
  downloads: [
    { label: 'Product Catalogue', size: 'PDF - 3 MB' }
  ],
  faqs: [
    { question: 'What materials are available?', answer: 'We offer various grades including stainless steel, carbon steel, and alloy steel.' },
    { question: 'Can you provide custom sizes?', answer: 'Yes, we can manufacture custom sizes as per your specifications.' }
  ],
  seoTitle: `${name} - Kartik Metal Alloys`,
  seoDescription: `Premium quality ${name} for industrial applications.`,
  seoKeywords: `${name}, ${category}, industrial products`
  }
}

const STEEL_GRADES = {
  ss304: { label: 'SS 304', grade: 'Stainless Steel 304 (UNS S30400)', spec: 'ASTM/ASME A312/A358/A213/A249/A269', blurb: 'The standard general-purpose austenitic grade with good corrosion resistance to atmospheric and mild chemical exposure.' },
  ss304l: { label: 'SS 304L', grade: 'Stainless Steel 304L (UNS S31603)', spec: 'ASTM/ASME A312/A358/A213/A249/A269', blurb: 'The low-carbon version of 316, resisting weld-related carbide precipitation.' },
  ss316: { label: 'SS 316', grade: 'Stainless Steel 316 (UNS S31600)', spec: 'ASTM/ASME A312/A358/A213/A249/A269', blurb: 'The standard molybdenum-bearing grade, giving markedly better resistance to pitting and crevice corrosion.' },
  ss316l: { label: 'SS 316L', grade: 'Stainless Steel 316L (UNS S31603)', spec: 'ASTM/ASME A312/A358/A213/A249/A269', blurb: 'The low-carbon version of 316, resisting weld-related carbide precipitation.' },
  csA106B: { label: 'ASTM A106 Gr.B', grade: 'ASTM A106 Grade B', spec: 'ASTM/ASME A106', blurb: 'The standard seamless carbon steel grade for high-temperature process and power piping.' },
  duplex2205: { label: 'Duplex 2205', grade: 'Duplex 2205 (UNS S31803/S32205)', spec: 'ASTM/ASME A790/A789', blurb: 'The workhorse duplex grade, giving roughly double the yield strength of standard austenitic stainless.' },
  superDuplex2507: { label: 'Super Duplex 2507', grade: 'Super Duplex 2507 (UNS S32750/S32760)', spec: 'ASTM/ASME A790/A789', blurb: 'A higher-alloy super duplex grade for the most demanding offshore and high-chloride service.' },
}

const productTypes_ss = [
  steelGradeToProductType(STEEL_GRADES.ss304, 'SS 304', ['1/8" to 24"']),
  steelGradeToProductType(STEEL_GRADES.ss304l, 'SS 304L', ['1/8" to 24"']),
  steelGradeToProductType(STEEL_GRADES.ss316, 'SS 316', ['1/8" to 24"']),
  steelGradeToProductType(STEEL_GRADES.ss316l, 'SS 316L', ['1/8" to 24"']),
]

const productTypes_cs = [
  steelGradeToProductType(STEEL_GRADES.csA106B, 'A106 Gr B', ['1/8" to 60"']),
]

const productTypes_duplex = [
  steelGradeToProductType(STEEL_GRADES.duplex2205, 'Duplex 2205', ['1/2" to 24"']),
  steelGradeToProductType(STEEL_GRADES.superDuplex2507, 'Super Duplex 2507', ['1/2" to 24"']),
]

export const products: Product[] = [
  // Pipes & Tubes
  standardProduct({
    slug: 'stainless-steel-pipes',
    name: 'Stainless Steel Pipes',
    category: 'Pipes & Tubes',
    materialCategory: 'Stainless Steel Products',
    image: '/stainless-steel-pipes-tubes.webp',
    tagline: 'Seamless & welded pipes engineered for pressure-critical transport lines',
    description: 'Premium quality stainless steel pipes manufactured to international standards.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'carbon-steel-pipes',
    name: 'Carbon Steel Pipes',
    category: 'Pipes & Tubes',
    materialCategory: 'Carbon Steel Products',
    image: '/carbon-steel-pipes-tubes.webp',
    tagline: 'High-strength carbon steel pipes for structural and industrial applications',
    description: 'Durable carbon steel pipes suitable for high-pressure and high-temperature applications.',
    productTypes: productTypes_cs
  }),
  standardProduct({
    slug: 'alloy-steel-pipes',
    name: 'Alloy Steel Pipes',
    category: 'Pipes & Tubes',
    materialCategory: 'Alloy Steel Products',
    image: '/pipes-tubes.jpg',
    tagline: 'Alloy steel pipes for high-temperature and high-pressure applications',
    description: 'High-performance alloy steel pipes with excellent mechanical properties.',
    productTypes: productTypes_cs
  }),
  standardProduct({
    slug: 'duplex-steel-pipes',
    name: 'Duplex Steel Pipes',
    category: 'Pipes & Tubes',
    materialCategory: 'Duplex Steel Products',
    image: '/duplex-super-duplex-pipes-tubes.webp',
    tagline: 'Superior duplex steel pipes with high corrosion resistance',
    description: 'Premium duplex stainless steel pipes for critical applications.',
    productTypes: productTypes_duplex
  }),
  standardProduct({
    slug: 'super-duplex-steel-pipes',
    name: 'Super Duplex Steel Pipes',
    category: 'Pipes & Tubes',
    materialCategory: 'Super Duplex Steel Products',
    image: '/duplex-super-duplex-pipes-tubes.webp',
    tagline: 'Ultra-corrosion-resistant super duplex steel pipes',
    description: 'High-grade super duplex stainless steel pipes for aggressive environments.',
    productTypes: productTypes_duplex
  }),
  standardProduct({
    slug: 'electropolished-pipe',
    name: 'Electropolished Pipe',
    category: 'Electropolished Pipe',
    materialCategory: 'Stainless Steel Products',
    image: '/electropolished-pipe.webp',
    tagline: 'High-purity polished tubing for sanitary and semiconductor-grade systems',
    description: 'Ultra-smooth EP pipes for pharmaceutical and semiconductor industries.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'asme-bpe-tubing',
    name: 'ASME BPE Tubing',
    category: 'Pipes & Tubes',
    materialCategory: 'Stainless Steel Products',
    image: '/asme-bpe-tubing.webp',
    tagline: 'Bioprocessing equipment ASME BPE tubing',
    description: 'Sanitary tubing meeting ASME BPE standards for biotech and pharma.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'nickel-alloy-pipes-tubes',
    name: 'Nickel Alloy Pipes & Tubes',
    category: 'Pipes & Tubes',
    materialCategory: 'Nickel Alloy Products',
    image: '/nickel-alloy-round-bar.webp',
    tagline: 'High-nickel alloy pipes and tubes for extreme corrosion and heat resistance',
    description: 'Nickel and nickel-alloy pipes and tubes engineered for the most aggressive chemical, marine and high-temperature service conditions.',
    productTypes: [
      { name: 'Nickel Alloy 200 Pipes & Tubes', grade: 'Nickel 200 (UNS N02200)', sizes: baseSizes, standard: 'ASTM B161 / B163', desc: 'Commercially pure wrought nickel with excellent resistance to caustic alkalis and low-temperature corrosion.' },
      { name: 'Nickel Alloy 201 Pipes & Tubes', grade: 'Nickel 201 (UNS N02201)', sizes: baseSizes, standard: 'ASTM B161 / B163', desc: 'Low-carbon version of Nickel 200, resisting graphitization in high-temperature caustic service above 315°C.' },
      { name: 'Monel 400 Pipes & Tubes', grade: 'Monel 400 (UNS N04400)', sizes: baseSizes, standard: 'ASTM B165 / B167', desc: 'Nickel-copper alloy with outstanding resistance to seawater, hydrofluoric acid and reducing environments.' },
      { name: 'Monel K500 Pipes & Tubes', grade: 'Monel K-500 (UNS N05500)', sizes: baseSizes, standard: 'ASTM B865', desc: 'Age-hardenable nickel-copper alloy combining Monel 400 corrosion resistance with roughly triple the strength.' },
      { name: 'Inconel 600 Pipes & Tubes', grade: 'Inconel 600 (UNS N06600)', sizes: baseSizes, standard: 'ASTM B167 / B517', desc: 'Nickel-chromium alloy with high strength and oxidation resistance up to 1093°C.' },
      { name: 'Inconel 601 Pipes & Tubes', grade: 'Inconel 601 (UNS N06601)', sizes: baseSizes, standard: 'ASTM B167 / B517', desc: 'Aluminum-bearing nickel-chromium alloy giving outstanding resistance to high-temperature oxidation and thermal cycling.' },
      { name: 'Inconel 625 Pipes & Tubes', grade: 'Inconel 625 (UNS N06625)', sizes: baseSizes, standard: 'ASTM B444 / B704', desc: 'Nickel-chromium-molybdenum alloy with exceptional strength and fatigue resistance from cryogenic to 980°C.' },
      { name: 'Inconel 800 Pipes & Tubes', grade: 'Incoloy 800 (UNS N08800)', sizes: baseSizes, standard: 'ASTM B407 / B514', desc: 'Iron-nickel-chromium alloy resisting oxidation, carburization and sulfidation at elevated temperature.' },
      { name: 'Inconel 825 Pipes & Tubes', grade: 'Incoloy 825 (UNS N08825)', sizes: baseSizes, standard: 'ASTM B423 / B704', desc: 'Nickel-iron-chromium alloy with molybdenum and copper for resistance to both reducing and oxidizing acids.' },
      { name: 'Alloy 20 Pipes & Tubes', grade: 'Alloy 20 (UNS N08020)', sizes: baseSizes, standard: 'ASTM B729 / B468', desc: 'Nickel-iron-chromium alloy developed specifically for resistance to hot sulfuric acid.' },
      { name: 'Hastelloy C276 Pipes & Tubes', grade: 'Hastelloy C-276 (UNS N10276)', sizes: baseSizes, standard: 'ASTM B622 / B619', desc: 'Nickel-molybdenum-chromium alloy offering resistance to pitting, crevice and stress-corrosion cracking in highly oxidizing and reducing media.' },
    ]
  }),

  // Butt Welded Fittings
  standardProduct({
    slug: 'stainless-butt-welded-fittings',
    name: 'Stainless Butt Welded Fittings',
    category: 'Butt Welded Fittings',
    materialCategory: 'Stainless Steel Products',
    image: '/stainless-butt-weld.webp',
    tagline: 'Elbows, tees, reducers & caps engineered for high-pressure piping circuits',
    description: 'Premium buttweld fittings manufactured to international standards.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'carbon-butt-welded-fittings',
    name: 'Carbon Butt Welded Fittings',
    category: 'Butt Welded Fittings',
    materialCategory: 'Carbon Steel Products',
    image: '/buttweld-main.webp',
    tagline: 'Carbon steel buttweld fittings for industrial piping',
    description: 'Durable carbon steel buttweld fittings.',
    productTypes: productTypes_cs
  }),
  standardProduct({
    slug: 'duplex-butt-welded-fittings',
    name: 'Duplex Butt Welded Fittings',
    category: 'Butt Welded Fittings',
    materialCategory: 'Duplex Steel Products',
    image: '/duplex-butt-weld.webp',
    tagline: 'Duplex buttweld fittings for corrosion-resistant piping',
    description: 'High-performance duplex buttweld fittings.',
    productTypes: productTypes_duplex
  }),
  standardProduct({
    slug: 'alloy-butt-welded-fittings',
    name: 'Alloy Butt Welded Fittings',
    category: 'Butt Welded Fittings',
    materialCategory: 'Alloy Steel Products',
    image: '/alloy-butt-weld.webp',
    tagline: 'Alloy steel buttweld fittings for high-temperature service',
    description: 'Heat-resistant alloy buttweld fittings.',
    productTypes: productTypes_cs
  }),

  // Flanges
  standardProduct({
    slug: 'stainless-steel-flanges',
    name: 'Stainless Steel Flanges',
    category: 'Flanges',
    materialCategory: 'Stainless Steel Products',
    image: '/ss-flanges-1.webp',
    tagline: 'Precision-forged flanges in every face and pressure class for leak-tight joints',
    description: 'Precision-machined stainless steel flanges for piping connections across every ASTM F-grade.',
    productTypes: [
      { name: 'SS F304 Flanges', grade: 'ASTM A182 F304 (UNS S30400)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Standard general-purpose austenitic stainless flange grade for moderate corrosive and atmospheric service.' },
      { name: 'SS F304L Flanges', grade: 'ASTM A182 F304L (UNS S30403)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Low-carbon version of F304, resisting carbide precipitation and intergranular corrosion after welding.' },
      { name: 'SS F304H Flanges', grade: 'ASTM A182 F304H (UNS S30409)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Higher-carbon F304 variant giving improved creep and stress-rupture strength at elevated temperature.' },
      { name: 'SS F310 Flanges', grade: 'ASTM A182 F310 (UNS S31000)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'High-chromium-nickel grade with excellent oxidation resistance for high-temperature furnace and heat-treatment piping.' },
      { name: 'SS F316 Flanges', grade: 'ASTM A182 F316 (UNS S31600)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Molybdenum-bearing grade with markedly better resistance to pitting and crevice corrosion in chloride environments.' },
      { name: 'SS F316L Flanges', grade: 'ASTM A182 F316L (UNS S31603)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Low-carbon version of F316, the standard choice for welded chemical and pharmaceutical piping.' },
      { name: 'SS F317 Flanges', grade: 'ASTM A182 F317 (UNS S31700)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Higher-molybdenum grade offering superior pitting resistance versus F316 in sulfite and sulfuric process streams.' },
      { name: 'SS F317L Flanges', grade: 'ASTM A182 F317L (UNS S31703)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Low-carbon F317 variant for welded assemblies requiring maximum resistance to sensitization.' },
      { name: 'SS F321 Flanges', grade: 'ASTM A182 F321 (UNS S32100)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Titanium-stabilized grade resisting intergranular corrosion in the 425-870°C weld heat-affected zone.' },
      { name: 'SS F347 Flanges', grade: 'ASTM A182 F347 (UNS S34700)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Niobium-stabilized grade for high-temperature service where titanium pickup during welding must be avoided.' },
      { name: 'SS F44 Flanges', grade: 'ASTM A182 F44 (UNS S31254)', sizes: baseSizes, standard: 'ASTM A182 / ASME B16.5', desc: 'Super-austenitic 6-Mo grade for the most aggressive chloride-bearing and seawater process environments.' },
    ]
  }),

  // Forged Fittings
  standardProduct({
    slug: 'stainless-forged-fittings',
    name: 'Stainless Forged Fittings',
    category: 'Forged Fittings',
    materialCategory: 'Stainless Steel Products',
    image: '/stainless-forged-fittings.webp',
    tagline: 'Socket-weld & threaded forged fittings built for high-pressure instrumentation lines',
    description: 'Premium forged fittings for critical piping systems.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'alloy-forged-fittings',
    name: 'Alloy Forged Fittings',
    category: 'Forged Fittings',
    materialCategory: 'Alloy Steel Products',
    image: '/alloy-forged-fittings.webp',
    tagline: 'Alloy steel forged fittings for high-pressure applications',
    description: 'Heat-resistant forged fittings.',
    productTypes: productTypes_cs
  }),

  // Fasteners
  standardProduct({
    slug: 'stainless-fasteners',
    name: 'Stainless Fasteners',
    category: 'Fasteners',
    materialCategory: 'Stainless Steel Products',
    image: '/stainless-fasteners.webp',
    tagline: 'Stud bolts, hex bolts & nuts manufactured to exacting torque and corrosion specs',
    description: 'Comprehensive range of fasteners for all applications.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'duplex-fasteners',
    name: 'Duplex Fasteners',
    category: 'Fasteners',
    materialCategory: 'Duplex Steel Products',
    image: '/duplex-fasteners.webp',
    tagline: 'High-strength duplex fasteners for corrosion-resistant applications',
    description: 'Premium duplex fasteners for demanding environments.',
    productTypes: productTypes_duplex
  }),
  standardProduct({
    slug: 'alloy-fasteners',
    name: 'Alloy Fasteners',
    category: 'Fasteners',
    materialCategory: 'Alloy Steel Products',
    image: '/alloy-fasteners.webp',
    tagline: 'Alloy steel fasteners for high-temperature service',
    description: 'Heat-resistant alloy fasteners.',
    productTypes: productTypes_cs
  }),
  standardProduct({
    slug: 'nickel-fasteners',
    name: 'Nickel Fasteners',
    category: 'Fasteners',
    materialCategory: 'Nickel Alloy Products',
    image: '/nickel-fasteners.webp',
    tagline: 'Nickel alloy fasteners for highly corrosive environments',
    description: 'Premium nickel fasteners.',
    productTypes: productTypes_ss
  }),

  // Plates & Sheets
  standardProduct({
    slug: 'stainless-steel-plates',
    name: 'Stainless Steel Plates',
    category: 'Plates & Sheets',
    materialCategory: 'Stainless Steel Products',
    image: '/plates-sheets.jpg',
    tagline: 'Hot & cold rolled sheets, plates and coils stocked across a wide thickness range',
    description: 'Premium stainless steel plates for industrial and structural use.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'carbon-steel-plates',
    name: 'Carbon Steel Plates',
    category: 'Plates & Sheets',
    materialCategory: 'Carbon Steel Products',
    image: '/carbon-steel-plates-sheets.webp',
    tagline: 'Durable carbon steel plates for structural applications',
    description: 'High-strength carbon steel plates for heavy-duty use.',
    productTypes: productTypes_cs
  }),
  standardProduct({
    slug: 'alloy-steel-plates',
    name: 'Alloy Steel Plates',
    category: 'Plates & Sheets',
    materialCategory: 'Alloy Steel Products',
    image: '/alloy-steel-plates.webp',
    tagline: 'Alloy steel plates for high-temperature service',
    description: 'Heat-resistant alloy steel plates for industrial furnaces.',
    productTypes: productTypes_cs
  }),
  standardProduct({
    slug: 'nickel-alloy-plates',
    name: 'Nickel Alloy Plates',
    category: 'Plates & Sheets',
    materialCategory: 'Nickel Alloy Products',
    image: '/nickel-alloy-plates-sheets.webp',
    tagline: 'Nickel alloy plates for highly corrosive applications',
    description: 'Premium nickel alloy plates.',
    productTypes: productTypes_ss
  }),

  // Round Bar & Wire
  standardProduct({
    slug: 'stainless-round-bars',
    name: 'Stainless Round Bars',
    category: 'Round Bar & Wire',
    materialCategory: 'Stainless Steel Products',
    image: '/round-bar-wire.jpg',
    tagline: 'Bright bars and wires precision-finished for machining and fabrication',
    description: 'Premium round bars for machining and fabrication.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'carbon-round-bars',
    name: 'Carbon Round Bars',
    category: 'Round Bar & Wire',
    materialCategory: 'Carbon Steel Products',
    image: '/carbon-steel-bar-wire.webp',
    tagline: 'Carbon steel bars for structural and fabrication use',
    description: 'Durable carbon steel bars.',
    productTypes: productTypes_cs
  }),
  standardProduct({
    slug: 'alloy-round-bars',
    name: 'Alloy Round Bars',
    category: 'Round Bar & Wire',
    materialCategory: 'Alloy Steel Products',
    image: '/alloy-steel-bar.webp',
    tagline: 'Alloy steel bars for high-temperature applications',
    description: 'Heat-resistant alloy steel bars.',
    productTypes: productTypes_cs
  }),
  standardProduct({
    slug: 'nickel-round-bars',
    name: 'Nickel Round Bars',
    category: 'Round Bar & Wire',
    materialCategory: 'Nickel Alloy Products',
    image: '/nickel-alloy-round-bar.webp',
    tagline: 'Nickel alloy bars for corrosion resistance',
    description: 'Premium nickel round bars.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'copper-nickel-round-bars',
    name: 'Copper Nickel Round Bars',
    category: 'Round Bar & Wire',
    materialCategory: 'Copper Nickel Products',
    image: '/copper-nickel-round-bar.webp',
    tagline: 'Copper nickel bars for marine applications',
    description: 'Corrosion-resistant copper nickel bars.',
    productTypes: productTypes_ss
  }),

  // Perforated Sheets
  standardProduct({
    slug: 'stainless-perforated-sheets',
    name: 'Stainless Perforated Sheets',
    category: 'Perforated Sheets',
    materialCategory: 'Stainless Steel Products',
    image: '/perforated-sheets.jpg',
    tagline: 'Custom-perforated sheets for filtration, architecture and screening applications',
    description: 'Quality perforated sheets for industrial use.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'mild-perforated-sheets',
    name: 'Mild Perforated Sheets',
    category: 'Perforated Sheets',
    materialCategory: 'Carbon Steel Products',
    image: '/mild-steel-perforated.webp',
    tagline: 'Mild steel perforated sheets for general applications',
    description: 'Cost-effective perforated sheets.',
    productTypes: productTypes_cs
  }),
  standardProduct({
    slug: 'aluminium-perforated-sheets',
    name: 'Aluminium Perforated Sheets',
    category: 'Perforated Sheets',
    materialCategory: 'Other Products',
    image: '/aluminium-perforated.webp',
    tagline: 'Lightweight aluminium perforated sheets',
    description: 'Durable aluminium perforated sheets.',
    productTypes: productTypes_ss
  }),

  // Electropolished Fittings
  standardProduct({
    slug: 'electropolished-fittings',
    name: 'Electropolished Fittings',
    category: 'Electropolished Fittings',
    materialCategory: 'Stainless Steel Products',
    image: '/pharma-fittings-main.webp',
    tagline: 'Mirror-finish fittings engineered for pharma, dairy and high-purity process lines',
    description: 'GMP-compliant fittings for biotech and pharmaceutical industries.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'dairy-fittings',
    name: 'Dairy Fittings',
    category: 'Electropolished Fittings',
    materialCategory: 'Stainless Steel Products',
    image: '/dairy-fittings-main.webp',
    tagline: 'Dairy-grade fittings for food and beverage processing',
    description: 'Sanitary dairy fittings.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'pharma-fittings',
    name: 'Pharma Fittings',
    category: 'Electropolished Fittings',
    materialCategory: 'Stainless Steel Products',
    image: '/pharma-fittings-main.webp',
    tagline: 'Pharmaceutical-grade fittings for sterile processes',
    description: 'GMP-compliant pharma fittings.',
    productTypes: productTypes_ss
  }),

  // Wire Mesh
  standardProduct({
    slug: 'stainless-wire-mesh',
    name: 'Stainless Wire Mesh',
    category: 'Wire Mesh',
    materialCategory: 'Stainless Steel Products',
    image: '/wire-mesh.webp',
    tagline: 'Woven and welded mesh for filtration, sieving and structural reinforcement',
    description: 'Quality wire mesh for filtration and screening.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'carbon-wire-mesh',
    name: 'Carbon Wire Mesh',
    category: 'Wire Mesh',
    materialCategory: 'Carbon Steel Products',
    image: '/carbon-steel-wire-mesh.webp',
    tagline: 'Carbon steel wire mesh for industrial screening',
    description: 'Durable carbon steel mesh.',
    productTypes: productTypes_cs
  }),
  standardProduct({
    slug: 'gi-wire-mesh',
    name: 'GI Wire Mesh',
    category: 'Wire Mesh',
    materialCategory: 'Carbon Steel Products',
    image: '/galvanized-wire-mesh.webp',
    tagline: 'Galvanized iron wire mesh for corrosion resistance',
    description: 'Zinc-coated wire mesh.',
    productTypes: productTypes_cs
  }),

  // Instrument Fittings
  standardProduct({
    slug: 'instrument-fittings',
    name: 'Instrument Fittings',
    category: 'Instrument Fittings',
    materialCategory: 'Stainless Steel Products',
    image: '/instrument-fittings.webp',
    tagline: 'Compression & tube fittings engineered for precise instrumentation control lines',
    description: 'Premium instrument fittings for industrial use.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'brass-instrument-fittings',
    name: 'Brass Instrument Fittings',
    category: 'Instrument Fittings',
    materialCategory: 'Other Products',
    image: '/brass-instrument-fittings.webp',
    tagline: 'Brass instrument fittings for general use',
    description: 'Cost-effective brass fittings.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'monel-instrument-fittings',
    name: 'Monel Instrument Fittings',
    category: 'Instrument Fittings',
    materialCategory: 'Monel Products',
    image: '/monel-instrument-fittings.webp',
    tagline: 'Monel instrument fittings for corrosion resistance',
    description: 'High-quality monel fittings.',
    productTypes: productTypes_ss
  }),

  // Valves
  standardProduct({
    slug: 'industrial-valves',
    name: 'Industrial Valves',
    category: 'Valves',
    materialCategory: 'Stainless Steel Products',
    image: '/valves-main.webp',
    tagline: 'Ball, gate, globe and check valves rated for demanding industrial duty cycles',
    description: 'High-quality valves for flow control and isolation.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'sanitary-valves',
    name: 'Sanitary Valves',
    category: 'Valves',
    materialCategory: 'Stainless Steel Products',
    image: '/sanitary-valves.webp',
    tagline: 'Hygienic valves for food, dairy and pharmaceutical industries',
    description: 'Cleanable sanitary valves for hygienic applications.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'alloy-steel-valves',
    name: 'Alloy Steel Valves',
    category: 'Valves',
    materialCategory: 'Alloy Steel Products',
    image: '/alloy-steel-valves.webp',
    tagline: 'Alloy steel valves for high-temperature applications',
    description: 'Heat-resistant alloy valves.',
    productTypes: productTypes_cs
  }),

  // Additional Products
  standardProduct({
    slug: 'stainless-angle-channel',
    name: 'Stainless Angle & Channel',
    category: 'Round Bar & Wire',
    materialCategory: 'Stainless Steel Products',
    image: '/angle-channel-main.webp',
    tagline: 'Stainless steel angles and channels for structural use',
    description: 'Durable stainless steel structural profiles.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'stainless-patti-strips',
    name: 'Stainless Patti & Strips',
    category: 'Round Bar & Wire',
    materialCategory: 'Stainless Steel Products',
    image: '/patta-patti-main.webp',
    tagline: 'Stainless steel strips and patta for fabrication',
    description: 'Precision stainless steel strips.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'stainless-circles',
    name: 'Stainless Circles',
    category: 'Round Bar & Wire',
    materialCategory: 'Stainless Steel Products',
    image: '/industrial-circles-main.webp',
    tagline: 'Stainless steel circles for manufacturing utensils and parts',
    description: 'High-quality stainless circles.',
    productTypes: productTypes_ss
  }),
  standardProduct({
    slug: 'industrial-rings',
    name: 'Industrial Rings',
    category: 'Round Bar & Wire',
    materialCategory: 'Stainless Steel Products',
    image: '/industrial-rings-main.webp',
    tagline: 'Stainless and alloy steel industrial rings',
    description: 'Precision industrial rings for various applications.',
    productTypes: productTypes_ss
  }),
]

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductType(productSlug: string, typeSlug: string): { product: Product; type: ProductTypeEntry } | undefined {
  const product = getProduct(productSlug)
  if (!product) return undefined
  const type = product.productTypes.find((t) => t.typeSlug === typeSlug)
  if (!type) return undefined
  return { product, type }
}

export function getRelatedProducts(slug: string, count = 4): Product[] {
  const currentProduct = getProduct(slug)
  return products
    .filter((p) => p.slug !== slug && p.category === currentProduct?.category)
    .slice(0, count)
}

export const categoriesList = [
  'All Products', 
  'Pipes & Tubes', 
  'Butt Welded Fittings', 
  'Flanges', 
  'Forged Fittings', 
  'Fasteners', 
  'Plates & Sheets', 
  'Round Bar & Wire', 
  'Perforated Sheets', 
  'Electropolished Fittings', 
  'Electropolished Pipe', 
  'Wire Mesh', 
  'Instrument Fittings', 
  'Valves'
]

export const materialCategories = [
  'All Materials', 
  'Stainless Steel Products', 
  'Carbon Steel Products', 
  'Alloy Steel Products', 
  'Duplex Steel Products', 
  'Super Duplex Steel Products', 
  'Nickel Alloy Products', 
  'Copper Nickel Products', 
  'Inconel Products', 
  'Incoloy Products', 
  'Monel Products', 
  'Hastelloy Products', 
  'Titanium Products'
]

export const applications = [
  'All Applications', 
  'Oil and Gas', 
  'Petrochemical', 
  'Power Generation', 
  'Chemical Processing', 
  'Pharmaceutical', 
  'Food and Beverage', 
  'Water Treatment', 
  'Construction', 
  'Marine', 
  'Mining', 
  'Aerospace'
]
