import type { Access, FieldAccess, PayloadRequest } from 'payload'

/**
 * Three roles. "beheerder" = Jeremy, "eigenaar" = Kim, "medewerker" = staff who may keep the menu,
 * photos and news up to date but never see the e-mail addresses of newsletter readers.
 * Nothing is readable without logging in: the website reads through the server, not through this API.
 */
export type Rol = 'beheerder' | 'eigenaar' | 'medewerker'
const rol = (req: PayloadRequest) => (req.user as { rol?: Rol } | null)?.rol

export const ingelogd: Access = ({ req }) => Boolean(rol(req))
export const eigenaren: Access = ({ req }) => rol(req) === 'eigenaar' || rol(req) === 'beheerder'
export const beheerders: Access = ({ req }) => rol(req) === 'beheerder'
export const niemand: Access = () => false
export const isEigenaar = (req: PayloadRequest) => rol(req) === 'eigenaar' || rol(req) === 'beheerder'
export const isBeheerder = (req: PayloadRequest) => rol(req) === 'beheerder'
export const veldEigenaren: FieldAccess = ({ req }) => isEigenaar(req)
export const veldBeheerders: FieldAccess = ({ req }) => isBeheerder(req)

export const inhoud = { read: ingelogd, create: ingelogd, update: ingelogd, delete: ingelogd }
export const onderdeel = { read: ingelogd, readVersions: ingelogd, update: ingelogd }
