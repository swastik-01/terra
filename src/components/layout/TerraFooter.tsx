import Link from "next/link";

export function TerraFooter() {
  return (
    <footer className="border-t border-abyss/15 bg-cloud px-4 py-14 text-abyss sm:px-8 lg:px-10">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 border-b border-abyss/15 pb-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="font-serif text-2xl font-medium tracking-tight text-abyss">
            TERRA · Earth Observatory
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-muted">
            Translating global atmospheric observations and illustrative
            clean-energy models into spatial climate narratives.
          </p>
          <p className="mt-4 border-l-2 border-biosphere pl-3 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-muted">
            Data Integrity Note: Empirical indicators cite NOAA Mauna Loa (2024)
            and IEA (2024). Regional zones and transition sliders represent
            illustrative portfolio scenario models.
          </p>
        </div>

        <div className="md:col-span-3">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ocean">
            Atlas Routes
          </div>
          <ul className="mt-3 space-y-2 font-mono text-xs uppercase tracking-[0.14em] text-slate-muted">
            <li>
              <Link href="/" className="hover:text-ocean">
                Observatory Globe
              </Link>
            </li>
            <li>
              <Link href="/observatory" className="hover:text-ocean">
                Biome Telemetry
              </Link>
            </li>
            <li>
              <Link href="/energy" className="hover:text-ocean">
                Clean Power Curves
              </Link>
            </li>
            <li>
              <Link href="/research" className="hover:text-ocean">
                Research & Sources
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-biosphere">
            Reference Institutions
          </div>
          <ul className="mt-3 space-y-2 font-mono text-xs text-slate-muted">
            <li>NOAA Global Monitoring Laboratory · Mauna Loa (424.61 ppm)</li>
            <li>International Energy Agency · Renewables (~32% share)</li>
            <li>Portfolio Creative Technology Concept · Project 07</li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-6 flex max-w-[1440px] flex-col justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-muted sm:flex-row">
        <span>TERRA · PLANETARY SYSTEMS OBSERVATORY</span>
        <span>UNDERSTAND OUR PLANET · REIMAGINE ITS FUTURE</span>
      </div>
    </footer>
  );
}
