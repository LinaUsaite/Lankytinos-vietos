import fallbackImage from '../assets/hero.png'

function Card({ place }) {
  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <img
        src={place.image_url || fallbackImage}
        alt={place.name}
        className="h-44 w-full object-cover"
        onError={(event) => {
          event.currentTarget.src = fallbackImage
        }}
      />

      <div className="grid gap-3 p-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{place.city_name}</p>
          <h2 className="text-xl font-bold text-slate-950">{place.name}</h2>
        </div>

        <p className="text-sm leading-6 text-slate-600">{place.description}</p>

        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
            {place.type}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
            {place.rating}/5
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
            {place.is_free ? 'Nemokama' : 'Mokama'}
          </span>
        </div>

        {place.address && (
          <p className="text-sm text-slate-500">{place.address}</p>
        )}
      </div>
    </article>
  )
}

export default Card
