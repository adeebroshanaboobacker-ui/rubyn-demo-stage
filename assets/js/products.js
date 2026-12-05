/* ==========================================================================
   Rubyn Bioceuticals – product data
   --------------------------------------------------------------------------
   Every fact below is taken from the Rubyn product leaflets (PDF) supplied in
   the "Products" folder. Nothing has been added from outside those leaflets.
   Where the leaflet does not state something (pack size, price, storage,
   shelf life, certifications ...) the field is simply left out and the page
   does not show it.

   ADDING A PRODUCT: copy one object, give it a unique `id`, add images under
   assets/images/ and (optionally) a new entry in RUBYN_CATEGORIES. No HTML
   needs to change.

   Field reference
     id            unique slug, used in the URL  (product-details.html?id=...)
     name, category, form, accent (range colour taken from the leaflet)
     tagline       headline line used on the leaflet
     short         one/two-line card description
     highlight     key benefit shown on the card
     description   array of paragraphs
     composition   [{ name, amount, role }]            (amount/role optional)
     features      [string]     benefits [string]
     specs         [[label, value]]
     usage         { dosage, notes[] }                 (only if in the leaflet)
     sections      [{ title, items[] | rows[[a,b]] }]  free-form extra blocks
     images        { card, cardFocus, gallery[{src,alt}] }
     leaflets      [path]       full leaflet pages (shown in a viewer)
     related       [ids]
   ========================================================================== */

window.RUBYN_BRAND = {
  name: "Rubyn Bioceuticals",
  logo: "assets/images/logo.png",
  source: "Product information reproduced from Rubyn Bioceuticals product leaflets."
};

/* Products highlighted on the website home page (use product ids) */
window.RUBYN_FEATURED = ["calbyn", "nurovyn", "qkbind-gel"];

window.RUBYN_CATEGORIES = [
  { id: "bone-joint",      name: "Bone & Joint",        blurb: "Calcium, K2-7, D3 and cartilage support" },
  { id: "anti-inflammatory", name: "Anti-Inflammatory", blurb: "Herbal and enzyme-based inflammation control" },
  { id: "nerve",           name: "Nerve Care",          blurb: "Neuropathy and nerve regeneration support" },
  { id: "muscle",          name: "Muscle Care",         blurb: "Relaxation for skeletal and soft muscles" },
  { id: "wellness",        name: "Wellness & Nutrition", blurb: "Daily nutrition and Vitamin D3" },
  { id: "wound",           name: "Wound Care",          blurb: "Herbal topical wound healing" }
];

window.RUBYN_PRODUCTS = [
  /* ------------------------------------------------------------------ */
  {
    id: "calbyn",
    name: "Calbyn",
    category: "bone-joint",
    form: "Softgel capsules",
    accent: "#0b3d73",
    tagline: "The Comprehensive BONE Supportive…",
    short: "Calcium carbonate with Vitamin K2-7 and Vitamin D3 in a single softgel to fortify bones, inside and out.",
    highlight: "Calcium + Vitamin K2-7 + D3",
    description: [
      "Calbyn combines Calcium Carbonate, Cyanocobalamin, Vitamin K2-7 and Vitamin D3 in a soft gel. The Rubyn leaflet positions it to fortify the foundation and build stronger bones, inside and out.",
      "Vitamin K2-7 directs calcium into the bone matrix by activating Matrix GLA protein and Osteocalcin through a process called carboxylation. These proteins inhibit tissue calcification and deposit calcium into bone."
    ],
    composition: [
      { name: "Calcium Carbonate", amount: "750 mg" },
      { name: "Cyanocobalamin", amount: "1 mcg" },
      { name: "Vitamin K2-7", amount: "50 mcg" },
      { name: "Vitamin D3", amount: "600 IU" }
    ],
    features: [
      "Helps manage menopausal symptoms",
      "Supports bone health and helps prevent age-related bone loss in older adults",
      "Vegans with mal-absorption conditions may require supplementation",
      "Ensures adequate calcium and vitamin intake for fetal and infant bone development in pregnant and breast-feeding women"
    ],
    benefits: [
      "Strength & Stamina: improves oxygen uptake and keeps safe from lifestyle diseases",
      "Cardiovascular Health: prevents arterial calcification, reducing the risk of heart attacks and strokes",
      "Bone Health: directs calcium into the bone matrix by activating Matrix GLA protein and Osteocalcin",
      "Muscle Cramps: prevents idiopathic muscle cramps and helps prevent their recurrence"
    ],
    specs: [
      ["Dosage form", "Soft gel capsules"],
      ["Indications", "Fulfil Vitamin B12, Vitamin D3 and Vitamin K2-7 needs; support bone mineral density; prevent osteoporosis; manage osteomalacia; manage osteopenia"]
    ],
    sections: [
      {
        title: "Effects of high Vitamin K2-7 intake in food",
        note: "As stated in the Calbyn leaflet. The leaflet adds: “Phylloquinone intake was not related to any outcome.”",
        rows: [
          ["40%", "lower relative risk of cardiovascular disease"],
          ["50%", "lower relative risk of severe calcification of blood vessels"],
          ["50%", "lower relative risk of death from cardiovascular disease"],
          ["25%", "lower relative risk of all-cause mortality"]
        ]
      }
    ],
    images: {
      card: "assets/images/products/calbyn/pack.jpg", cardFocus: "50% 62%",
      gallery: [
        { src: "assets/images/products/calbyn/pack.jpg", alt: "Calbyn carton and softgel blister pack" }
      ]
    },
    leaflets: ["assets/images/leaflets/calbyn-p1.jpg"],
    related: ["cartilux", "kaizen-d3-60k-softgel", "myox-mr"]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "cartilux",
    name: "Cartilux",
    category: "bone-joint",
    form: "Tablets",
    accent: "#e5c800",
    tagline: "Unlock Joint Freedom & Empower the Active Life…",
    short: "Seven-ingredient tablet combining glucosamine, chondroitin, collagen type II, MSM, hyaluronic acid, Boswellia and harpagoside.",
    highlight: "Relief from osteoarthritis symptoms & tendinopathy",
    description: [
      "Cartilux is a tablet that brings together seven ingredients aimed at cartilage and connective tissue maintenance, pain relief and joint lubrication.",
      "The Rubyn leaflet presents it as offering relief from osteoarthritis symptoms, tendinopathy and comprehensive joint support."
    ],
    composition: [
      { name: "Boswellia Serrata", amount: "100 mg", role: "Anti-inflammatory & pain relief; OA & RA management" },
      { name: "Chondroitin Sulfate", amount: "100 mg", role: "Maintains cartilage & connective tissue; protects cartilage from damage & degradation" },
      { name: "Collagen Peptide Type II", amount: "50 mg", role: "Promotes cartilage regeneration & tendon fibres" },
      { name: "Glucosamine Sulphate", amount: "750 mg", role: "Maintains & regenerates cartilage and connective tissue; reduces joint pain & inflammation associated with osteoarthritis" },
      { name: "Harpagoside", amount: "50 mg", role: "A compound found in Devil’s Claw with anti-inflammatory & analgesic properties; manages musculoskeletal disorders" },
      { name: "Methylsulfonylmethane (MSM)", amount: "250 mg", role: "Analgesic properties, relief from joint pain; promotes connective tissue health" },
      { name: "Hyaluronic Acid", amount: "10 mg", role: "Acts as a joint lubricant, reducing friction between joints" }
    ],
    features: [
      "Relief from osteoarthritis symptoms",
      "Supports tendinopathy management",
      "Comprehensive joint support in one tablet",
      "Cartilage and connective-tissue maintenance"
    ],
    benefits: [
      "Anti-inflammatory and analgesic action (Boswellia, Harpagoside, MSM)",
      "Cartilage protection and regeneration (Chondroitin, Collagen type II, Glucosamine)",
      "Joint lubrication (Hyaluronic Acid)"
    ],
    specs: [["Dosage form", "Tablets"], ["Ingredients", "7 active ingredients"]],
    images: {
      card: "assets/images/products/cartilux/pack.jpg", cardFocus: "50% 60%",
      gallery: [{ src: "assets/images/products/cartilux/pack.jpg", alt: "Cartilux carton and blister pack" }]
    },
    leaflets: ["assets/images/leaflets/cartilux-p1.jpg"],
    related: ["calbyn", "myox-mr", "genvest-500"]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "genvest-500",
    name: "Genvest 500",
    category: "anti-inflammatory",
    form: "Tablets",
    accent: "#e98aa0",
    tagline: "Control of Inflammation at Its Source…",
    short: "Multi-pathway herbal anti-inflammatory and immunomodulatory tablet for inflammatory joint, nerve and respiratory health.",
    highlight: "Non-steroid · No gastric irritation · Safe for long-term use",
    description: [
      "Genvest 500 is an advanced polyherbal anti-inflammatory tablet, a blend of extracts of Scutellaria baicalenses and Acacia catechu.",
      "Most therapies target only one pathway. The leaflet describes Genvest 500 as inhibiting all three pathways of chronic inflammation (COX, LOX and cytokines) while offering long-term use with better tolerability."
    ],
    composition: [
      { name: "Scutellaria baicalenses extract" },
      { name: "Acacia catechu extract" }
    ],
    features: [
      "Non-steroid",
      "No gastric irritation",
      "Safe for long-term use",
      "Inhibits all 3 inflammation pathways: COX (pain & swelling), LOX (deep tissue inflammation) and cytokines (chronic damage)",
      "Dual COX-LOX modulator with cytokine control"
    ],
    benefits: [
      "Joint: in collagen-induced arthritis it reduces pro-inflammatory cytokine secretion in synovial fluid and tissues, reducing inflammation and pain; in RA it inhibits collagen degradation and proteoglycan synthesis",
      "Respiratory: in alveolar epithelial cells it suppresses LPS-induced inflammation and blocks the NF-κB, MAPK and PI3K-Akt pathways",
      "Neuro: reduces neuroinflammation, supports nerve comfort and enhances cognitive clarity",
      "Promotes anti-oxidant effects through inhibition of the Ca2+/CaMKII pathway, supporting mitochondrial protection"
    ],
    specs: [
      ["Dosage form", "Tablets"],
      ["Type", "Polyherbal anti-inflammatory & immunomodulatory"]
    ],
    usage: {
      dosage: "1 tablet twice daily after meals, or as directed by the physician.",
      notes: []
    },
    sections: [
      {
        title: "Pathways covered: NSAIDs vs Genvest",
        note: "As shown in the Genvest 500 leaflet.",
        table: {
          head: ["Pathway", "NSAIDs", "Genvest 500"],
          rows: [
            ["1  COX: pain & swelling", "Yes", "Yes"],
            ["2  LOX: deep tissue inflammation", "No", "Yes"],
            ["3  Cytokines: chronic damage", "No", "Yes"]
          ]
        }
      }
    ],
    images: {
      card: "assets/images/products/genvest/pack.jpg", cardFocus: "45% 40%",
      gallery: [{ src: "assets/images/products/genvest/pack.jpg", alt: "Genvest 500 carton and blister strip" }]
    },
    leaflets: ["assets/images/leaflets/genvest-p1.jpg", "assets/images/leaflets/genvest-p2.jpg"],
    related: ["rubyflam", "nurovyn", "cartilux"]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "kaizen-d3-60k-softgel",
    name: "Kaizen D3 60K Softgel",
    category: "wellness",
    form: "Softgel capsules",
    accent: "#e6a817",
    tagline: "Unlock Optimal Health with Every Dose…",
    short: "Once-a-week Vitamin D3 60,000 IU in a coconut-oil softgel. New name, same brand: formerly Vitavyn D3.",
    highlight: "Vitamin D3 60,000 IU · Once a week",
    description: [
      "Kaizen D3 60K Softgel is the new name for Vitavyn D3: new name, same brand. Each softgel combines Cholecalciferol (Vitamin D3) 60,000 IU with coconut oil.",
      "According to the leaflet, coconut oil breaks down quickly in the body to provide rapid energy, is almost 100% fat (mostly saturated) and also contains Vitamin E."
    ],
    composition: [
      { name: "Cholecalciferol (Vitamin D3)", amount: "60,000 IU" },
      { name: "Coconut Oil", amount: "400 mg" }
    ],
    features: [
      "Once a week",
      "Softgel capsule format",
      "Natural ingredients",
      "Coconut-oil advantage"
    ],
    benefits: [
      "Coconut oil breaks down quickly in the body to provide rapid energy",
      "Coconut oil is almost 100% fat, most of it saturated, and also contains Vitamin E",
      "Also available as Kaizen D3 60K Nano Shots (oral solution)"
    ],
    specs: [
      ["Dosage form", "Softgel capsules (10×1×4)"],
      ["Former name", "Vitavyn D3"]
    ],
    usage: {
      dosage: "Ideally, the first and loading dosage of Vitamin D can be a weekly dosage of 60,000 units for eight weeks, followed by a monthly maintenance dosage of 60,000 units.",
      notes: []
    },
    images: {
      card: "assets/images/products/kaizen/pack.jpg", cardFocus: "50% 40%",
      gallery: [
        { src: "assets/images/products/kaizen/pack.jpg", alt: "Kaizen D3 60K softgel carton and blister" }
      ]
    },
    leaflets: ["assets/images/leaflets/kaizen-p1.jpg"],
    related: ["kaizen-d3-60k-nano-shots", "calbyn", "megavyn-5g"]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "kaizen-d3-60k-nano-shots",
    name: "Kaizen D3 60K Nano Shots",
    category: "wellness",
    form: "Oral solution (nano shot)",
    accent: "#e6a817",
    tagline: "Unlock Optimal Health with Every Dose…",
    short: "Once-a-week Vitamin D3 60,000 IU oral solution nano shot in a sugar-free orange flavour. Formerly Vitavyn D3.",
    highlight: "Sugar free · Orange flavour · Once a week",
    description: [
      "Kaizen D3 60K Nano Shots is the new name for Vitavyn D3: new name, same brand. It is a Vitamin D3 oral solution of 60,000 IU, presented in bottles with an orange flavour and marked sugar free.",
      "The leaflet compares liquid with tablets: nutrients from the liquid are absorbed in the body within 5–15 minutes with no dilution required, while tablets take a minimum of 40 minutes to 4 hours to digest."
    ],
    composition: [
      { name: "Vitamin D3 (oral solution)", amount: "60,000 IU" }
    ],
    features: [
      "Once a week",
      "Oral solution nano shot",
      "Orange flavour",
      "Sugar free",
      "Natural ingredients"
    ],
    benefits: [
      "Faster absorption: nutrients absorbed in the body within 5–15 minutes",
      "No dilution required",
      "Also available as Kaizen D3 60K Softgel"
    ],
    specs: [
      ["Dosage form", "Oral solution (nano shot)"],
      ["Flavour", "Orange"],
      ["Former name", "Vitavyn D3"]
    ],
    usage: {
      dosage: "Ideally, the first and loading dosage of Vitamin D can be a weekly dosage of 60,000 units for eight weeks, followed by a monthly maintenance dosage of 60,000 units.",
      notes: []
    },
    sections: [
      {
        title: "Comparison between liquid & tablets",
        note: "As shown in the Kaizen D3 60K leaflet.",
        table: {
          head: ["", "Liquid (nano shot)", "Tablets"],
          rows: [
            ["Absorption rate", "Faster absorption rate", "Slower absorption rate"],
            ["Time to absorb", "Nutrients absorbed within 5–15 minutes", "Digestive process takes minimum 40 minutes to 4 hrs"],
            ["Preparation", "No dilution required", "Dilution & degradation required due to exposure to acids & enzymes"]
          ]
        }
      }
    ],
    images: {
      card: "assets/images/products/kaizen/bottles.jpg", cardFocus: "50% 45%",
      gallery: [
        { src: "assets/images/products/kaizen/bottles.jpg", alt: "Kaizen D3 60K oral solution bottles and carton" }
      ]
    },
    leaflets: ["assets/images/leaflets/kaizen-p1.jpg"],
    related: ["kaizen-d3-60k-softgel", "calbyn", "megavyn-5g"]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "megavyn-5g",
    name: "Megavyn 5G",
    category: "wellness",
    form: "Softgel capsules",
    accent: "#10a39a",
    tagline: "Great Energy with Megavyn Once a Day…",
    short: "A once-a-day nutrient softgel with omega-3, antioxidants and botanical extracts for stress, sleep, skin, eye and cardio-metabolic support.",
    highlight: "Omega-3, antioxidants & multivitamins, once a day",
    description: [
      "Megavyn 5G is an instant way to fulfil everyday demands of nutrients. The leaflet presents it to increase wellness when dealing with stress, poor sleep and dietary deficiencies.",
      "Its ingredients are grouped on the leaflet by area of benefit: diabetic and cardio-metabolic, skin care, stress and sleep, and eye health."
    ],
    composition: [
      { name: "Omega-3 Fatty Acid", role: "Reduces blood pressure in people with high BP; prevents plaque that hardens arteries; raises good HDL cholesterol; reduces triglycerides by 15–30%; keeps skin healthy; DHA supports sleep and the retina" },
      { name: "Wheat Germ", role: "Rich in Vitamin E; boosts immunity and keeps the heart and cardiovascular system healthy; wheat germ oil helps control cholesterol levels (per EFSA)" },
      { name: "Lycopene", role: "Prevents atherosclerosis and asthma; prevents cataract" },
      { name: "Choline", role: "Prevents neurological disorders" },
      { name: "Citrus Bioflavonoid", role: "Rich source of Vitamin C; strengthens the capillaries" },
      { name: "Piperine", role: "Antioxidant; stabilises blood sugar levels; regulates hyperglycemia" },
      { name: "Green Tea Extract", role: "Protects against cell damage; weight management; enhances metabolism and fat burning" },
      { name: "Ginseng Extract", role: "Anti-aging, anti-oxidant; increases blood flow and helps fight off stress" },
      { name: "Garlic Extract", role: "Rich source of Vitamin B6; regulates hormones and strengthens the immune system" },
      { name: "Nicotinamide (B3), D-Panthenol, Biotin", role: "Energy production; skin health; biotin also supports hair and nail health" },
      { name: "Carotenoids & Lutein", role: "Protect the macula from light-induced damage (optical filtering) and protect photoreceptors in the retina" }
    ],
    features: [
      "Once-a-day dosing format",
      "Controls risk factors for diabetic & cardio disease",
      "Skin care: prevents premature aging and safeguards against sun damage",
      "Stress & sleep: omega-3 helps prevent and treat depression & anxiety; DHA improves the length and quality of sleep",
      "Eye benefits: DHA is a major structural component of the retina and helps prevent macular degeneration"
    ],
    benefits: [
      "Helps keep blood platelets from clumping together",
      "Benefits in metabolic syndrome; reduces insulin resistance",
      "Reduces the production of substances released during the body’s inflammation response"
    ],
    specs: [["Dosage form", "Softgel capsules"], ["Format", "Multi-nutrient"]],
    images: {
      card: "assets/images/products/megavyn/pack.jpg", cardFocus: "50% 50%",
      gallery: [{ src: "assets/images/products/megavyn/pack.jpg", alt: "Megavyn 5G carton and softgel blister" }]
    },
    leaflets: ["assets/images/leaflets/megavyn-p1.jpg", "assets/images/leaflets/megavyn-p2.jpg"],
    related: ["kaizen-d3-60k-softgel", "calbyn", "nurovyn"]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "myox-mr",
    name: "Myox MR",
    category: "muscle",
    form: "Tablets",
    accent: "#b5c21f",
    tagline: "Promote RELAXATION for Skeletal & Soft Muscles…",
    short: "Vegan herbal tablet pairing Boswellia, Gloriosa superba and Chamomile for musculoskeletal mobility and stress relief.",
    highlight: "Triple-action herbal synergy · Vegan",
    description: [
      "Myox MR is a natural approach to musculoskeletal mobility and stress relief. The leaflet describes a triple-action synergy that combines targeted joint protection (Boswellia), deep muscle relief (Gloriosa superba) and holistic tension-calming (Chamomile).",
      "The leaflet carries a Vegan mark."
    ],
    composition: [
      { name: "Boswellia Serrata", amount: "500 mg", role: "Joint protector. Supports cartilage health and joint comfort; boswellic acids (such as AKBA) inhibit 5-lipoxygenase, which produces the leukotrienes responsible for joint swelling and inflammation; ensures smooth joint mobility, reduces morning stiffness and protects connective tissue integrity" },
      { name: "Gloriosa Superba Extract", amount: "100 mg", role: "The targeted reliever. Traditionally known as Langali or Flame Lily; relieves acute discomfort and muscle tension; natural muscle relaxant and analgesic; ensures relaxation of tense muscle, spasms and localised physical strain" },
      { name: "Chamomile Extract", amount: "150 mg", role: "The calming catalyst. Shown potential muscle-relaxant effects; apigenin is thought to be a key factor in long-lasting, direct muscle relaxation; mild sedative effect that can help alleviate anxiety and soothe the nerves in the face of stress" }
    ],
    features: [
      "Triple-action synergy: joint protection, deep muscle relief, tension-calming",
      "Natural approach to musculoskeletal mobility and stress relief",
      "Vegan"
    ],
    benefits: [
      "Reduces morning stiffness and supports joint mobility",
      "Eases localised muscle tightness",
      "Helps soothe stress-related tension"
    ],
    specs: [
      ["Dosage form", "Tablets"],
      ["Indicated in", "Age-related joint stiffness, musculoskeletal mobility & stress relief, post-workout muscle soreness, lower back pain, sore knees, tight hips, stiff necks and all other musculoskeletal disorders"]
    ],
    images: {
      card: "assets/images/products/myox/pack.jpg", cardFocus: "55% 45%",
      gallery: [{ src: "assets/images/products/myox/pack.jpg", alt: "Myox MR carton and blister pack" }]
    },
    leaflets: ["assets/images/leaflets/myox-p1.jpg", "assets/images/leaflets/myox-p2.jpg"],
    related: ["cartilux", "rubyflam", "genvest-500"]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "nurovyn",
    name: "Nurovyn",
    category: "nerve",
    form: "Softgel capsules",
    accent: "#2f4b4b",
    tagline: "Nourishes Nerves & Nurtures Nerve Regeneration…",
    short: "Eight-ingredient softgel with alpha lipoic acid, benfotiamine, myo-inositol and active B vitamins for neuropathy conditions.",
    highlight: "Sciatic & diabetic peripheral neuropathy support",
    description: [
      "Nurovyn is a softgel capsule built for neuropathy conditions. The leaflet describes it as an approved treatment option for sciatic neuropathy and diabetic peripheral neuropathy.",
      "Its ingredients work through neuroregeneration, neuroprotection and antioxidant activity, and several also support insulin sensitivity."
    ],
    composition: [
      { name: "Alpha Lipoic Acid", amount: "200 mg", role: "Promotes Nerve Growth Factor (NGF) and neuronal survival; suppresses inflammatory signalling; maintains mitochondrial function; scavenges free radicals and regenerates other antioxidants such as Vitamin C, E and glutathione; helps lower blood sugar levels" },
      { name: "Benfotiamine (B1)", amount: "150 mg", role: "Supports energy production and nerve function; corrects nerve damage and nerve pain such as sciatica; increases nerve conduction velocity, reduces HbA1c and pain; reduces Advanced Glycation End Products (AGE) by 40%" },
      { name: "Myo-Inositol", amount: "150 mg", role: "Reduces inflammation and oxidative stress in endothelial cells exposed to chronic hyperglycemia; improves somatic and autonomic nerve function; increases insulin sensitivity" },
      { name: "Pyridoxal-5-Phosphate (B6)", amount: "2 mg", role: "Ensures metabolism of neurotransmitters, improving signal transmission in the nervous system; important for protein, fat and carbohydrate metabolism and red blood cell formation" },
      { name: "L-Methylfolate (B9)", amount: "300 mcg", role: "For RBC production, increasing blood flow to nerve tissues, regulating mood; crucial for amino acid metabolism, DNA/RNA synthesis and growth of all cells" },
      { name: "Glutathione", amount: "5000 mcg", role: "Reduces symptoms of neuropathic pain, numbness and tingling; improves neuronal function and communication; protects nerve cells from damage" },
      { name: "Cyanocobalamin (B12)", amount: "2.5 mcg", role: "Necessary for synthesis of the fatty substance that surrounds and protects nerve cells; synthesis of serotonin and dopamine; reduces homocysteine production" },
      { name: "Chromium Picosulfate", amount: "200 mg", reviewNote: "Leaflet prints 200mg; chromium is normally dosed in mcg. Please confirm with Rubyn.", role: "Improved insulin sensitivity; neuroprotection and nerve regeneration; pain relief" }
    ],
    features: [
      "Neuroregeneration: promotes Nerve Growth Factor (NGF)",
      "Neuroprotection: suppresses inflammatory signalling and excessive glutamate release",
      "Antioxidant activity: scavenges free radicals in nerve cells",
      "Supports blood sugar control alongside nerve care"
    ],
    benefits: [
      "Relief from neuropathic pain, numbness and tingling",
      "Improved nerve conduction velocity",
      "Supports myelination and nerve-fibre regeneration"
    ],
    specs: [["Dosage form", "Softgel capsules"], ["Ingredients", "8 active ingredients"]],
    sections: [
      {
        title: "Indications shown on the leaflet",
        items: ["Sciatic neuropathy", "Diabetic peripheral neuropathy"]
      }
    ],
    images: {
      card: "assets/images/products/nurovyn/pack.jpg", cardFocus: "50% 55%",
      gallery: [
        { src: "assets/images/products/nurovyn/pack.jpg", alt: "Nurovyn carton and softgel blister" },
        { src: "assets/images/products/nurovyn/lifestyle.jpg", alt: "Lifestyle image from the Nurovyn leaflet" }
      ]
    },
    leaflets: ["assets/images/leaflets/nurovyn-p1.jpg", "assets/images/leaflets/nurovyn-p2.jpg"],
    related: ["genvest-500", "megavyn-5g", "myox-mr"]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "qkbind-gel",
    name: "QKBIND Gel",
    category: "wound",
    form: "Topical gel",
    accent: "#2e9b3f",
    tagline: "Nature’s Answer to Wound Healing…",
    short: "Advanced herbal wound-healing gel with 11 herbal ingredients for minor to moderate wounds, cuts, abrasions and burns.",
    highlight: "11 herbal ingredients, multi-mechanism healing",
    description: [
      "QKBIND is an advanced herbal wound-healing gel. “Phytoactive synergy”: herbal precision in wound recovery, whether it is a small cut, a burn or a surgical wound.",
      "Eleven herbal ingredients work together through multiple mechanisms: anti-inflammatory, anti-microbial, tissue regeneration and collagen synthesis, debridement and detoxification, skin hydration and barrier repair."
    ],
    composition: [
      { name: "Aloe Vera", role: "Promotes fibroblast activity, enhances epithelialization and collagen synthesis, reduces inflammation" },
      { name: "Gotu Kola (Centella asiatica)", role: "Stimulates granulation tissue formation and wound contraction, enhancing healing rate" },
      { name: "Haridra (Turmeric)", role: "Reduces oxidative stress and microbial contamination in wounds; accelerates wound closure and reduces infection" },
      { name: "Pineapple (Ananas sativus)", role: "Promotes enzymatic wound debridement, reduces swelling, speeds tissue regeneration" },
      { name: "Almond Oil", role: "Emollient, Vitamin E rich; keeps the wound site moist and nourished; aids epithelial growth, deep nourishment and scar reduction" },
      { name: "Lavender Oil", role: "Antiseptic, calming; accelerates tissue regeneration and reduces pain" },
      { name: "Babuna (Chamomile)", role: "Antimicrobial; promotes re-epithelialization" },
      { name: "Rosemary (Carnosic Acid)", role: "Enhances circulation; reduces microbial load" },
      { name: "Willow Bark (Salix alba)", role: "Analgesic; reduces local inflammation and microbial burden" },
      { name: "Peppermint Oil (Menthol)", role: "Antimicrobial; reduces microbial colonisation" },
      { name: "Madhushesh (Honey)", role: "Antimicrobial, wound debridement; maintains a moist environment; supports granulation" }
    ],
    features: [
      "Gentle yet powerful healing",
      "11 scientifically chosen herbal ingredients working synergistically",
      "Anti-inflammatory, anti-microbial, tissue regeneration & collagen synthesis",
      "Debridement & detoxification, skin hydration, barrier repair"
    ],
    benefits: [
      "Supports healing through multiple mechanisms at once",
      "Keeps the wound site moist and nourished",
      "Helps reduce pain and scarring"
    ],
    specs: [["Dosage form", "Gel (topical)"], ["Use", "Topical application in minor to moderate wounds"]],
    sections: [
      {
        title: "Well-composed topical application in minor to moderate wounds, including",
        items: [
          "Cuts, scrapes and abrasions",
          "Surgical or post-trauma wounds & stitches",
          "Diabetic ulcers (supportive use)",
          "Bedsores and pressure ulcers",
          "Acne or rash-related skin injuries",
          "Post-surgical wound care",
          "Burn injuries (1st degree & superficial 2nd degree)"
        ]
      }
    ],
    images: {
      card: "assets/images/products/qkbind/pack.jpg", cardFocus: "50% 50%",
      gallery: [
        { src: "assets/images/products/qkbind/pack.jpg", alt: "QKBIND Gel tube and carton" },
        { src: "assets/images/products/qkbind/pineapple.jpg", alt: "Pineapple, one of the 11 herbal ingredients" },
        { src: "assets/images/products/qkbind/turmeric.jpg", alt: "Turmeric (Haridra), one of the 11 herbal ingredients" },
        { src: "assets/images/products/qkbind/honey-lavender.jpg", alt: "Honey and lavender, two of the 11 herbal ingredients" }
      ]
    },
    leaflets: ["assets/images/leaflets/qkbind-p1.jpg"],
    related: ["rubyflam", "genvest-500", "nurovyn"]
  },

  /* ------------------------------------------------------------------ */
  {
    id: "rubyflam",
    name: "RubyFlam",
    category: "anti-inflammatory",
    form: "Tablets",
    accent: "#0b7391",
    tagline: "The Enzyme advantage for INFLAMMATION Reduction & Health Restoration…",
    short: "Proteolytic enzyme tablet combining trypsin, bromelain and quercetin for acute and chronic inflammation and wounds.",
    highlight: "Trypsin 48 mg + Bromelain 90 mg + Quercetin 200 mg",
    description: [
      "RubyFlam is a proteolytic-enzyme tablet for the treatment of inflammation and wounds. Trypsin, Bromelain and Quercetin are combined for complementary effects that the leaflet describes as a highly effective synergistic action.",
      "It is indicated across joint, cardiovascular, dental, respiratory and wound-healing conditions."
    ],
    composition: [
      { name: "Trypsin", amount: "48 mg", role: "Animal-derived serine protease with anti-inflammatory and immunomodulating properties; breaks down proteins into peptides and amino acids, promoting tissue repair and reducing inflammation; hydrolyses protein accumulation and dissolves blood clots" },
      { name: "Bromelain", amount: "90 mg", role: "Proteolytic enzyme derived from pineapple that reduces inflammation, pain and swelling and aids digestion; inhibits bradykinin at the site of inflammation; decreases capillary permeability, improves blood circulation and strengthens capillaries" },
      { name: "Quercetin", amount: "200 mg", role: "Natural mast cell stabiliser; inhibits LOX and COX enzymes, reducing allergic and inflammatory response; strong antioxidant; inhibits the NF-κB pathway and potentiates the action of bromelain, increasing absorption and bioavailability" }
    ],
    features: [
      "Complementary three-component enzyme synergy",
      "Edema-reducing efficacy",
      "Acts in acute and chronic inflammation"
    ],
    benefits: [
      "Cardiovascular health: reduces inflammation, improves blood flow and relieves symptoms (e.g. varicose veins)",
      "Dental & oral health: reduces swelling and pain after dental procedures",
      "Chronic inflammation: reduces joint inflammation and pain (rheumatoid arthritis, osteoarthritis); improves joint function",
      "Edema: reduces inflammation, swelling and pain; manages soft-tissue injuries, sprains and strains",
      "Wound healing: heals ulcers and wounds by reducing inflammation and supporting tissue repair",
      "Respiratory conditions: reduces mucosal inflammation and promotes drainage; reduces inflammation in the bronchial tubes"
    ],
    specs: [["Dosage form", "Tablets"], ["Composition", "Trypsin 48 mg, Bromelain 90 mg, Quercetin 200 mg"]],
    sections: [
      {
        title: "In acute & chronic inflammation",
        items: ["Joint pain", "Bowel inflammation", "Ankle injuries", "Tonsillitis", "Arthritis", "Skin diseases", "Hip arthritis", "Orthopedic procedures", "Dental procedures", "Knee arthritis"]
      }
    ],
    images: {
      card: "assets/images/products/rubyflam/pack.jpg", cardFocus: "50% 55%",
      gallery: [
        { src: "assets/images/products/rubyflam/pack.jpg", alt: "RubyFlam carton and blister box" },
        { src: "assets/images/products/rubyflam/blister.jpg", alt: "RubyFlam blister strip" },
        { src: "assets/images/products/rubyflam/body.jpg", alt: "Joint inflammation illustration from the RubyFlam leaflet" }
      ]
    },
    leaflets: ["assets/images/leaflets/rubyflam-p1.jpg", "assets/images/leaflets/rubyflam-p2.jpg"],
    related: ["genvest-500", "qkbind-gel", "myox-mr"]
  }
];
