import { useState } from "react";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "Pump Testing", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Service Request — ${form.service}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nService: ${form.service}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:ron@myerspumptesting.com?subject=${subject}&body=${body}`;
  };

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  return (
    <section className="section-pad">
      <div className="container-page grid md:grid-cols-2 gap-12">
        <div>
          <span className="eyebrow">Get in touch</span>
          <h1 className="mt-3 text-4xl">Request service or a quote</h1>
          <p className="mt-4 text-muted-foreground">
            Call us directly for fastest scheduling, or fill out the form and we'll respond shortly.
          </p>
          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex gap-3"><Phone className="h-5 w-5 text-accent" />
              <div>
                <a href="tel:+12097777171" className="block font-semibold">(209) 777-7171 Mobile</a>
                <a href="tel:+12097237007" className="block text-muted-foreground">(209) 723-7007 Office</a>
              </div></li>
            <li className="flex gap-3"><Mail className="h-5 w-5 text-accent" />
              <a href="mailto:ron@myerspumptesting.com">ron@myerspumptesting.com</a></li>
            <li className="flex gap-3"><MapPin className="h-5 w-5 text-accent" />
              <span>2183 Spanish Bay Ct, Merced, CA 95340</span></li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="bg-white border border-border rounded-xl p-7 space-y-4">
          <div>
            <label className="text-sm font-medium">Name</label>
            <input required value={form.name} onChange={set("name")} className="form-input mt-1" />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Phone</label>
              <input required value={form.phone} onChange={set("phone")} className="form-input mt-1" />
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <input type="email" required value={form.email} onChange={set("email")} className="form-input mt-1" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Service Needed</label>
            <select value={form.service} onChange={set("service")} className="form-input mt-1">
              <option>Pump Testing</option>
              <option>Water Sampling</option>
              <option>Property Sale Inspection</option>
              <option>Bank / Loan Water Test</option>
              <option>Farm Credit Inspection</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Message</label>
            <textarea rows={4} value={form.message} onChange={set("message")} className="form-input mt-1" />
          </div>
          <button type="submit" className="btn-cta w-full">Send Request</button>
          <p className="text-xs text-muted-foreground text-center">This will open your email app with the request pre-filled.</p>
        </form>
      </div>
    </section>
  );
}
