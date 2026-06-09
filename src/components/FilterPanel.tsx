type Props = {
  rating: string;
  setRating: (value: string) => void;
  location: string;
  setLocation: (value: string) => void;
};

export default function FilterPanel({
  rating,
  setRating,
  location,
  setLocation,
}: Props) {
  return (
    <div className="flex flex-wrap gap-4 items-center">

      <div>
        <label className="font-semibold mr-2">
          Rating
        </label>

        <select
          value={rating}
          onChange={(e) =>
            setRating(e.target.value)
          }
          className="border p-2 rounded-lg"
        >
          <option value="">All</option>
          <option value="4">4+</option>
          <option value="4.5">4.5+</option>
        </select>
      </div>

      <div>
        <label className="font-semibold mr-2">
          Location
        </label>

        <select
          value={location}
          onChange={(e) =>
            setLocation(e.target.value)
          }
          className="border p-2 rounded-lg"
        >
          <option value="">All</option>
          <option value="Hyderabad">
            Hyderabad
          </option>
          <option value="Warangal">
            Warangal
          </option>
          <option value="Delhi">
            Delhi
          </option>
          <option value="Chennai">
            Chennai
          </option>
          <option value="Vellore">
            Vellore
          </option>
        </select>
      </div>

    </div>
  );
}