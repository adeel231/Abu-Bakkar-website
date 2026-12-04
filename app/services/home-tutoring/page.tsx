import { BookMarked, Calculator, ClipboardCheck, FlaskConical, Home, Landmark, Languages, LineChart, MapPin, Monitor, PenLine, ShieldCheck, Atom, Briefcase, Receipt, type LucideIcon } from "lucide-react";
import ServiceShell from "@/components/ServiceShell";
import { WhatsAppIcon } from "@/components/Chrome";
import { WHATSAPP } from "@/lib/contact";

export const metadata = {
  title: "O Level & A Level Home Tutors — Abu Bakkar Academy",
  alternates: { canonical: "/services/home-tutoring" },
  description: "O Level and A Level home tuition: a qualified tutor comes to your home for one-to-one Cambridge exam preparation. Tell us your city and subjects on WhatsApp.",
};

/** What the service is. Cities, fees and tutor details are confirmed per family on WhatsApp, so none are promised here. */
const HOW: [LucideIcon, string, string][] = [
  [Home, "Tutor comes to your home", "One-to-one lessons at your home, at times that suit your child."],
  [ClipboardCheck, "Cambridge exam focus", "Past papers, marking schemes and exam technique."],
  [LineChart, "Progress updates", "Regular feedback to parents on topics covered and test scores."],
  [ShieldCheck, "Demo class first", "Meet the tutor in a first class before you agree on a monthly plan."],
];

const O_LEVEL: [LucideIcon, string][] = [
  [Calculator, "Mathematics"], [Atom, "Physics"], [FlaskConical, "Chemistry"], [FlaskConical, "Biology"],
  [Languages, "English"], [PenLine, "Urdu"], [BookMarked, "Islamiyat"], [Landmark, "Pakistan Studies"],
  [Monitor, "Computer Science"], [LineChart, "Economics"], [Briefcase, "Business Studies"], [Receipt, "Accounting"],
];
const A_LEVEL: [LucideIcon, string][] = [
  [Calculator, "Mathematics"], [Atom, "Physics"], [FlaskConical, "Chemistry"], [FlaskConical, "Biology"],
  [Monitor, "Computer Science"], [LineChart, "Economics"], [Briefcase, "Business"], [Receipt, "Accounting"],
];

const STEPS: [string, string][] = [
  ["Message us on WhatsApp", "Share your city and area, the level (O or A Level) and the subjects."],
  ["We match a tutor", "We find a suitable tutor near you and confirm timings and the monthly fee."],
  ["Demo class at home", "Your child meets the tutor in a first class."],
  ["Start regular classes", "Agree the days per week and begin."],
];

function Subjects({ title, items }: { title: string; items: [LucideIcon, string][] }) {
  return (
    <div className="rounded-3xl border border-[#e3d8bc] bg-[#fbf7ec] p-6 md:p-8">
      <h3 className="text-center font-serif text-2xl font-bold text-[#0b5a3e]">{title}</h3>
      <ul className="mt-5 grid grid-cols-2 gap-3">
        {items.map(([Icon, s]) => (
          <li key={s} className="flex items-center gap-3 rounded-2xl border border-[#e3d8bc] bg-white px-4 py-3 font-bold text-navy">
            <Icon size={20} className="shrink-0 text-[#0b5a3e]" />{s}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HomeTutoringPage() {
  const msg = "Assalamu Alaikum, I want an O Level / A Level home tutor.\nCity and area:\nLevel (O / A Level):\nSubjects:";
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  const WaButton = ({ label }: { label: string }) => (
    <a href={wa} target="_blank" rel="noopener"
      className="flex items-center gap-3 rounded-2xl bg-[#25D366] px-6 py-4 font-bold text-white shadow-lg shadow-[#25D366]/25 transition hover:brightness-105">
      <WhatsAppIcon className="h-6 w-6 shrink-0" /> {label}
    </a>
  );
  return (
    <ServiceShell>
      <section id="home-tutoring" className="bg-white text-navy">
        <div className="section">
          <p className="text-center text-sm font-semibold uppercase tracking-[0.3em] text-gold">Home Tutoring</p>
          <h1 className="h2 mt-2 text-center">O Level &amp; A Level Home Tutors</h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-[#2f3b35]">
            A qualified tutor comes to your home for one-to-one Cambridge O Level and A Level preparation.
          </p>

          {/* How it works */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOW.map(([Icon, name, about]) => (
              <div key={name} className="rounded-3xl border border-[#e3d8bc] bg-white p-6 shadow-[0_2px_10px_rgba(80,60,10,0.08)]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50"><Icon size={26} className="text-[#0b5a3e]" /></span>
                <h2 className="mt-4 font-serif text-xl font-bold text-[#0b5a3e]">{name}</h2>
                <p className="mt-2 leading-snug text-[#2f3b35]">{about}</p>
              </div>
            ))}
          </div>

          {/* Subjects */}
          <h2 className="mt-16 text-center font-serif text-3xl font-bold text-navy">Subjects</h2>
          <div className="mx-auto mt-6 grid max-w-5xl gap-6 md:grid-cols-2">
            <Subjects title="O Level" items={O_LEVEL} />
            <Subjects title="A Level" items={A_LEVEL} />
          </div>
          <p className="mt-4 text-center text-sm text-slate-600">Other subjects on request, subject to tutor availability.</p>

          {/* Steps */}
          <h2 className="mt-16 text-center font-serif text-3xl font-bold text-navy">How to Get a Home Tutor</h2>
          <ol className="mx-auto mt-6 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="font-serif text-3xl font-extrabold text-gold">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-1 font-bold text-navy">{t}</p><p className="text-sm text-slate-600">{d}</p>
              </li>
            ))}
          </ol>

          {/* Areas and fees */}
          <div className="mx-auto mt-14 flex max-w-3xl items-start gap-4 rounded-3xl border border-[#e3d8bc] bg-[#fbf7ec] p-6">
            <MapPin size={28} className="mt-0.5 shrink-0 text-[#0b5a3e]" />
            <div>
              <h2 className="font-serif text-xl font-bold text-[#0b5a3e]">Areas and fees</h2>
              <p className="mt-1 text-[#2f3b35]">Home tutors are available in selected areas. Fees depend on the level, subjects, days per week and your location. Message us your city and we will confirm a tutor and the monthly fee before you start.</p>
            </div>
          </div>

          <div className="mt-10 flex justify-center"><WaButton label="Ask about Home Tutoring on WhatsApp" /></div>
        </div>
      </section>
    </ServiceShell>
  );
}
