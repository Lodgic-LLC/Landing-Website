export const SITE_URL = 'https://www.lodgic-dev.com'
export const HOME_URL = `${SITE_URL}/`
export const SITE_NAME = 'Lodgic'
export const HOME_TITLE = 'Développeur d’applications mobiles à Toulouse'

// Jeton fourni par Google Search Console avec la méthode « Balise HTML ».
// Il reste côté serveur et n'est exposé que dans la balise meta de vérification.
export const GOOGLE_SITE_VERIFICATION =
  process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined

export const SITE_DESCRIPTION =
  "Yann, développeur web et mobile à Toulouse. Je crée des applications iOS et Android, des sites web et des logiciels sur mesure."
export const OWNER_NAME = 'Yann'
export const OWNER_TITLE = 'Développeur web et mobile indépendant'

export const CONTACT_EMAIL = 'contact@lodgic-dev.com'
export const CONTACT_PHONE = '+33643517157'
export const CONTACT_PHONE_DISPLAY = '06 43 51 71 57'

export const ADDRESS_LOCALITY = 'Toulouse'
export const ADDRESS_REGION = 'Occitanie'

// Wikidata entity QID (e.g. 'Q12345') : laisser vide tant que l'entité n'existe pas.
// Après création sur https://www.wikidata.org/wiki/Special:NewItem :
//   - P856 (official website)  → https://www.lodgic-dev.com
//   - P131 (located in)         → Q7880 (Toulouse)
//   - P452 (industry)           → Q638328 (software development)
//   - P17  (country)            → Q142 (France)
// Une fois l'entité publiée, mettre le QID ici (sans 'https://...', juste 'Qxxxx').
export const WIKIDATA_QID = ''

export const GOOGLE_BUSINESS_URL = 'https://www.google.com/maps?cid=14847157209249803450'

export const SOCIAL_PROFILES = [
  'https://github.com/lodgic-llc',
  'https://linkedin.com/company/lodgic-dev',
]
