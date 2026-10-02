// Derives configurator add-on options (wheels, interior trim, optional
// equipment) from each variant's real data, plus a small set of curated
// upsell add-ons that aren't already included in the variant's standard
// feature list. Prices are clearly-labelled estimates in the same spirit
// as the app's existing "Estimated 5-Year Cost of Ownership" figures.

export function formatLakh(amount) {
  if (!amount) return "₹0";
  return `₹${(amount / 100000).toFixed(2)} Lakh`;
}

export function formatRupees(amount) {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export function isCommercialModel(model) {
  return /tractor|truck|bus|coach/i.test(model?.bodyType || "");
}

const isBus = (model) => /bus|coach/i.test(model?.bodyType || "");

export function getWheelOptions(model, variant) {
  if (isCommercialModel(model)) {
    return [
      { id: "standard", name: "22.5-inch steel wheels", priceDelta: 0, description: "Factory-fitted tubeless steel rims on every axle" },
      {
        id: "aluminium",
        name: "22.5-inch forged aluminium wheels",
        priceDelta: 145000,
        description: isBus(model)
          ? "Lighter rims that free up payload and reduce unsprung weight"
          : "Saves roughly 15–20 kg per wheel position, adding legal payload",
      },
      {
        id: "tpms",
        name: "Steel wheels + tyre pressure monitoring",
        priceDelta: 60000,
        description: "Per-tyre pressure and temperature sensors shown on the dash",
      },
    ];
  }

  const baseWheel =
    variant.exteriorHighlights?.find((h) => /alloy wheel/i.test(h)) ||
    `${model.bodyType?.includes("SUV") ? "17-inch" : "16-inch"} alloy wheels`;
  return [
    { id: "standard", name: baseWheel, priceDelta: 0, description: "Factory-fitted standard alloys for this trim" },
    {
      id: "diamond-cut",
      name: "Diamond-Cut Two-Tone Alloys",
      priceDelta: 18000,
      description: "Machine-polished two-tone finish for extra showroom shine",
    },
    {
      id: "gloss-black",
      name: "Gloss Black Performance Alloys",
      priceDelta: 32000,
      description: "Blacked-out sporty alloy upgrade with a wider stance look",
    },
  ];
}

export function getInteriorOptions(model, variant) {
  if (isCommercialModel(model)) {
    if (isBus(model)) {
      return /coach/i.test(model.bodyType)
        ? [
            { id: "classic", name: "Standard reclining coach seats", priceDelta: 0, description: variant.interiorHighlights?.[0] || "Fabric reclining seats with overhead racks" },
            { id: "two-tone", name: "Premium seats with USB charging", priceDelta: 240000, description: "Wider recliners, leg rests and a USB port at every seat" },
          ]
        : [
            { id: "classic", name: "Standard city-bus seating", priceDelta: 0, description: variant.interiorHighlights?.[0] || "Low-floor layout with standee area" },
            { id: "two-tone", name: "Accessibility pack", priceDelta: 120000, description: "Wheelchair ramp, kneeling suspension control and priority seats" },
          ];
    }
    return [
      { id: "classic", name: "Standard cab trim", priceDelta: 0, description: variant.interiorHighlights?.[0] || "Fabric trim with air-suspended driver seat" },
      { id: "two-tone", name: "Long-haul comfort pack", priceDelta: 85000, description: "Premium driver seat, sleeper mattress upgrade and cab fridge" },
    ];
  }

  const isFlagship = !!variant.isFlagship;
  const options = [
    {
      id: "classic",
      name: "Classic Black Upholstery",
      priceDelta: 0,
      description: variant.interiorHighlights?.[0] || "Standard fabric/leatherette upholstery for this trim",
    },
    {
      id: "two-tone",
      name: "Two-Tone Beige & Black Leather",
      priceDelta: 22000,
      description: "Lighter cabin ambience with contrast stitching",
    },
  ];
  if (isFlagship) {
    options.push({
      id: "full-leather",
      name: "Full Leather with Ambient Lighting",
      priceDelta: 45000,
      description: "Extended leather wrap with 30-colour ambient lighting package",
    });
  }
  return options;
}

const OPTIONAL_EQUIPMENT_CATALOGUE = [
  { id: "sunroof", name: "Panoramic Sunroof", priceDelta: 35000, match: /sunroof/i },
  { id: "ventilated-seats", name: "Ventilated Front Seats", priceDelta: 18000, match: /ventilated/i },
  { id: "360-camera", name: "360° Camera", priceDelta: 22000, match: /360.?degree|360.?camera|surround.?view/i },
  { id: "wireless-charging", name: "Wireless Smartphone Charging", priceDelta: 8000, match: /wireless.*charg/i },
  { id: "premium-audio", name: "Premium Sound System Upgrade", priceDelta: 28000, match: /canton|bang.*olufsen|premium.*sound/i },
  { id: "adaptive-cruise", name: "Adaptive Cruise Control", priceDelta: 40000, match: /adaptive cruise/i },
  { id: "matrix-led", name: "Matrix LED Headlamps", priceDelta: 30000, match: /matrix led/i },
  { id: "heated-seats", name: "Heated Front Seats", priceDelta: 15000, match: /heated/i },
];

const COMMERCIAL_EQUIPMENT = [
  { id: "telematics", name: "Fleet telematics (3-year subscription)", priceDelta: 55000 },
  { id: "retarder", name: "Hydraulic retarder", priceDelta: 210000, match: /retarder/i },
  { id: "rear-camera", name: "Reversing camera system", priceDelta: 25000, match: /camera/i },
  { id: "aeb", name: "Advanced emergency braking", priceDelta: 120000, match: /emergency brak|aebs/i },
];

export function getOptionalEquipment(model, variant) {
  if (isCommercialModel(model)) {
    const included = [...(variant.keyFeatures || []), ...(variant.exteriorHighlights || []), ...(variant.interiorHighlights || [])].join(" | ");
    return COMMERCIAL_EQUIPMENT.filter((item) => !item.match || !item.match.test(included));
  }

  const alreadyIncluded = [
    ...(variant.keyFeatures || []),
    ...(variant.exteriorHighlights || []),
    ...(variant.interiorHighlights || []),
  ].join(" | ");
  return OPTIONAL_EQUIPMENT_CATALOGUE.filter((item) => !item.match.test(alreadyIncluded));
}

export function calculateBuildTotal({ variant, wheel, interior, options }) {
  const base = variant?.baseExShowroom || 0;
  const wheelDelta = wheel?.priceDelta || 0;
  const interiorDelta = interior?.priceDelta || 0;
  const optionsDelta = (options || []).reduce((sum, o) => sum + (o.priceDelta || 0), 0);
  return base + wheelDelta + interiorDelta + optionsDelta;
}
