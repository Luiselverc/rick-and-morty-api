const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="mt-auto border-t border-gray-200 bg-gray-100 py-8 dark:border-gray-800 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">
          Proyecto Rick and Morty API
        </p>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Programación Básica para Entornos Web
        </p>
        <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
          Universidad de Manizales
        </p>
        <p className="mt-3 text-xs text-gray-500 dark:text-gray-500">
          © {currentYear} — Todos los derechos reservados
        </p>
      </div>
    </footer>
  )
}

export default Footer
