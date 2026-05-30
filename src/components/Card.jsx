import { Link } from 'react-router-dom'

const Card = ({ character }) => {
  const { id, name, status, species, image } = character

  const statusColors = {
    Alive: 'bg-green-500',
    Dead: 'bg-red-500',
    unknown: 'bg-gray-500',
  }

  return (
    <Link
      to={`/character/${id}`}
      className="block overflow-hidden rounded-2xl border border-gray-200 bg-white transition-colors duration-200 hover:border-green-300 dark:border-gray-700 dark:bg-gray-900"
    >
      <img
        className="h-56 w-full object-cover sm:h-64"
        src={image}
        alt={name}
        loading="lazy"
      />

      <div className="p-5">
        <div className="mb-3 flex items-center justify-between">
          <h5 className="text-lg font-semibold text-gray-900 dark:text-white">{name}</h5>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold text-white ${statusColors[status] || statusColors.unknown}`}>
            {status}
          </span>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          <span className="font-medium text-gray-800 dark:text-gray-200">Especie:</span> {species}
        </p>
      </div>
    </Link>
  )
}

export default Card
