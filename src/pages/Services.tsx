import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function Services() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <span className="eyebrow">Services & Pricing</span>
        <h1 className="mt-3 text-4xl">What we test and what it costs</h1>
        <p className="mt-4 text-muted-foreground max-w-2xl">
          Transparent pricing. Detailed reports. Independent results you can hand to a buyer, a lender, or a regulator.
        </p>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl border border-border p-8">
            <h2 className="text-2xl">Pump Testing</h2>
            <p className="mt-1 text-cta font-semibold">Starting at $300</p>
            <ul className="mt-5 space-y-2 text-sm">
              {["Static & pumping water level","Flow rate (GPM) measurement","Drawdown analysis","Pump efficiency reporting","Written report delivered fast"].map(i =>
                <li key={i} className="flex gap-2"><CheckCircle2 className="h-5 w-5 text-accent shrink-0" />{i}</li>)}
            </ul>
          </div>
          <div className="bg-white rounded-xl border border-border p-8">
            <h2 className="text-2xl">Water Sampling</h2>
            <p className="mt-1 text-cta font-semibold">Starting at $125</p>
            <ul className="mt-5 space-y-2 text-sm">
              {["Bacteria (coliform / E. coli)","Nitrates & nitrites","Mineral & hardness panels","Bank / FHA / VA compliant","Certified lab results"].map(i =>
                <li key={i} className="flex gap-2"><CheckCircle2 className="h-5 w-5 text-accent shrink-0" />{i}</li>)}
            </ul>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link to="/contact" className="btn-primary">Request a Quote</Link>
        </div>
      </div>
    </section>
  );
}
