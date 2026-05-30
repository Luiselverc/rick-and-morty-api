import { CHARACTERS_URL, getCharacterUrl } from '../constants/api'

/**
 * Fetch characters list from the Rick & Morty API.
 * Returns the parsed JSON response (info + results) or throws on HTTP error.
 * @param {{page?: number, name?: string}} opts
 */
export async function fetchCharacters({ page = 1, name = '' } = {}) {
  const params = new URLSearchParams({ page })
  if (name && name.trim()) params.append('name', name.trim())

  const res = await fetch(`${CHARACTERS_URL}?${params.toString()}`)

  if (res.status === 404) {
    const err = new Error('Not Found')
    err.code = 404
    throw err
  }

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`)
  }

  return res.json()
}

/**
 * Fetch a single character by id.
 * Returns the parsed JSON character object or throws on HTTP error.
 * @param {string|number} id
 */
export async function fetchCharacter(id) {
  const res = await fetch(getCharacterUrl(id))

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`)
  }

  return res.json()
}
