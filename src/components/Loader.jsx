const Loader = ({ message = 'Cargando personajes...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
      <p className="mt-4 text-base text-gray-600 dark:text-gray-300">{message}</p>
    </div>
  )
}

export default Loader
