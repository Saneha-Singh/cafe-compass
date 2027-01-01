
import { SlidersHorizontal, Star } from 'lucide-react'

const moods = [
  { value: 'all', label: 'All moods' },
  { value: 'work', label: 'Work & Study' },
  { value: 'date', label: 'Coffee Date' },
  { value: 'aesthetic', label: 'Aesthetic' },
  { value: 'outdoor', label: 'Outdoor' },
  { value: 'alone', label: 'Me Time' },
  { value: 'hangout', label: 'Hangout' }
]

const ratings = [
  { value: 0, label: 'Any rating' },
  { value: 4, label: '4.0 and above' },
  { value: 4.5, label: '4.5 and above' },
  { value: 4.8, label: '4.8 and above' }
]

const prices = [
  { value: 'all', label: 'Any budget' },
  { value: '1', label: '₹ — Affordable' },
  { value: '2', label: '₹₹ — Moderate' },
  { value: '3', label: '₹₹₹ — Premium' },
  { value: '4', label: '₹₹₹₹ — Expensive' }
]

function FilterSidebar({
  filters,
  onFilterChange,
  onReset
}) {
  return (
    <aside className="bg-white rounded-2xl border border-latte/60 p-6 h-fit">

      {/* Sidebar Header */}
      <div className="flex items-center justify-between mb-6">

        <div className="flex items-center gap-2">
          <SlidersHorizontal size={20} />

          <h2 className="font-heading text-xl font-semibold">
            Filters
          </h2>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="text-caramel text-sm hover:underline"
        >
          Reset all
        </button>

      </div>

      {/* Mood Filter */}
      <div className="border-t border-latte/60 pt-5 pb-6">

        <h3 className="font-body font-semibold text-sm mb-4">
          What's your mood?
        </h3>

        <div className="flex flex-col gap-3">

          {moods.map((mood) => (
            <label
              key={mood.value}
              className="flex items-center gap-3 text-sm cursor-pointer"
            >

              <input
                type="radio"
                name="mood"
                checked={filters.mood === mood.value}
                onChange={() =>
                  onFilterChange('mood', mood.value)
                }
                className="accent-espresso w-4 h-4"
              />

              {mood.label}

            </label>
          ))}

        </div>

      </div>

      {/* Rating Filter */}
      <div className="border-t border-latte/60 pt-5 pb-6">

        <h3 className="font-body font-semibold text-sm mb-4 flex items-center gap-2">
          <Star size={16} className="text-caramel" />
          Minimum rating
        </h3>

        <div className="flex flex-col gap-3">

          {ratings.map((rating) => (
            <label
              key={rating.value}
              className="flex items-center gap-3 text-sm cursor-pointer"
            >

              <input
                type="radio"
                name="rating"
                checked={filters.rating === rating.value}
                onChange={() =>
                  onFilterChange('rating', rating.value)
                }
                className="accent-espresso w-4 h-4"
              />

              {rating.label}

            </label>
          ))}

        </div>

      </div>

      {/* Budget Filter */}
      <div className="border-t border-latte/60 pt-5 pb-6">

        <h3 className="font-body font-semibold text-sm mb-4">
          Budget
        </h3>

        <div className="flex flex-col gap-3">

          {prices.map((price) => (
            <label
              key={price.value}
              className="flex items-center gap-3 text-sm cursor-pointer"
            >

              <input
                type="radio"
                name="price"
                checked={filters.priceLevel === price.value}
                onChange={() =>
                  onFilterChange('priceLevel', price.value)
                }
                className="accent-espresso w-4 h-4"
              />

              {price.label}

            </label>
          ))}

        </div>

      </div>

      {/* Distance Filter */}
      <div className="border-t border-latte/60 pt-5 pb-6">

        <div className="flex justify-between items-center mb-4">

          <label
            htmlFor="distance"
            className="font-semibold text-sm"
          >
            Maximum distance
          </label>

          <span className="text-caramel text-sm font-medium">
            {filters.distance} km
          </span>

        </div>

        <input
          id="distance"
          type="range"
          min="1"
          max="20"
          step="1"
          value={filters.distance}
          onChange={(event) =>
            onFilterChange(
              'distance',
              Number(event.target.value)
            )
          }
          className="w-full accent-espresso cursor-pointer"
        />

        <div className="flex justify-between text-xs text-espresso/50 mt-2">
          <span>1 km</span>
          <span>20 km</span>
        </div>

      </div>

      {/* Open Now Filter */}
      <div className="border-t border-latte/60 pt-5">

        <label className="flex items-center justify-between cursor-pointer">

          <div>
            <p className="font-semibold text-sm">
              Open now
            </p>

            <p className="text-xs text-espresso/50 mt-1">
              Only show open cafés
            </p>
          </div>

          <input
            type="checkbox"
            checked={filters.openNow}
            onChange={(event) =>
              onFilterChange(
                'openNow',
                event.target.checked
              )
            }
            className="w-5 h-5 accent-espresso"
          />

        </label>

      </div>

    </aside>
  )
}

export default FilterSidebar
