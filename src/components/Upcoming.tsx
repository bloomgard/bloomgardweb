import Link from "next/link";
import Headline from "@/components/Headline";
import { ProductSection, Screen } from "@/components/Product";
import { CONTACT_EMAIL, type DivisionSlug } from "@/lib/divisions";
import { upcoming, upcomingFor } from "@/lib/upcoming";

// Every row and number in these screens is made up for illustration.
const quantities = [
  { item: "Concrete M25, columns", sheet: "S-03", quantity: "84.2 m³" },
  { item: "Steel Fe 500, columns", sheet: "S-04", quantity: "11.6 t" },
  { item: "Brickwork, 230 mm", sheet: "A-02", quantity: "212 m³", review: true },
  { item: "Internal plaster, 12 mm", sheet: "A-02", quantity: "3,480 m²" },
];

function TectonScreen() {
  return (
    <Screen name="Tecton" label="Illustration">
      <Headline as="p" subject="Quantities" className="t-title px-5 pb-5 pt-7">
        1 line to review
      </Headline>
      <table className="gh-table mb-10 border-t">
        <thead>
          <tr>
            <th>Item</th>
            <th>Sheet</th>
            <th className="n">Quantity</th>
          </tr>
        </thead>
        <tbody>
          {quantities.map((q) => (
            <tr key={q.item} data-selected={q.review}>
              <td>
                {q.review && <i className="gh-dot mr-2 align-[1px]" />}
                {q.item}
              </td>
              <td className="text-moss">{q.sheet}</td>
              <td className="n whitespace-nowrap">{q.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Screen>
  );
}

const plans = [
  { plan: "Change nothing", breakEven: "14 to 19 months" },
  { plan: "Fix the leaking lid", breakEven: "7 to 9 months", best: true },
  { plan: "Smaller pack", breakEven: "10 to 15 months" },
];
const evidence = [
  { fact: "People who buy this today", label: "Public" },
  { fact: "Complaints about the lid", label: "Worked out" },
  { fact: "Cost of a new lid", label: "Estimated" },
];

function MarketsScreen() {
  return (
    <Screen name="Advanced Markets" label="Illustration">
      <Headline as="p" subject="Steel bottle" className="t-title px-5 pb-5 pt-7">
        3 plans compared
      </Headline>
      <table className="gh-table border-t">
        <thead>
          <tr>
            <th>Plan</th>
            <th className="n">Break-even</th>
          </tr>
        </thead>
        <tbody>
          {plans.map((p) => (
            <tr key={p.plan} data-selected={p.best}>
              <td>
                {p.best && <i className="gh-dot mr-2 align-[1px]" />}
                {p.plan}
              </td>
              <td className="n">{p.breakEven}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <table className="gh-table mb-10 mt-5">
        <thead>
          <tr>
            <th>Evidence</th>
            <th className="n">Where it comes from</th>
          </tr>
        </thead>
        <tbody>
          {evidence.map((e) => (
            <tr key={e.fact}>
              <td>{e.fact}</td>
              <td className="n text-moss">{e.label}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Screen>
  );
}

const results = [
  { when: "January", value: "8.1%" },
  { when: "April", value: "7.4%" },
  { when: "July", value: "6.9%" },
];
const medicines = [
  { name: "Metformin 500 mg", when: "Morning and night" },
  { name: "Telmisartan 40 mg", when: "Morning" },
  { name: "Metformin 500 mg", when: "Listed twice, ask your doctor", flag: true },
];

function LotusScreen() {
  return (
    <Screen name="Lotus" label="Illustration">
      <Headline as="p" subject="Papa, 68" className="t-title px-5 pb-5 pt-7">
        Doctor summary
      </Headline>
      <p className="border-t px-5 pt-3.5 text-moss">HbA1c, last three results</p>
      <dl className="grid grid-cols-3 divide-x border-b">
        {results.map((r) => (
          <div key={r.when} className="flex flex-col-reverse justify-end px-5 py-3.5">
            <dt className="t-label text-moss">{r.when}</dt>
            <dd className="t-title tabular-nums">{r.value}</dd>
          </div>
        ))}
      </dl>
      <table className="gh-table mb-10">
        <thead>
          <tr>
            <th>Medicine</th>
            <th>When</th>
          </tr>
        </thead>
        <tbody>
          {medicines.map((m) => (
            <tr key={m.when} data-selected={m.flag}>
              <td>
                {m.flag && <i className="gh-dot mr-2 align-[1px]" />}
                {m.name}
              </td>
              <td className={m.flag ? "" : "text-moss"}>{m.when}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Screen>
  );
}

const screens: Record<string, React.ReactNode> = {
  tecton: <TectonScreen />,
  "advanced-markets": <MarketsScreen />,
  lotus: <LotusScreen />,
};

/** The products a division has on the way, each in full. */
export function UpcomingShowcase({ slug }: { slug: DivisionSlug }) {
  return upcomingFor(slug).map((p) => (
    <ProductSection
      key={p.id}
      id={p.id}
      status="Coming soon"
      subject={p.name}
      rest={p.rest}
      body={p.body}
      features={p.features}
      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(p.name)}`}
      action={`Ask about ${p.name.replace("Bloomgard ", "")}`}
      note={p.note}
    >
      {screens[p.id]}
    </ProductSection>
  ));
}

/** Every product on the way, side by side, each leading to its division. */
export function UpcomingList() {
  return (
    <ul className="grid gap-px border-t bg-bar md:grid-cols-3">
      {upcoming.map((p) => (
        <li key={p.id} className="grid bg-snow">
          <Link href={`/${p.division}#${p.id}`} className="px-5 py-10 hover:bg-dew sm:px-10 md:px-5 lg:px-10">
            <h3 className="t-title font-bold">{p.name}</h3>
            <p className="t-read mt-5 text-moss">{p.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
