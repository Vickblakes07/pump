import { MapPin } from "lucide-react";

const states = [
  { name: "California", note: "Central Valley, Bay Area, Northern CA" },
  { name: "Nevada", note: "Reno, Carson City, rural communities" },
  { name: "Arizona", note: "Phoenix, Tucson, agricultural regions" },
  { name: "Utah", note: "Salt Lake, Provo, farm country" },
  { name: "Idaho", note: "Boise, Twin Falls, ag regions" },
];

export default function ServiceAreas() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <span className="eyebrow">Coverage Area</span>
        <h1 className="mt-3 text-4xl">5 states. One trusted name.</h1>
        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {states.map(s => (
            <div key={s.name} className="bg-white border border-border rounded-xl p-6">
              <MapPin className="h-6 w-6 text-accent" />
              <h3 className="mt-3 text-xl">{s.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{s.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
