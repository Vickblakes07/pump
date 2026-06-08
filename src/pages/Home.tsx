import { Link } from "react-router-dom";
import { Phone, CheckCircle2, Droplets, FileCheck, MapPin, Award } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-deep to-primary text-white">
        <div className="container-page section-pad grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="eyebrow !text-white/80">Independent · Family-owned · Since 1985</span>
            <h1 className="mt-4 text-4xl md:text-5xl font-bold text-white leading-tight">
              Trusted Well Pump Testing & Water Sampling
            </h1>
            <p className="mt-5 text-white/80 text-lg">
              Serving farms, homes, and lenders across California, Nevada, Arizona, Utah, and Idaho.
              Honest reports. No sales pitch. Just the truth about your water.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="tel:+12097777171" className="btn-cta"><Phone className="h-4 w-4" /> Call (209) 777-7171</a>
              <Link to="/contact" className="btn-outline-light">Request a Quote</Link>
            </div>
            <div className="mt-8 flex gap-6 text-sm text-white/80">
              <div><strong className="text-white text-2xl block">40+</strong>Years experience</div>
              <div><strong className="text-white text-2xl block">5</strong>States served</div>
              <div><strong className="text-white text-2xl block">1000s</strong>Tests completed</div>
            </div>
          </div>
          <div className="rounded-xl bg-white/10 border border-white/20 p-8 backdrop-blur">
            <h3 className="text-white font-display text-xl">Starting Prices</h3>
            <ul className="mt-4 space-y-3 text-white/90">
              <li className="flex justify-between border-b border-white/10 pb-2"><span>Pump Testing</span><strong>from $300</strong></li>
              <li className="flex justify-between border-b border-white/10 pb-2"><span>Water Sampling</span><strong>from $125</strong></li>
              <li className="flex justify-between"><span>Property Inspections</span><strong>Quote on request</strong></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-pad bg-surface">
        <div className="container-page">
          <div className="text-center max-w-2xl mx-auto">
            <span className="eyebrow">Our Services</span>
            <h2 className="mt-3 text-3xl md:text-4xl">Everything you need for a confident water decision</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              { icon: Droplets, title: "Agricultural Pump Testing", desc: "Flow, drawdown, and efficiency reports for irrigation wells." },
              { icon: Droplets, title: "Residential Pump Testing", desc: "Home well performance and pressure analysis." },
              { icon: FileCheck, title: "Water Sampling", desc: "Lab-grade samples for bacteria, nitrates, minerals." },
              { icon: FileCheck, title: "Property Sale Inspections", desc: "Pre-listing reports buyers and sellers can trust." },
              { icon: Award, title: "Bank & Loan Testing", desc: "Lender-compliant water reports for closing." },
              { icon: Award, title: "Farm Credit Inspections", desc: "Documentation that meets ag lender standards." },
            ].map((s, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition">
                <s.icon className="h-8 w-8 text-accent" />
                <h3 className="mt-4 text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad bg-primary text-white">
        <div className="container-page text-center">
          <h2 className="text-3xl md:text-4xl text-white">Ready to test your well?</h2>
          <p className="mt-3 text-white/80 max-w-xl mx-auto">Same-week scheduling across CA, NV, AZ, UT, and ID.</p>
          <div className="mt-7 flex justify-center flex-wrap gap-3">
            <a href="tel:+12097777171" className="btn-cta"><Phone className="h-4 w-4" /> (209) 777-7171</a>
            <Link to="/contact" className="btn-outline-light">Request a Quote</Link>
          </div>
        </div>
      </section>
    </>
  );
}
