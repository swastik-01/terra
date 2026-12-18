"use client";

import { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { RESEARCH_BRIEFS } from "@/data/terra";

export function ResearchImpactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [institution, setInstitution] = useState("");
  const [focus, setFocus] = useState("Cryosphere & Albedo");
  const [error, setError] = useState<string | null>(null);
  const [briefRef, setBriefRef] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!name.trim() || name.trim().length < 2) {
      setError("Please provide your name.");
      return;
    }
    if (!email.includes("@") || !email.includes(".")) {
      setError("Please provide a valid institutional email.");
      return;
    }
    setBriefRef(`TRR-${200 + ((name.length * 41 + focus.length * 13) % 799)}`);
  };

  return (
    <section
      id="research"
      className="scroll-mt-16 bg-cloud px-4 py-20 text-abyss sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="border-b border-abyss/15 pb-8">
          <div className="font-mono text-[10px] uppercase tracking-[0.24em] text-biosphere">
            Chapter 04 · Scientific Monographs & Inquiry
          </div>
          <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-abyss sm:text-5xl">
            Research briefs &{" "}
            <span className="italic text-ocean">open methodology.</span>
          </h2>
        </div>

        {/* 3 Research Monograph Cards */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {RESEARCH_BRIEFS.map((brief) => (
            <article
              key={brief.slug}
              className="flex flex-col rounded-sm border border-abyss/15 bg-glacial"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-abyss/15 bg-cloud">
                <Image
                  src={brief.image}
                  alt={brief.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="eager"
                  className="object-cover"
                />
                <div className="absolute left-3 top-3 rounded-sm bg-glacial/92 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-ocean">
                  {brief.index}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-serif text-2xl font-normal leading-snug text-abyss">
                    {brief.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                    {brief.abstract}
                  </p>
                </div>

                <div className="mt-5 border-t border-abyss/10 pt-3 font-mono text-[10px] leading-relaxed text-biosphere">
                  {brief.methodologyNote}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Research Access / Inquiry Form */}
        <div
          id="brief-inquiry"
          className="mt-14 grid grid-cols-1 gap-8 rounded-sm border border-abyss/15 bg-glacial p-6 sm:p-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-ocean">
              Open Observatory Access
            </div>
            <h3 className="mt-3 font-serif text-3xl font-normal text-abyss">
              Request a spatial methodology dossier.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-muted">
              Academic researchers, civic planners, and climate educators can
              request structured GeoJSON schematics and source documentation.
            </p>
          </div>

          <div className="lg:col-span-7">
            {briefRef ? (
              <div className="space-y-4 rounded-sm border border-biosphere/30 bg-cloud p-6">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-biosphere text-glacial">
                    <Check className="h-4 w-4" />
                  </span>
                  <div className="font-serif text-2xl text-abyss">
                    Reference {briefRef} Logged
                  </div>
                </div>
                <p className="text-sm text-slate-muted">
                  Thank you, <strong className="text-abyss">{name}</strong>. Your
                  illustrative research access demonstration ({focus}) has been
                  recorded.
                </p>
                <button
                  type="button"
                  onClick={() => setBriefRef(null)}
                  className="rounded-sm border border-abyss px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-abyss hover:bg-abyss hover:text-glacial"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                <div>
                  <label
                    htmlFor="terra-name"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-muted"
                  >
                    Full Name
                  </label>
                  <input
                    id="terra-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dr. Mara Lindt"
                    className="mt-1.5 w-full rounded-sm border border-abyss/20 bg-cloud px-3.5 py-2.5 text-sm text-abyss focus:border-ocean focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="terra-email"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-muted"
                  >
                    Email Address
                  </label>
                  <input
                    id="terra-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="research@institute.org"
                    className="mt-1.5 w-full rounded-sm border border-abyss/20 bg-cloud px-3.5 py-2.5 text-sm text-abyss focus:border-ocean focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="terra-inst"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-muted"
                  >
                    Institution (Optional)
                  </label>
                  <input
                    id="terra-inst"
                    type="text"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="Nordic Cryosphere Lab"
                    className="mt-1.5 w-full rounded-sm border border-abyss/20 bg-cloud px-3.5 py-2.5 text-sm text-abyss focus:border-ocean focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="terra-focus"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-muted"
                  >
                    Primary Dataset Focus
                  </label>
                  <select
                    id="terra-focus"
                    value={focus}
                    onChange={(e) => setFocus(e.target.value)}
                    className="mt-1.5 w-full rounded-sm border border-abyss/20 bg-cloud px-3.5 py-2.5 text-sm text-abyss focus:border-ocean focus:outline-none"
                  >
                    <option>Cryosphere & Albedo</option>
                    <option>HVDC Offshore Wind Corridors</option>
                    <option>Tropical Canopy Evapotranspiration</option>
                  </select>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="sm:col-span-2 rounded-sm border border-amber-alert/40 bg-amber-alert/10 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-alert"
                  >
                    {error}
                  </p>
                )}

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="rounded-sm bg-abyss px-6 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-glacial transition-colors hover:bg-ocean"
                  >
                    Request Methodology Brief
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
