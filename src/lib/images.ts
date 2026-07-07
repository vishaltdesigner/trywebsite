/**
 * Real royalty-free photography sourced from Unsplash (unsplash.com/license —
 * free for commercial use, no attribution required). IDs collected via live
 * Unsplash search per category; `unsplashUrl` builds a sized, optimized CDN URL.
 */
export function unsplashUrl(id: string, width = 1600, quality = 80) {
  return `https://images.unsplash.com/${id}?q=${quality}&w=${width}&auto=format&fit=crop`;
}

export const IMAGES = {
  officeTeam: [
    "photo-1517048676732-d65bc937f952",
    "photo-1542744173-8e7e53415bb0",
    "photo-1568992687947-868a62a9f521",
    "photo-1541746972996-4e0b0f43e02a",
    "photo-1622675363311-3e1904dc1885",
    "photo-1521737604893-d14cc237f11d",
    "photo-1624555130581-1d9cca783bc0",
  ],
  dashboards: [
    "photo-1460925895917-afdab827c52f",
    "photo-1608222351212-18fe0ec7b13b",
    "photo-1551288049-bebda4e38f71",
    "photo-1526628953301-3e589a6a8b74",
    "photo-1571677246347-5040036b95cc",
    "photo-1599658880436-c61792e70672",
    "photo-1591696205602-2f950c417cb9",
    "photo-1625296276703-3fbc924f07b5",
  ],
  socialContent: [
    "photo-1726066012749-f81bf4422d4e",
    "photo-1724754608914-50503c85e111",
    "photo-1621184078903-6bfe9482d935",
    "photo-1646446835625-4f23efd5c662",
    "photo-1646446852987-9286f631b2b8",
    "photo-1694813646506-135688fc24e4",
  ],
  premiumOffice: [
    "photo-1497366216548-37526070297c",
    "photo-1706074797611-a02f9ed06439",
    "photo-1704655295066-681e61ecca6b",
    "photo-1693625700727-b548ca8f5679",
    "photo-1631248055158-edec7a3c072b",
    "photo-1667646639552-b7de14acc5c3",
  ],
  collaboration: [
    "photo-1681949103006-70066fb25dfe",
    "photo-1532619675605-1ede6c2ed2b0",
    "photo-1590402494587-44b71d7772f6",
    "photo-1586936893354-362ad6ae47ba",
    "photo-1521737852567-6949f3f9f2b5",
    "photo-1683200107031-e720a3fddf57",
  ],
  websiteMockup: [
    "photo-1507238691740-187a5b1d37b8",
    "photo-1604074131228-9d48b811bd80",
    "photo-1597672996375-4d21cad0cbb9",
    "photo-1487014679447-9f8336841d58",
    "photo-1519222970733-f546218fa6d7",
  ],
  headshots: [
    "photo-1494790108377-be9c29b29330",
    "photo-1685760259914-ee8d2c92d2e0",
    "photo-1701096374092-bb70915fdc5c",
    "photo-1590086782957-93c06ef21604",
    "photo-1600878459138-e1123b37cb30",
    "photo-1609436132311-e4b0c9370469",
  ],
  brandingMockup: [
    "photo-1752134594179-749457f5e422",
    "photo-1770048792381-55d47c183faa",
    "photo-1732714403349-05fc43b67042",
    "photo-1733232073397-80fb13ef3212",
    "photo-1760108554951-5a7b138155a1",
  ],
} as const;

export const VIDEOS = {
  heroTeam: "/videos/hero-team.mp4",
  dashboardAnalytics: "/videos/dashboard-analytics.mp4",
  creativeWorkspace: "/videos/creative-workspace.mp4",
} as const;
