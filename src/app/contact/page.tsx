import LinkArrow from '@/components/LinkArrow'
import Link from 'next/link'
import { buildSeoMetadata } from '@/lib/seo'
import JsonLd, { filAriane } from '@/components/JsonLd'
import SuiteContact from '@/components/SuiteContact'
import Formulaire, { FULL_FIELDS } from '@/components/Formulaire'
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_DISPLAY, SITE_URL } from '@/lib/site'

export const metadata = buildSeoMetadata({
  path: '/contact',
  title: 'Contacter Yann, développeur web et mobile à Toulouse',
  description: 'Décrivez votre projet de site web, application mobile ou logiciel métier. Yann, développeur web et mobile à Toulouse, vous répond directement.',
})

export default function Page() {
  return (
    <main className="contact-page section-space">
      <JsonLd data={filAriane([{ name: 'Accueil', url: SITE_URL }, { name: 'Contact', url: SITE_URL + '/contact' }])} />
      <div className="container-site contact-page-layout">
        <div className="contact-page-intro">
          <p className="eyebrow">Contact</p>
          <h1 className="title-hero mt-4">Décrivez-moi votre projet.</h1>
          <p className="mt-6 text-xl text-[#59666E]">Je suis Yann, développeur web et mobile à Toulouse. Pour un premier échange sur votre application ou votre site, indiquez qui va l’utiliser et ce que ces personnes doivent pouvoir faire.</p>
          <p className="mt-4 text-base text-[#59666E]">Vous avez déjà une maquette, un site ou une application ? Ajoutez un lien public si vous en avez un. Nous pourrons préciser les priorités et le budget à Toulouse sur rendez-vous ou en visio.</p>
          <Link href="/preparer-son-projet" className="text-link mt-5 text-base">Besoin d’aide pour décrire votre projet ? <LinkArrow /></Link>
        </div>
        <section className="contact-form-panel" aria-label="Formulaire de contact">
          <Formulaire source="page-contact" fields={FULL_FIELDS} submitLabel="Envoyer mon message" headingLevel="h2" />
        </section>
        <SuiteContact headingLevel="h2" mobileDisclosure />
        <dl className="contact-details">
          <div>
            <dt>E-mail</dt>
            <dd><a href={`mailto:${CONTACT_EMAIL}`} className="text-link">{CONTACT_EMAIL}</a></dd>
          </div>
          <div>
            <dt>Téléphone</dt>
            <dd><a href={`tel:${CONTACT_PHONE}`} className="text-link">{CONTACT_PHONE_DISPLAY}</a></dd>
          </div>
          <div>
            <dt>Localisation</dt>
            <dd>Toulouse, France</dd>
          </div>
        </dl>
      </div>
    </main>
  )
}
