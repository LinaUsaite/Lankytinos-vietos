import { useEffect, useMemo, useState } from 'react'
import Card from './components/Card'
import FilterBar from './components/FilterBar'
import PageLayout from './components/PageLayout'

const API_URL = import.meta.env.VITE_API_URL

const emptyFilters = {
  search: '',
  city: '',
  type: '',
  is_free: '',
  rating_min: '',
}

function buildQuery(filters) {
  const params = new URLSearchParams()

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== '') {
      params.set(key, value)
    }
  })

  return params.toString()
}

function App() {
  const [places, setPlaces] = useState([])
  const [cities, setCities] = useState([])
  const [filters, setFilters] = useState(emptyFilters)
  const [appliedFilters, setAppliedFilters] = useState(emptyFilters)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const placeTypes = useMemo(
    () => [...new Set(places.map((place) => place.type))],
    [places],
  )

  useEffect(() => {
    fetch(`${API_URL}/cities`, {
      credentials: 'include',
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Nepavyko gauti miestu')
        }

        return res.json()
      })
      .then((data) => setCities(data))
      .catch((error) => setError(error.message))
  }, [])

  useEffect(() => {
    const query = buildQuery(appliedFilters)
    const url = query ? `${API_URL}/places?${query}` : `${API_URL}/places`

    fetch(url, {
      credentials: 'include',
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Nepavyko gauti vietu')
        }

        return res.json()
      })
      .then((data) => {
        setPlaces(data)
        setError('')
      })
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false))
  }, [appliedFilters])

  function handleFilterSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setAppliedFilters(filters)
  }

  function handleFilterReset() {
    setFilters(emptyFilters)
    setLoading(true)
    setAppliedFilters(emptyFilters)
  }

  return (
    <PageLayout
      title="Lankytinos vietos"
      subtitle="Filtruok vietas pagal miesta, tipa, kaina ir reitinga."
    >
      <FilterBar
        filters={filters}
        cities={cities}
        placeTypes={placeTypes}
        onChange={setFilters}
        onSubmit={handleFilterSubmit}
        onReset={handleFilterReset}
      />

      {loading && <p className="text-slate-600">Kraunama...</p>}

      {error && <p className="rounded-md bg-red-50 p-4 text-red-700">{error}</p>}

      {!loading && !error && places.length === 0 && (
        <p className="rounded-md bg-white p-4 text-slate-600 shadow-sm">
          Vietu pagal pasirinktus filtrus nerasta.
        </p>
      )}

      {!loading && !error && places.length > 0 && (
        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {places.map((place) => (
            <Card key={place.id} place={place} />
          ))}
        </section>
      )}
    </PageLayout>
  )
}

export default App
