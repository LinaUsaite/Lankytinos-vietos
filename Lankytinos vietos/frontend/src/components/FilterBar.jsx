import Button from './Button'
import Input from './Input'
import Select from './Select'

function FilterBar({ filters, cities, placeTypes, onChange, onSubmit, onReset }) {
  function handleChange(event) {
    const { name, value } = event.target
    onChange({
      ...filters,
      [name]: value,
    })
  }

  return (
    <form
      className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
      onSubmit={onSubmit}
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Input
          id="search"
          name="search"
          label="Paieska"
          placeholder="Pvz. pilis"
          value={filters.search}
          onChange={handleChange}
        />

        <Select
          id="city"
          name="city"
          label="Miestas"
          value={filters.city}
          onChange={handleChange}
        >
          <option value="">Visi miestai</option>
          {cities.map((city) => (
            <option key={city.id} value={city.name}>
              {city.name}
            </option>
          ))}
        </Select>

        <Select
          id="type"
          name="type"
          label="Tipas"
          value={filters.type}
          onChange={handleChange}
        >
          <option value="">Visi tipai</option>
          {placeTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </Select>

        <Select
          id="is_free"
          name="is_free"
          label="Kaina"
          value={filters.is_free}
          onChange={handleChange}
        >
          <option value="">Visos</option>
          <option value="true">Nemokamos</option>
          <option value="false">Mokamos</option>
        </Select>

        <Input
          id="rating_min"
          name="rating_min"
          label="Min. reitingas"
          min="1"
          max="5"
          step="0.5"
          type="number"
          value={filters.rating_min}
          onChange={handleChange}
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <Button type="submit">Filtruoti</Button>
        <Button type="button" variant="secondary" onClick={onReset}>
          Isvalyti
        </Button>
      </div>
    </form>
  )
}

export default FilterBar
