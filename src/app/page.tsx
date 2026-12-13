import React from 'react'
import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import Hero from '@/app/_sections/Accueil'
import ConseilsSection from '@/components/ConseilsSection'
import JsonLd from '@/components/JsonLd'
import ScrollReveal from '@/components/ScrollReveal'
import { accueilPromesse } from '@/content/choix-projet'
import { HOME_TITLE, HOME_URL, SITE_NAME } from '@/lib/site'

const About = dynamic(() => import('@/app/_sections/APropos'))
const Services = dynamic(() => import('@/app/_sections/Services'))
const Method = dynamic(() => import('@/app/_sections/Methode'))
const SuccessStories = dynamic(() => import('@/app/_sections/Realisations'))
const Budget = dynamic(() => import('@/app/_sections/Budget'))
const Questions = dynamic(() => import('@/app/_sections/Questions'))
const Contact = dynamic(() => import('@/app/_sections/Contact'))

const seoTitle = `${HOME_TITLE} | ${SITE_NAME}`
const { seoDescription } = accueilPromesse

export const metadata: Metadata = {
  title: { absolute: seoTitle },
  description: seoDescription,
  alternates: {
    canonical: HOME_URL,
  },
  openGraph: {
    title: seoTitle,
    description: seoDescription,
    url: HOME_URL,
    siteName: SITE_NAME,
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: seoTitle,
    description: seoDescription,
  },
}

export default function Home() {
  const homeSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${HOME_URL}#webpage`,
    url: HOME_URL,
    name: HOME_TITLE,
    description: metadata.description,
    isPartOf: { '@id': `${HOME_URL}#website` },
    about: { '@id': `${HOME_URL}#organization` },
    mainEntity: { '@id': `${HOME_URL}#person` },
    inLanguage: 'fr-FR',
  }

  return (
    <>
      <JsonLd id="home-structured-data" data={homeSchema} />
      <ScrollReveal />
      <main className="home-page">
          <Hero />

        {/* 1) Ce que j'ai livré : les preuves d'abord */}
          <SuccessStories />

        {/* 2) Ce que je fais */}
          <Services />

        {/* 3) Qui je suis */}
          <About fond="blanc" />

        {/* 4) Comment ça se passe */}
          <Method />

          <Budget />
          <ConseilsSection />
          <Questions />

        {/* 5) Contact */}
          <Contact fond="blanc" />
      </main>
    </>
  )
}
