import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Loader from '../components/Loader'
import { getCharacterUrl } from '../constants/api'

const CharacterDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError(null)

      try {
        const data = await fetch(getCharacterUrl(id))

        if (!data.ok) {
          throw new Error('Personaje no encontrado')
        }

        const response = await data.json()
        setCharacter(response)
      } catch (err) {
        setError(err.message || 'Error al cargar el personaje')
      } finally {
        setLoading(false)
      }
    }

    fetchData().catch(console.error)
  }, [id])

  const statusColors = {
    Alive: 'text-green-400 bg-green-400/10 border-green-400/30',
    Dead: 'text-red-400 bg-red-400/10 border-red-400/30',
    unknown: 'text-gray-400 bg-gray-400/10 border-gray-400/30',
  }

  if (loading) return <Loader message="Cargando personaje..." />

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center">
        <p className="mb-6 text-lg text-red-500">{error}</p>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="rounded-xl bg-green-500 px-6 py-3 font-semibold text-white transition-all hover:scale-105 hover:bg-green-600"
        >
          Volver al inicio
        </button>
      </div>
    )
  }

  const {
    name,
    status,
    species,
    type,
    gender,
    origin,
    location,
    image,
    created,
    episode,
  } = character

  const infoItems = [
    { label: 'ID', value: character.id },
    { label: 'Nombre', value: name },
    { label: 'Estado', value: status },
    { label: 'Especie', value: species },
    { label: 'Tipo', value: type || 'N/A' },
    { label: 'Género', value: gender },
    { label: 'Origen', value: origin.name },
    { label: 'Ubicación', value: location.name },
    { label: 'Episodios', value: episode.length },
    { label: 'Creado', value: new Date(created).toLocaleString('es-CO') },
  ]

  return (
    <div className="min-h-[calc(100vh-200px)] bg-gray-50 px-4 py-10 dark:bg-gray-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="mb-8 inline-flex items-center gap-2 rounded-2xl border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-800 transition-colors hover:border-green-500 hover:text-green-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
        >
          ← Volver al inicio
        </button>

        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-900">
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <img
                src={image}
                alt={name}
                className="h-full min-h-[320px] w-full object-cover"
              />
            </div>

            <div className="p-8 lg:col-span-3">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <h1 className="text-3xl font-semibold text-gray-900 dark:text-white">{name}</h1>
                <span
                  className={`rounded-full border px-4 py-1 text-sm font-semibold ${statusColors[status] || statusColors.unknown}`}
                >
                  {status}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {infoItems.map(({ label, value }) => (
                  <div key={label} className="rounded-2xl border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-950">
                    <p className="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                      {label}
                    </p>
                    <p className="mt-1 text-lg font-semibold text-gray-900 dark:text-white">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CharacterDetail
