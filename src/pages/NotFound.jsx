import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="flex min-h-[calc(100vh-200px)] items-center justify-center bg-gray-50 px-4 py-20 dark:bg-gray-950 sm:px-6">
      <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-sm dark:border-gray-700 dark:bg-gray-900">
        <p className="text-6xl font-black text-green-600">404</p>
        <h1 className="mt-4 text-2xl font-semibold text-gray-900 dark:text-white">Página no encontrada</h1>
        <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">
          Parece que te perdiste en alguna dimensión desconocida.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center justify-center rounded-2xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
        >
          Regresar al inicio
        </Link>
      </div>
    </div>
  )
}

export default NotFound
