import LinkArrow from '@/components/LinkArrow'
import { HOME_TITLE } from '@/lib/site'
import Image from 'next/image'
import Link from 'next/link'
import { accueilPromesse } from '@/content/choix-projet'

export default function Hero() {
  return <section className="home-hero" aria-labelledby="hero-title">
    <div className="container-site hero-layout">
      <div className="hero-copy">
        <p className="mb-5 text-base font-semibold text-[#246B66]">Yann · Développeur freelance</p>
        <h1 id="hero-title" className="title-hero max-w-[18ch]">{HOME_TITLE}</h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#59666E] md:text-xl">{accueilPromesse.description}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5">
          <Link href="/contact" className="btn-primary">Parlons de votre projet <LinkArrow direction="up-right" /></Link>
          <Link href="/developpement-application-mobile-toulouse" className="text-link text-base">Créer une application iOS ou Android</Link>
        </div>
        <p className="hero-reassurance">{accueilPromesse.reassurance}</p>
      </div>

      <figure className="hero-showcase min-w-0">
        <Link href="/projets/alliance-travaux" className="hero-showcase-link" aria-label="Découvrir le projet Alliance-TRAVAUX">
          <Image src="/projets/alliance-travaux/at_accueil.jpg" alt="Page d’accueil du site Alliance-TRAVAUX sur ordinateur" width={1960} height={1069} sizes="(max-width: 767px) 90vw, 52vw" className="hero-showcase-desktop" />
          <span className="hero-showcase-phone" aria-hidden="true">
            <Image src="/projets/alliance-travaux/at_mobile_accueil.jpg" alt="" width={780} height={1688} sizes="(max-width: 767px) 28vw, 160px" className="w-full" />
          </span>
        </Link>
        <figcaption className="hero-showcase-caption text-sm text-[#59666E]"><strong className="font-semibold text-[#17232A]">Alliance-TRAVAUX</strong>, site web pour un collectif d’artisans à Toulouse.</figcaption>
      </figure>
    </div>
  </section>
}
