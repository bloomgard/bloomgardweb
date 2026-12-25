import Headline from "@/components/Headline";
import { ProductSection, Screen } from "@/components/Product";
import { BEC_URL, CRM_URL } from "@/lib/divisions";

const features = [
  "Logs every call, email and meeting on its own",
  "Scores leads on what customers actually say",
  "Gives every deal a live chance of closing",
];

const becFeatures = [
  "Products and stock, with checkout by UPI, cards, net banking or cash on delivery",
  "GST bills with CGST and SGST, or IGST, worked out on every order",
  "Courier booking from the orders page, with tracking that flows back on its own",
  "Every order and enquiry lands in your CRM as a quote",
];

// Example steps for the illustrative order only.
const orderSteps = [
  { step: "Paid by UPI", detail: "Amount checked with the gateway", value: "₹2,340" },
  { step: "GST bill issued", detail: "CGST + SGST", value: "INV/26-27/00212" },
  { step: "Quote created in Bloomgard CRM", detail: "Bill emailed to the customer", value: "Won" },
  { step: "Parcel booked", detail: "Tracking flows back to BeC", value: "Courier" },
];

// Example rows for the illustrative preview only.
const metrics = [
  { label: "Open leads", value: "128" },
  { label: "Hot this week", value: "17" },
  { label: "Likely to close", value: "64%" },
];
const leads = [
  { name: "Varma Textiles", stage: "Hot", score: 92 },
  { name: "Konkan Logistics", stage: "New", score: 74 },
  { name: "Sahyadri Foods", stage: "Won", score: 88 },
];

export function CrmScreen() {
  return (
    <Screen name="CRM" label="Illustrative preview">
      <Headline as="p" subject="Pipeline" className="t-title px-5 pb-5 pt-7">
        17 hot this week
      </Headline>
      <dl className="grid grid-cols-3 divide-x border-y">
        {metrics.map((m) => (
          <div key={m.label} className="flex flex-col-reverse justify-end px-5 py-3.5">
            <dt className="t-label text-moss">{m.label}</dt>
            <dd className="t-title tabular-nums">{m.value}</dd>
          </div>
        ))}
      </dl>
      <table className="gh-table mb-10">
        <thead>
          <tr>
            <th>Lead</th>
            <th>Stage</th>
            <th className="n">Score</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((l) => {
            const hot = l.stage === "Hot";
            return (
              <tr key={l.name} data-selected={hot || undefined}>
                <td>{l.name}</td>
                <td className={hot ? "" : "text-moss"}>
                  {hot && <i className="gh-dot mr-2 align-[1px]" />}
                  {l.stage}
                </td>
                <td className="n">{l.score}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Screen>
  );
}

function OrderScreen() {
  return (
    <Screen name="for eCommerce" label="Illustration">
      <div className="flex flex-wrap items-baseline justify-between gap-x-5 px-5 pb-5 pt-7">
        <Headline as="p" subject="Order" className="t-title">
          WEB-00212
        </Headline>
        <p className="t-title tabular-nums">₹2,340</p>
      </div>
      <ol className="border-t">
        {orderSteps.map((s) => (
          <li key={s.step} className="flex items-center justify-between gap-5 border-b px-5 py-2">
            <span>
              <b className="block">{s.step}</b>
              <span className="text-moss">{s.detail}</span>
            </span>
            <span className="shrink-0 tabular-nums">{s.value}</span>
          </li>
        ))}
      </ol>
      <p className="px-5 py-5">
        <b>Nothing typed twice.</b> <span className="text-moss">From shop to BeC to CRM</span>
      </p>
    </Screen>
  );
}

export default function CrmShowcase() {
  return (
    <>
      <ProductSection
        subject="Bloomgard CRM"
        rest="Already working for sales teams"
        body="The first Bloomgard Enterprise product. It does the busywork of a CRM for you, so your team spends its time selling."
        features={features}
        href={CRM_URL}
        action="Open Bloomgard CRM"
        primary
      >
        <CrmScreen />
      </ProductSection>
      <ProductSection
        subject="Bloomgard for eCommerce"
        rest="Your shop, in step with your sales desk"
        body="BeC runs the selling side of your website: products and stock, checkout, payments, GST bills and delivery. Every order becomes a quote in your CRM, where your team already works."
        features={becFeatures}
        href={BEC_URL}
        action="Open Bloomgard for eCommerce"
        note="You need a Bloomgard CRM account to use it. BeC signs you in with the same email and password."
      >
        <OrderScreen />
      </ProductSection>
    </>
  );
}
