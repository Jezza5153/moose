import { APIError, type CollectionConfig, type Where } from 'payload'
import { eigenaren, isBeheerder, isEigenaar, type Rol } from '../toegang'

const nietDeBeheerder: Where = { rol: { not_equals: 'beheerder' } }

export const Gebruikers: CollectionConfig = {
  slug: 'gebruikers',
  labels: { singular: 'Gebruiker', plural: 'Gebruikers' },
  admin: { group: 'Zaak', useAsTitle: 'naam', defaultColumns: ['naam', 'email', 'rol'] },
  auth: {
    tokenExpiration: 60 * 60 * 24 * 14,
    maxLoginAttempts: 6,
    lockTime: 15 * 60 * 1000,
    cookies: { sameSite: 'Lax', secure: process.env.NODE_ENV === 'production' && !process.env.ONVEILIG_LOKAAL },
    forgotPassword: {
      generateEmailSubject: () => 'Nieuw wachtwoord voor de website van Lazy Louis',
      generateEmailHTML: (args) => {
        const url = `${args?.req?.payload.config.serverURL}/admin/reset/${args?.token}`
        return `<p>Hoi,</p><p>Via deze link kies je een nieuw wachtwoord:</p><p><a href="${url}">${url}</a></p><p>Heb je dit niet aangevraagd? Dan hoef je niets te doen.</p>`
      },
    },
  },
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: eigenaren,
    read: ({ req }) => isEigenaar(req) || (req.user ? { id: { equals: req.user.id } } : false),
    // An owner manages her own staff, but can never touch the administrator's account.
    update: ({ req }): boolean | Where => isBeheerder(req) || (isEigenaar(req) ? nietDeBeheerder : req.user ? { id: { equals: req.user.id } } : false),
    delete: ({ req }): boolean | Where => isBeheerder(req) || (isEigenaar(req) ? { and: [nietDeBeheerder, { id: { not_equals: req.user!.id } }] } : false),
    unlock: eigenaren,
  },
  hooks: {
    beforeOperation: [
      ({ operation, req, args }) => {
        // Without this, the first stranger to open /admin on an empty database could make themselves owner.
        if (operation === 'create' && !req.user && !req.context.zaaien) throw new APIError('Nieuwe gebruikers maakt een beheerder aan.', 403, undefined, true)
        return args
      },
    ],
    beforeChange: [
      ({ data, req, originalDoc }) => {
        if (req.context.zaaien) return data
        const nieuw = data.rol as Rol | undefined
        if (nieuw && nieuw !== originalDoc?.rol && !isBeheerder(req) && (nieuw === 'beheerder' || !isEigenaar(req)))
          throw new APIError('Deze rol mag je niet geven.', 403, undefined, true)
        return data
      },
    ],
  },
  fields: [
    { name: 'naam', type: 'text', label: 'Naam', required: true },
    { name: 'rol', type: 'select', label: 'Mag wat?', required: true, defaultValue: 'medewerker', saveToJWT: true,
      access: { update: ({ req }) => isEigenaar(req) },
      options: [
        { label: 'Beheerder (alles, voor Jeremy)', value: 'beheerder' },
        { label: 'Eigenaar (alles van de zaak)', value: 'eigenaar' },
        { label: 'Medewerker (kaart, foto’s, nieuws en agenda)', value: 'medewerker' },
      ] },
  ],
}
