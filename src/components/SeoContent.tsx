import React from 'react';
import Link from 'next/link';
import { INITIAL_SERVICES, INITIAL_PROJECTS } from '@/lib/seedData';

/**
 * Plain, always-visible text sections rendered in the server HTML.
 * No animations or initial opacity, so search engines read the full content on first crawl.
 */

const sectionCls =
  'border-t border-sky-100 bg-white py-14 transition-colors dark:border-slate-800 dark:bg-[#080D1A] sm:py-16';
const wrapCls = 'mx-auto max-w-5xl px-4 sm:px-6 lg:px-8';
const eyebrowCls = 'font-mono text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400';
const h2Cls = 'mt-2 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white';
const h3Cls = 'font-display text-lg font-bold text-slate-900 dark:text-white';
const pCls = 'mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base';
const linkCls = 'font-semibold text-sky-600 underline-offset-2 hover:underline dark:text-sky-400';
const cardCls = 'rounded-2xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#0E1526]';

type Faq = { q: string; a: React.ReactNode };

function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="mt-6 space-y-4">
      {items.map((item) => (
        <div key={item.q} className={cardCls}>
          <h3 className={h3Cls}>{item.q}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.a}</p>
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ Home */

export function HomeSeoContent() {
  return (
    <section className={sectionCls} aria-labelledby="about-zora">
      <div className={wrapCls}>
        <span className={eyebrowCls}>About Zora Solutions</span>
        <h2 id="about-zora" className={h2Cls}>
          Software Development &amp; Web Design Company in Sri Lanka
        </h2>
        <p className={pCls}>
          Zora Solutions, part of Zora Group, is a software development and digital solutions company based in
          Sri Lanka. We build custom websites, web applications, e-commerce stores and business software for
          companies, clinics, salons, manufacturers, agencies and startups in Colombo, across Sri Lanka and
          overseas. Every project is handled directly by our founders, so you always speak to the people who
          design and write your code.
        </p>
        <p className={pCls}>
          Our main services are{' '}
          <Link href="/services" className={linkCls}>web development</Link>, online stores with PayHere and card
          payments, custom software such as booking, HR, payroll and staff management portals, UI/UX design, and
          monthly digital marketing and Google SEO packages. You can see real client work in our{' '}
          <Link href="/projects" className={linkCls}>project portfolio</Link>, read our{' '}
          <Link href="/process" className={linkCls}>3-phase delivery process</Link>, or get an instant itemised
          price in LKR with our{' '}
          <Link href="/estimate" className={linkCls}>website cost calculator</Link>.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {INITIAL_SERVICES.map((s) => (
            <div key={s.slug} className={cardCls}>
              <h3 className={h3Cls}>{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{s.description}</p>
              <p className="mt-2 font-mono text-xs text-sky-600 dark:text-sky-400">Typical timeline: {s.startingTimeline}</p>
            </div>
          ))}
        </div>

        <h2 className={`${h2Cls} mt-14`}>Frequently Asked Questions</h2>
        <FaqList
          items={[
            {
              q: 'What is Zora Solutions?',
              a: 'Zora Solutions (part of Zora Group) is a leading software company and digital engineering agency in Sri Lanka specializing in bespoke software architectures, custom web applications, e-commerce storefronts, and performance marketing.',
            },
            {
              q: 'What services does Zora Solutions software company provide?',
              a: 'Zora Solutions provides custom software engineering, full-stack Next.js web application development, multi-currency e-commerce platforms, UI/UX systems design, dedicated cloud hosting, and monthly digital marketing packages.',
            },
            {
              q: 'How can I contact Zora Solutions software company in Sri Lanka?',
              a: (
                <>
                  You can connect directly with founder Panduka Wijekoon via phone or WhatsApp at +94 777 321 165,
                  email zorasolution.official@gmail.com, or build an instant official PDF quotation on{' '}
                  <Link href="/estimate" className={linkCls}>https://solutions.zoragroup.lk/estimate</Link>.
                </>
              ),
            },
          ]}
        />
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Services */

export function ServicesSeoContent() {
  return (
    <section className={sectionCls} aria-labelledby="services-overview">
      <div className={wrapCls}>
        <span className={eyebrowCls}>Service Overview</span>
        <h2 id="services-overview" className={h2Cls}>
          Web, E-commerce &amp; Software Development Services in Sri Lanka
        </h2>
        <p className={pCls}>
          Zora Solutions offers five core services for businesses in Sri Lanka and abroad. Each one is delivered
          with a fixed scope, a clickable preview before coding starts, full source-code ownership and 30 days of
          free support after launch. See how this works on our{' '}
          <Link href="/process" className={linkCls}>delivery process</Link> page.
        </p>

        {INITIAL_SERVICES.map((s) => (
          <article key={s.slug} className="mt-10">
            <h2 className="font-display text-xl font-bold text-slate-900 sm:text-2xl dark:text-white">{s.title}</h2>
            <p className="mt-1 text-sm font-semibold text-sky-600 dark:text-sky-400">{s.tagline}</p>
            <p className={pCls}>{s.description}</p>
            <h3 className={`${h3Cls} mt-4 text-base`}>What you get</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
              {s.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              <strong>Technology:</strong> {s.techStackUsed.join(', ')}. <strong>Timeline:</strong>{' '}
              {s.startingTimeline}
              {s.packagePrice ? (
                <>
                  . <strong>Price:</strong> {s.packagePrice}
                </>
              ) : null}
              .
            </p>
          </article>
        ))}

        <p className={`${pCls} mt-10`}>
          Want to know the cost? Use the{' '}
          <Link href="/estimate" className={linkCls}>project price calculator</Link> for an instant quote in LKR,
          browse <Link href="/projects" className={linkCls}>websites and systems we have built</Link>, or{' '}
          <Link href="/contact" className={linkCls}>contact the founders directly</Link>.
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Projects */

export function ProjectsSeoContent() {
  return (
    <section className={sectionCls} aria-labelledby="case-studies">
      <div className={wrapCls}>
        <span className={eyebrowCls}>Case Studies</span>
        <h2 id="case-studies" className={h2Cls}>
          Websites &amp; Software Built by Zora Solutions
        </h2>
        <p className={pCls}>
          Below are real projects we have designed and built for clients in Sri Lanka and abroad, from manpower
          agency portals to salon booking websites. Each case study explains the client&apos;s problem and the
          solution we delivered. Learn more about our{' '}
          <Link href="/services" className={linkCls}>web and software development services</Link>.
        </p>

        {INITIAL_PROJECTS.map((p) => (
          <article key={p.slug} className={`${cardCls} mt-6`}>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{p.title}</h3>
            <p className="mt-1 font-mono text-xs text-sky-600 dark:text-sky-400">
              {p.category} · {p.clientName} · {p.completionDate}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{p.summary}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <strong>The challenge:</strong> {p.challenge}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <strong>Our solution:</strong> {p.solution}
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              <strong>Built with:</strong> {p.techStack.join(', ')}
            </p>
          </article>
        ))}

        <p className={`${pCls} mt-10`}>
          Have a similar project in mind? Get an instant estimate with our{' '}
          <Link href="/estimate" className={linkCls}>price calculator</Link> or{' '}
          <Link href="/contact" className={linkCls}>talk to us on WhatsApp</Link>.
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Estimate */

export function EstimateSeoContent() {
  return (
    <section className={sectionCls} aria-labelledby="pricing-guide">
      <div className={wrapCls}>
        <span className={eyebrowCls}>Pricing Guide</span>
        <h2 id="pricing-guide" className={h2Cls}>
          How Much Does a Website Cost in Sri Lanka?
        </h2>
        <p className={pCls}>
          The cost of a website or software system in Sri Lanka depends on what you need. The calculator above
          shows an itemised price in Sri Lankan Rupees (LKR) for your exact choices, and you can download it as an
          official PDF quotation to share with your team.
        </p>

        <h3 className={`${h3Cls} mt-8`}>What affects the price</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          <li>
            <strong>Type of project:</strong> a business website, an e-commerce store, or custom software such as a
            booking or staff management system.
          </li>
          <li>
            <strong>Number of pages and features:</strong> more pages, admin panels, user logins and integrations
            add development time.
          </li>
          <li>
            <strong>Payments:</strong> online stores can accept PayHere, Visa/Mastercard and cash on delivery.
          </li>
          <li>
            <strong>Hosting and domain:</strong> cloud hosting and third-party services are listed separately so you
            see exactly what you pay for.
          </li>
          <li>
            <strong>Marketing and SEO:</strong> optional monthly packages to bring customers to your new site.
          </li>
        </ul>

        <h2 className={`${h2Cls} mt-14`}>Quotation FAQ</h2>
        <FaqList
          items={[
            {
              q: 'Is the online quotation free?',
              a: 'Yes. The calculator is free to use and the PDF quotation does not commit you to anything.',
            },
            {
              q: 'Is the calculator price final?',
              a: (
                <>
                  It is a close estimate based on your selections. After a short call we confirm a fixed price and
                  scope of work before any development starts. You can{' '}
                  <Link href="/contact" className={linkCls}>contact us</Link> to discuss it.
                </>
              ),
            },
            {
              q: 'How long does a website take to build?',
              a: (
                <>
                  A business website usually takes 2 to 4 weeks, an online store 3 to 6 weeks, and custom software 4 to
                  10 weeks. See our <Link href="/process" className={linkCls}>delivery process</Link> and{' '}
                  <Link href="/services" className={linkCls}>services</Link> for details.
                </>
              ),
            },
            {
              q: 'Do I own the website code?',
              a: 'Yes. You get 100% ownership of the source code and design files, plus 30 days of free support after launch.',
            },
          ]}
        />
      </div>
    </section>
  );
}
