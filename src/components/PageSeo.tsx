import LinkArrow from '@/components/LinkArrow'
import Image from 'next/image'
import Link from 'next/link'
import MobileDisclosure from '@/components/MobileDisclosure'
import Contact from '@/app/_sections/Contact'
import JsonLd, { filAriane, faq } from '@/components/JsonLd'
import type { PageService } from '@/content/pages-service'
import { SITE_URL } from '@/lib/site'
import { cadeauApplicationMobile, decisionsServices } from '@/content/choix-projet'

function Texte({ children }: { children: string }) {
  return <>
    {children.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
      part.startsWith('**')
        ? <strong key={index} className="font-semibold text-[#17232A]">{part.slice(2, -2)}</strong>
        : part
    )}
  </>
}

function ServiceHero({ hero }: { hero: PageService['hero'] }) {
  return <section className="service-hero section-space bg-[#F4F6F7]">
    <div className="container-site grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-20 lg:items-center">
      <div>
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 className="title-hero mt-4 max-w-3xl">{hero.title}</h1>
        <p className="mt-6 text-xl font-semibold">{hero.highlight}</p>
        <p className="mt-4 max-w-2xl text-[#59666E]"><Texte>{hero.description}</Texte></p>
        {hero.gift && <div className="service-gift service-gift-hero">
          <p className="service-gift-label">{cadeauApplicationMobile.label}</p>
          <p className="service-gift-title">{cadeauApplicationMobile.title}</p>
          <p className="service-gift-description">{cadeauApplicationMobile.description}</p>
        </div>}
        <Link href="/contact" className="btn-primary mt-7">Parlons de votre projet <LinkArrow direction="up-right" /></Link>
      </div>
      <aside className="border-l-2 border-[#DCE3E6] pl-7">
        <p className="font-heading text-xl">Repères pour votre projet</p>
        <ul className="mt-5 space-y-3 text-[#59666E]">
          {hero.badges.map((badge) => <li key={badge}>{badge}</li>)}
        </ul>
      </aside>
    </div>
  </section>
}

function ServiceExpertise({ expertise }: { expertise: PageService['expertise'] }) {
  return <section className="service-detail section-space">
    <div className="container-site">
      <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:gap-20">
        <div>
          <p className="eyebrow">{expertise.eyebrow}</p>
          <h2 className="title-section mt-4"><Texte>{expertise.heading}</Texte></h2>
        </div>
        <p className="self-end text-[#59666E]"><Texte>{expertise.intro}</Texte></p>
      </div>
      <div className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
        {expertise.cards.map((card) => <article key={card.title} className="border-t border-[#DCE3E6] pt-6">
          <h3 className="text-2xl">{card.title}</h3>
          <MobileDisclosure label="Voir le détail"><p className="mt-3 text-[#59666E]"><Texte>{card.body}</Texte></p>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-base text-[#59666E] marker:text-[#246B66]">
            {card.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
          </ul></MobileDisclosure>
        </article>)}
      </div>
      <div className="mt-14 rounded-lg bg-[#F4F6F7] p-7 md:p-10">
        <h3 className="text-2xl">Budget et périmètre</h3>
        <div className="mt-4 max-w-3xl space-y-4 text-[#59666E]">
          {expertise.closing.map((text) => <p key={text}><Texte>{text}</Texte></p>)}
        </div>
      </div>
    </div>
  </section>
}

function ProjectExample({ project }: { project: NonNullable<PageService['project']> }) {
  return <section className="pb-16 md:pb-24">
    <div className="container-site grid items-center gap-8 md:grid-cols-2 md:gap-16">
      <Link href={project.href} className="project-visual">
        <Image src={project.src} alt={'Interface de ' + project.name} width={1960} height={1069} sizes="(max-width:767px) 90vw, 48vw" className="h-auto w-full" />
      </Link>
      <div>
        <p className="eyebrow">Un exemple livré</p>
        <h2 className="title-section mt-3">{project.name}</h2>
        <p className="mt-4 text-[#59666E]">{project.text}</p>
        <Link href={project.href} className="text-link mt-5">Lire l’étude de cas <LinkArrow direction="right" /></Link>
      </div>
    </div>
  </section>
}

function ServiceQuestions({ faqs }: { faqs: PageService['faqs'] }) {
  return <section className="section-space bg-[#F4F6F7]">
    <div className="container-site grid gap-10 md:grid-cols-[.75fr_1.25fr] md:gap-20">
      <h2 className="title-section">Questions sur cette prestation.</h2>
      <div className="border-t border-[#DCE3E6]">
        {faqs.map((item) => <details key={item.question} className="group border-b border-[#DCE3E6] py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-semibold [&::-webkit-details-marker]:hidden">
            {item.question}
            <span aria-hidden className="text-2xl text-[#246B66] group-open:hidden">+</span>
            <span aria-hidden className="hidden text-2xl text-[#246B66] group-open:block">−</span>
          </summary>
          <p className="mt-3 text-base leading-relaxed text-[#59666E]">{item.answer}</p>
        </details>)}
      </div>
    </div>
  </section>
}

function OtherServices({ links }: { links: PageService['expertise']['crossLinks'] }) {
  return <nav className="container-site mb-16 border-t border-[#DCE3E6] pt-7" aria-label="Autres prestations">
    <p className="text-sm text-[#59666E]">Autres prestations</p>
    <div className="mt-3 flex flex-wrap gap-x-8 gap-y-3">
      {links.map((link) => <Link key={link.href} href={link.href} className="text-link text-base">{link.title}</Link>)}
    </div>
  </nav>
}

export default function PageSeo({ page }: { page: PageService }) {
  const url = SITE_URL + '/' + page.slug
  const decision = decisionsServices[page.slug]

  return <main className="service-page">
    <JsonLd data={filAriane([{ name: 'Accueil', url: SITE_URL }, { name: page.name, url }])} />
    <JsonLd data={faq(page.faqs)} />
    <ServiceHero hero={page.hero} />
    {decision && <section className="service-decision section-space"><div className="container-site"><div><p className="eyebrow">Avant de choisir</p><h2 className="title-section mt-4">Partir de votre besoin.</h2><p className="mt-5">{decision.besoin}</p><MobileDisclosure label="Comparer les options"><p className="mt-4">{decision.alternative}</p></MobileDisclosure></div><div><h3>La première version à cadrer</h3><p>{decision.premiereVersion}</p><h3>Ce qu’il faut aussi prévoir</h3><p>{decision.aPrevoir}</p><Link href="/preparer-son-projet" className="text-link mt-5">Préparer les informations utiles <LinkArrow /></Link></div></div></section>}
    {page.useCases && <section className="section-space border-t border-[#DCE3E6]" aria-labelledby="service-use-cases">
      <div className="container-site">
        <h2 id="service-use-cases" className="title-section">Exemples de première version</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-16">
          {page.useCases.map(({ title, description }) => <article key={title}>
            <h3 className="text-2xl">{title}</h3>
            <p className="mt-3 max-w-xl text-[#59666E]">{description}</p>
          </article>)}
        </div>
      </div>
    </section>}
    {page.project && <ProjectExample project={page.project} />}
    <ServiceExpertise expertise={page.expertise} />
    <ServiceQuestions faqs={page.faqs} />
    <Contact source={`service-${page.slug}`} />
    <OtherServices links={page.expertise.crossLinks} />
  </main>
}
