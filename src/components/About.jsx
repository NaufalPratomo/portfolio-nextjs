import Reveal from './Reveal';

const FACTS = [
  { label: 'Pendidikan', value: 'D4 Teknik Informatika, Politeknik Negeri Malang' },
  { label: 'Fokus', value: 'Pengembangan web full-stack: Next.js, React, Node.js, Laravel' },
  {
    label: 'Pengalaman',
    value:
      'Magang di PT Indolakto dan PT Utero Kreatif Indonesia. Freelance untuk PT Palma Serasih Tbk serta dua perusahaan perkebunan sawit (nama tidak disebutkan demi privasi).',
  },
];

export default function About() {
  return (
    <section id="about" className="border-t border-slate-200 px-5 py-20 sm:px-8 md:py-28 dark:border-slate-800">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <Reveal>
          <h2 className="section-title">Tentang saya</h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-slate-800 dark:text-slate-200">
            <p>
              Saat ini saya menempuh D4 Teknik Informatika di Politeknik Negeri Malang sambil mengerjakan
              sistem perkebunan sawit, analitik billboard, dan dashboard lintas divisi.
            </p>
            <p className="text-slate-700 dark:text-slate-300">
              Pekerjaan harian saya meliputi perancangan API, integrasi dan optimasi query database,
              komunikasi realtime melalui MQTT dan REST API, serta penyusunan antarmuka responsif.
            </p>
          </div>

          <dl className="mt-10 max-w-2xl border-t border-slate-200 dark:border-slate-800">
            {FACTS.map((fact) => (
              <div
                key={fact.label}
                className="grid gap-1 border-b border-slate-200 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6 dark:border-slate-800"
              >
                <dt className="meta pt-0.5">{fact.label}</dt>
                <dd className="text-slate-900 dark:text-slate-100">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
