import type { DivisionSlug } from "@/lib/divisions";

export type UpcomingProduct = {
  /** Anchor on its division's page. */
  id: string;
  division: DivisionSlug;
  name: string;
  rest: string;
  /** One line, for lists. */
  summary: string;
  body: string;
  features: string[];
  note?: string;
};

export const upcoming: UpcomingProduct[] = [
  {
    id: "tecton",
    division: "enterprise",
    name: "Bloomgard Tecton",
    rest: "From drawings to a priced bill of quantities",
    summary: "Turns a building's drawing set into a priced bill of quantities, with every number traced to its drawing.",
    body: "For estimation teams at developers and contractors. Upload the whole drawing set, from site plan to services. Tecton measures it and drafts one priced bill of quantities for every trade, ready for your team to review.",
    features: [
      "Reads DXF, DWG and vector PDF drawings",
      "Measures to IS 1200 and prices from CPWD or state schedules of rates",
      "Links every line back to the sheet it came from",
      "Flags what it isn't sure of, so a person decides",
    ],
  },
  {
    id: "advanced-markets",
    division: "finance",
    name: "Bloomgard Advanced Markets",
    rest: "Sell it better, and make it better to sell",
    summary: "Works out how to sell a product better, and what to change so it sells, with a source for every number.",
    body: "For consulting teams growing a client's product. Advanced Markets studies the market, customers and rivals, finds what to change in the product, and works out the price, cost and profit of each option.",
    features: [
      "Compares up to five markets side by side",
      "Counts customer complaints by cause and ranks what to fix",
      "Shows profit, cash and break-even for each plan as a range",
      "Marks every number as public, from the client, worked out, estimated or simulated",
    ],
    note: "Agents prepare the work. Nothing is sent, published or spent without a person's approval.",
  },
  {
    id: "lotus",
    division: "life",
    name: "Bloomgard Lotus",
    rest: "One health record for the whole family",
    summary: "Turns a family's paper prescriptions and lab reports into one record any doctor can read.",
    body: "Snap a prescription and get a health record your next doctor can actually use. Lotus is a family health app that turns paper prescriptions, lab reports and discharge summaries into one organised record.",
    features: [
      "Reads photos and PDFs, handwriting included, and asks you to confirm what it isn't sure of",
      "Keeps one current list of medicines from every doctor",
      "Shows how results such as HbA1c change over time",
      "Shares a one-page summary with any doctor by QR code",
    ],
    note: "Lotus organises records. It never diagnoses, changes a dose or tells anyone to stop a medicine.",
  },
];

export const upcomingFor = (slug: DivisionSlug) => upcoming.filter((p) => p.division === slug);
