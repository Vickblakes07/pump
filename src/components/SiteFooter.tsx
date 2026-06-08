import { Link } from "react-router-dom";
import { Droplets, Phone, MapPin, Mail } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="bg-primary-deep text-white mt-12">
      <div className="container-page py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2 max-w-md">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-md bg-white/10">
              <Droplets className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-semibold">Myers Pump Testing</span>
          </div>
          <p className="mt-4 text-sm text-white/75 leading-relaxed">
            Independent well pump testing, water sampling, and inspection services
            across California, Nevada, Arizona, Utah, and Idaho. Owned and operated
            by Ron Myers — trusted by growers, lenders, and homeowners since 1985.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/service-areas">Service Areas</Link></li>
            <li><Link to="/about">About Ron</Link></li>
            <li><Link to="/contact">Request Service</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-2"><Phone className="h-4 w-4 mt-0.5" />
              <div>
                <a href="tel:+12097777171" className="block">Mobile (209) 777-7171</a>
                <a href="tel:+12097237007" className="block">Office (209) 723-7007</a>
              </div>
            </li>
            <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5" />
              <span>2183 Spanish Bay Ct<br />Merced, CA 95340</span></li>
            <li className="flex items-start gap-2"><Mail className="h-4 w-4 mt-0.5" />
              <a href="mailto:ron@myerspumptesting.com">ron@myerspumptesting.com</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page py-5 text-xs text-white/60 flex flex-col md:flex-row justify-between gap-2">
          <p>© {new Date().getFullYear()} Myers Pump Testing. All rights reserved.</p>
          <p>Licensed · Insured · Family-owned</p>
        </div>
      </div>
    </footer>
  );
}
