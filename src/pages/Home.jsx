import { Fragment, useEffect, useState } from 'react'
import Card from '../components/Card'
import Loader from '../components/Loader'
import { CHARACTERS_URL } from '../constants/api'

const Home = () => {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [pagination, setPagination] = useState({ pages: 1, count: 0, next: null, prev: null })

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError(null)

      try {
        const params = new URLSearchParams({ page: currentPage })
        if (searchTerm.trim()) params.append('name', searchTerm.trim())

        const data = await fetch(`${CHARACTERS_URL}?${params.toString()}`)

        if (data.status === 404) {
          setCharacters([])
          setPagination({ pages: 0, count: 0, next: null, prev: null })
          return
        }

        if (!data.ok) {
          throw new Error(`Error ${data.status}: no se pudieron obtener los personajes`)
        }

        const response = await data.json()
        setCharacters(response.results)
        setPagination(response.info)
      } catch (err) {
        setError(err.message || 'Ocurrió un error al cargar los personajes')
        setCharacters([])
      } finally {
        setLoading(false)
      }
    }

    fetchData().catch(console.error)
  }, [currentPage, searchTerm])

  const handleSearch = (event) => {
    event.preventDefault()
    setCurrentPage(1)
    setSearchTerm(event.target.elements.search.value)
  }

  const handleSearchInput = (event) => {
    if (event.target.value === '') {
      setSearchTerm('')
      setCurrentPage(1)
    }
  }

  return (
    <Fragment>
      <section className="bg-gray-950 px-4 py-16 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            The Rick and Morty API
          </h1>
          <p className="mt-4 text-base text-gray-300 sm:text-lg">
            Explora los personajes del universo Rick and Morty.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <form onSubmit={handleSearch} className="mx-auto mb-10 max-w-xl">
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              name="search"
              placeholder="Buscar personaje por nombre..."
              defaultValue={searchTerm}
              onChange={handleSearchInput}
              className="flex-1 rounded-2xl border border-gray-300 bg-white px-4 py-3 text-gray-900 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/20 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
            />
            <button
              type="submit"
              className="rounded-2xl bg-green-600 px-6 py-3 text-white transition-colors hover:bg-green-700"
            >
              Buscar
            </button>
          </div>
        </form>

        {loading && <Loader />}

        {!loading && error && (
          <div className="rounded-xl border border-red-300 bg-red-50 p-6 text-center dark:border-red-800 dark:bg-red-900/30">
            <p className="font-medium text-red-700 dark:text-red-300">{error}</p>
          </div>
        )}

        {!loading && !error && characters.length === 0 && currentPage === MAX_PAGES && !searchTerm.trim() && (
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-10 text-center dark:border-gray-700 dark:bg-gray-800">
            <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
              No hay más personajes disponibles.
            </p>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Llegaste a la página extra de fin de resultados.
            </p>
            <button
              type="button"
              onClick={() => setCurrentPage(MAX_PAGES - 1)}
              className="mt-6 rounded-2xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
            >
              Volver a la página anterior
            </button>
          </div>
        )}

        {!loading && !error && characters.length === 0 && (currentPage !== MAX_PAGES || searchTerm.trim()) && (
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-10 text-center dark:border-gray-700 dark:bg-gray-800">
            <p className="text-lg text-gray-600 dark:text-gray-300">
              No se encontraron personajes con ese nombre.
            </p>
          </div>
        )}

        {!loading && !error && characters.length > 0 && (
          <>
            <p className="mb-6 text-center text-sm text-gray-500 dark:text-gray-400">
              Mostrando {characters.length} de {pagination.count} personajes — Página {currentPage} de {pagination.pages}
            </p>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {characters.map((character) => (
                <Card key={character.id} character={character} />
              ))}
            </div>

            {pagination.pages > 1 && (
              <div className="mt-12 flex items-center justify-center gap-4">
                <button
                  type="button"
                  disabled={!pagination.prev}
                  onClick={() => setCurrentPage((prev) => prev - 1)}
                  className="rounded-xl border border-gray-300 px-5 py-2.5 font-medium transition-all hover:border-green-500 hover:text-green-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-600"
                >
                  Anterior
                </button>

                <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  {currentPage} / {pagination.pages}
                </span>

                <button
                  type="button"
                  disabled={!pagination.next}
                  onClick={() => setCurrentPage((prev) => prev + 1)}
                  className="rounded-xl border border-gray-300 px-5 py-2.5 font-medium transition-all hover:border-green-500 hover:text-green-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-gray-600"
                >
                  Siguiente
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </Fragment>
  )
}

export default Home
