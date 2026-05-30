import { Link } from 'react-router-dom'

const Welcome = () => {
  return (
    <div className="min-h-[calc(100vh-200px)] bg-gray-50 px-4 py-16 dark:bg-gray-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-12">
        <h1 className="text-3xl font-semibold text-gray-900 dark:text-white sm:text-4xl">
          Bienvenido al universo de Rick and Morty
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base text-gray-600 dark:text-gray-300 sm:text-lg">
          Explora personajes, ubicaciones y episodios del multiverso de la serie.
        </p>

        <Link
          to="/"
          className="mt-10 inline-flex items-center justify-center rounded-2xl bg-green-600 px-8 py-3 text-base font-semibold text-white transition-colors hover:bg-green-700"
        >
          Comenzar exploración
        </Link>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {[
            { icon: '👽', title: 'Personajes', desc: 'Descubre todos los personajes' },
            { icon: '🌌', title: 'Dimensiones', desc: 'Explora el multiverso' },
            { icon: '📺', title: 'Episodios', desc: 'Revisa las aventuras' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="rounded-3xl border border-gray-200 bg-gray-50 p-5 text-left dark:border-gray-700 dark:bg-gray-950">
              <div className="text-3xl">{icon}</div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Welcome
