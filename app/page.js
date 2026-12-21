
import { me, skills, projects, faqs } from "./data";

const nav = ["About", "Services", "Projects", "Contact"];
const wrap = "mx-auto max-w-6xl px-6 py-24";
const h2 = "text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]";
const btn = "inline-block rounded-full bg-orange-600 px-7 py-3 font-semibold text-white hover:bg-orange-500";

function Photo({ className }) {
  return me.photo
    ? <img src={me.photo} alt={me.name} className={`object-cover ${className}`} />
    : <div className={`grid place-items-center bg-gradient-to-b from-orange-500 to-red-950 text-white/70 ${className}`}>Your photo</div>;
}

export default function Home() {
  return (
    <main className="overflow-x-clip">

      {/* HEADER */}
      <header className="fixed inset-x-0 top-0 z-10 bg-black/40 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#" className="font-bold">{me.name}</a>

          <div className="hidden gap-8 text-sm md:flex">
            {nav.map(n => (
              <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>
            ))}
          </div>

          <a href="#contact" className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-black">
            Get in touch
          </a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-orange-500 via-red-700 to-[#1a0806]">
        <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-8 px-6 pt-28 md:grid-cols-[1fr_1.1fr_.8fr]">

          <div className="self-center">
            <p className="mb-3">Hey, I’m a</p>

            <h1 className="text-6xl font-extrabold leading-none tracking-tighter md:text-7xl">
              {me.role[0]}<br />{me.role[1]}
            </h1>
          </div>

          {/* SMALLER ROUND PHOTO */}
          <Photo className="mx-auto h-64 w-64 rounded-full md:h-80 md:w-80" />

          <div className="self-center pb-10">
            <h2 className="text-2xl font-semibold">
              Great technology should feel effortless.
            </h2>

            <p className="mt-3 text-white/75">
              {skills.join(", ")}.
            </p>
          </div>

        </div>
      </section>

      {/* SKILLS ANIMATION */}
      <div className="overflow-hidden border-y border-white/10 py-5">
        <div className="flex w-max animate-[slide_20s_linear_infinite]">
          {[...skills, ...skills, ...skills, ...skills].map((s, i) => (
            <span key={i} className="px-8 text-xl font-semibold text-white/60">
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT SECTION */}
      <section id="about" className={`${wrap} grid items-center gap-12 md:grid-cols-2`}>
        <div>
          <p className="mb-4 text-orange-500">About me</p>

          <h2 className={h2}>
            Developer.<br />
            Problem solver.<br />
            Technical partner.
          </h2>

          <p className="mt-6 max-w-md text-white/60">
            I turn ideas into clear, useful digital products and help people find them.
          </p>
        </div>

        <Photo className="h-96 w-full rounded-3xl" />
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className={wrap}>
        <h2 className={h2}>What I can do for you</h2>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map(s => (
            <div
              key={s}
              className="flex h-72 flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-orange-950/30 p-6 transition hover:border-orange-500"
            >
              <span className="self-end text-3xl text-orange-500">&lt;/&gt;</span>

              <h3 className="text-2xl font-semibold">{s}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className={wrap}>
        <h2 className={`${h2} text-center`}>
          Ideas in motion.<br />
          Products with purpose.
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {projects.map((p, i) => (
            <a
              key={p.title}
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${p.title}`}
              className="block cursor-pointer group"
            >
              <article
                className={`transition duration-300 group-hover:scale-105 ${
                  i === 1 ? "" : i ? "md:rotate-3" : "md:-rotate-3"
                }`}
              >
                <div className={`rounded-2xl p-5 ${p.color}`}>
                  <div className="h-40 rounded-lg bg-[#14100f] p-4">
                    <div className="h-2 w-1/3 rounded bg-white/30" />

                    <div className="mt-5 grid grid-cols-3 gap-2">
                      {[1, 2, 3].map(n => (
                        <div key={n} className="h-20 rounded bg-white/10" />
                      ))}
                    </div>
                  </div>
                </div>

                <h3 className="mt-4 text-xl font-semibold transition group-hover:text-orange-500">
                  {p.title}
                </h3>

                <p className="text-white/60">
                  {p.text}
                </p>
              </article>
            </a>
          ))}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className={`${wrap} grid gap-12 md:grid-cols-2`}>
        <div>
          <h2 className={h2}>
            Good questions.<br />
            Honest answers.
          </h2>

          <a href="#contact" className={`${btn} mt-8`}>
            Ask me anything
          </a>
        </div>

        <div>
          {faqs.map(([q, a]) => (
            <details key={q} className="border-b border-white/15 py-5">
              <summary className="cursor-pointer font-medium">
                {q}
              </summary>

              <p className="mt-3 text-white/60">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className={`${wrap} text-center`}>
        <h2 className={h2}>
          Let’s make your<br />
          next move matter.
        </h2>

        <a href={`mailto:${me.email}`} className={`${btn} mt-8`}>
          Start a conversation
        </a>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 pt-12 text-center">
        <p className="text-white/60">{me.email}</p>

        <p className="mt-6 text-[14vw] font-extrabold italic leading-none tracking-tighter text-orange-600">
          {me.name}
        </p>
      </footer>

    </main>
  );
}
