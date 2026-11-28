import type { CountryEditorial } from './types'
import { japan, india } from './asia'
import { italy, netherlands } from './europe'
import { morocco, turkey } from './mena'
import { mexico, peru } from './americas'

export const editorials: CountryEditorial[] = [japan, italy, morocco, mexico, india, peru, turkey, netherlands]
const byCode = new Map(editorials.map((e) => [e.code, e]))
export const getEditorial = (code?: string) => (code ? byCode.get(code) : undefined)
export type { CountryEditorial } from './types'
