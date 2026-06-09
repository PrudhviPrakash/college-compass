import { useState } from "react";
import { colleges } from "../data/colleges";
import SearchBar from "../components/SearchBar";
import CollegeCard from "../components/CollegeCard";
import Navbar from "../components/Navbar";
import FilterPanel from "../components/FilterPanel";
import Footer from "../components/Footer";


export default function Colleges() {
  const [search, setSearch] = useState("");
  const [rating, setRating] = useState("");
  const [location, setLocation] = useState("");
  const [maxFees, setMaxFees] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  let filtered = colleges.filter((college) => {
    const matchesSearch = college.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesRating =
      rating === "" ||
      college.rating >= Number(rating);

    const matchesLocation =
      location === "" ||
      college.location === location;

    const matchesFees =
      maxFees === "" ||
      college.fees <= Number(maxFees);

    return (
      matchesSearch &&
      matchesRating &&
      matchesLocation &&
      matchesFees
    );
  });

  if (sortBy === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  if (sortBy === "placement") {
    filtered.sort(
      (a, b) => b.placement - a.placement
    );
  }

  if (sortBy === "feesLow") {
    filtered.sort((a, b) => a.fees - b.fees);
  }

  if (sortBy === "feesHigh") {
    filtered.sort((a, b) => b.fees - a.fees);
  }

  return (
    <>
      <Navbar />

      <div
        className={`min-h-screen ${
          darkMode
            ? "bg-gray-900 text-white"
            : "bg-gray-100 text-black"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 pt-4 flex justify-end">
          <button
            onClick={() =>
              setDarkMode(!darkMode)
            }
            className={`px-4 py-2 rounded-lg font-semibold ${
              darkMode
                ? "bg-yellow-500 text-black"
                : "bg-black text-white"
            }`}
          >
            {darkMode
              ? "☀ Light Mode"
              : "🌙 Dark Mode"}
          </button>
        </div>

        <div className="bg-blue-600 text-white py-16 px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">
            College Compass
          </h1>

          <p className="text-xl">
            Discover, Compare and Choose the Best College
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8">
          <div
            className={`rounded-xl shadow-md p-6 mb-8 ${
              darkMode
                ? "bg-gray-800 text-white"
                : "bg-white"
            }`}
          >
            <SearchBar
              search={search}
              setSearch={setSearch}
            />

            <div className="mt-4">
              <FilterPanel
                rating={rating}
                setRating={setRating}
                location={location}
                setLocation={setLocation}
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-4">
              <div>
                <label className="font-semibold mr-2">
                  Max Fees
                </label>

                <select
                  value={maxFees}
                  onChange={(e) =>
                    setMaxFees(e.target.value)
                  }
                  className="border p-2 rounded-lg text-black"
                >
                  <option value="">
                    All Fees
                  </option>
                  <option value="100000">
                    Under ₹1 Lakh
                  </option>
                  <option value="200000">
                    Under ₹2 Lakhs
                  </option>
                  <option value="300000">
                    Under ₹3 Lakhs
                  </option>
                  <option value="500000">
                    Under ₹5 Lakhs
                  </option>
                </select>
              </div>

              <div>
                <label className="font-semibold mr-2">
                  Sort By
                </label>

                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value)
                  }
                  className="border p-2 rounded-lg text-black"
                >
                  <option value="">
                    Default
                  </option>

                  <option value="rating">
                    Rating High → Low
                  </option>

                  <option value="placement">
                    Placement High → Low
                  </option>

                  <option value="feesLow">
                    Fees Low → High
                  </option>

                  <option value="feesHigh">
                    Fees High → Low
                  </option>
                </select>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-6">
            Colleges Found: {filtered.length}
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((college) => (
              <CollegeCard
                key={college.id}
                college={college}
              />
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}