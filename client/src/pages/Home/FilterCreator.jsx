import MainLayout from "../../components/layout/MainLayout";
import VideoCard from "../../components/cards/VideoCard";

import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function FilterCreators() {
  const { category } = useParams();

  // Stores creators fetched from MongoDB
  const [creators, setCreators] = useState([]);

  // Search and filter states
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [priceFilter, setPriceFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");

  // Loading and error states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all creators from backend
  useEffect(() => {
    const fetchCreators = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          "http://localhost:5050/api/creators"
        );

        // Backend can return either:
        // { creators: [...] }
        // or directly [...]
        const creatorData =
          response.data.creators || response.data;

        setCreators(creatorData);
      } catch (error) {
        console.error("Error fetching creators:", error);
        setError("Unable to load creators.");
      } finally {
        setLoading(false);
      }
    };

    fetchCreators();
  }, []);

  // Create a unique list of cities for the location filter
  const locations = [
    ...new Set(
      creators
        .map((creator) => creator.city)
        .filter(Boolean)
    ),
  ];

  // Normalize category so values like:
  // "wall-painter", "Wall Painter" and "wall_painter"
  // can be compared more easily.
  const normalizeText = (text = "") => {
    return text
      .toLowerCase()
      .replace(/[-_]/g, " ")
      .trim();
  };

  // Apply category, search, price and location filters
  const getFilteredCreators = () => {
    return creators
      .filter((creator) => {
        const creatorProfession = normalizeText(
          creator.profession
        );

        const selectedCategory = normalizeText(category);

        const creatorName = normalizeText(
          creator.name
        );

        const searchText = normalizeText(search);

        // Check category
        const matchesCategory =
          !selectedCategory ||
          creatorProfession.includes(selectedCategory);

        // Check search by creator name
        const matchesSearch =
          creatorName.includes(searchText);

        // Check price
        let matchesPrice = true;

        if (priceFilter === "low") {
          matchesPrice = Number(creator.price) < 5000;
        }

        if (priceFilter === "medium") {
          matchesPrice =
            Number(creator.price) >= 5000 &&
            Number(creator.price) <= 10000;
        }

        if (priceFilter === "high") {
          matchesPrice = Number(creator.price) > 10000;
        }

        // Check location
        const matchesLocation =
          locationFilter === "all" ||
          normalizeText(creator.city) ===
            normalizeText(locationFilter);

        return (
          matchesCategory &&
          matchesSearch &&
          matchesPrice &&
          matchesLocation
        );
      })
      .sort((a, b) => {
        // Sort by rating
        if (sort === "rating") {
          return (
            Number(b.rating || 0) -
            Number(a.rating || 0)
          );
        }

        // Sort by lowest price
        if (sort === "price-low") {
          return (
            Number(a.price || 0) -
            Number(b.price || 0)
          );
        }

        // Sort by highest price
        if (sort === "price-high") {
          return (
            Number(b.price || 0) -
            Number(a.price || 0)
          );
        }

        // Default order from backend
        return 0;
      });
  };

  // Get final filtered creators
  const filteredCreators = getFilteredCreators();

  // Clear only search text
  const clearSearch = () => {
    setSearch("");
  };

  // Reset all filters
  const resetFilters = () => {
    setSearch("");
    setPriceFilter("all");
    setLocationFilter("all");
    setSort("default");
  };

  return (
    <MainLayout>
      <section className="bg-gray-100 min-h-screen py-16 px-6">
        <div className="max-w-7xl mx-auto">

          {/* Back button */}
          <Link
            to="/"
            className="inline-block mb-6 text-blue-600 hover:underline"
          >
            ← Back to Home
          </Link>

          {/* Page heading */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              {category
                ? `${category
                    .replace(/[-_]/g, " ")
                    .replace(/\b\w/g, (char) =>
                      char.toUpperCase()
                    )} Creators`
                : "Creators"}
            </h1>

            <p className="text-gray-600 mt-2">
              Discover skilled professionals and
              explore their work.
            </p>
          </div>

          {/* Search and filter section */}
          <div className="bg-white rounded-xl shadow-sm p-5 mb-10">

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

              {/* Search */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search creator..."
                  value={search}
                  onChange={(e) =>
                    setSearch(e.target.value)
                  }
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-10 outline-none focus:ring-2 focus:ring-blue-500"
                />

                {search && (
                  <button
                    onClick={clearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-black"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Sort */}
              <select
                value={sort}
                onChange={(e) =>
                  setSort(e.target.value)
                }
                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="default">
                  Sort By
                </option>

                <option value="rating">
                  Highest Rating
                </option>

                <option value="price-low">
                  Price: Low to High
                </option>

                <option value="price-high">
                  Price: High to Low
                </option>
              </select>

              {/* Price filter */}
              <select
                value={priceFilter}
                onChange={(e) =>
                  setPriceFilter(e.target.value)
                }
                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">
                  All Prices
                </option>

                <option value="low">
                  Below ₹5,000
                </option>

                <option value="medium">
                  ₹5,000 - ₹10,000
                </option>

                <option value="high">
                  Above ₹10,000
                </option>
              </select>

              {/* Location filter */}
              <select
                value={locationFilter}
                onChange={(e) =>
                  setLocationFilter(e.target.value)
                }
                className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">
                  All Locations
                </option>

                {locations.map((location) => (
                  <option
                    key={location}
                    value={location}
                  >
                    {location}
                  </option>
                ))}
              </select>
            </div>

            {/* Reset filters button */}
            <div className="mt-4 flex justify-end">
              <button
                onClick={resetFilters}
                className="px-5 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-700 transition"
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* Loading state */}
          {loading && (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg">
                Loading creators...
              </p>
            </div>
          )}

          {/* Error state */}
          {!loading && error && (
            <div className="text-center py-16">
              <p className="text-red-500 text-lg">
                {error}
              </p>
            </div>
          )}

          {/* Creator cards */}
          {!loading &&
            !error &&
            filteredCreators.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {filteredCreators.map((creator) => (
                  <VideoCard
                    key={creator._id || creator.id}
                    _id={creator._id || creator.id}
                    name={creator.name}
                    profession={creator.profession}
                    city={creator.city}
                    rating={creator.rating}
                    price={creator.price}

                    // Backend profileImage is an object:
                    // { url, publicId }
                    // Dummy data may have it as a string.
                    image={
                      creator.profileImage?.url ||
                      creator.profileImage
                    }

                    // This is the important part:
                    // actual uploaded Works from MongoDB
                    // are passed to VideoCard.
                    works={creator.works}
                  />
                ))}

              </div>
            )}

          {/* No creators found */}
          {!loading &&
            !error &&
            filteredCreators.length === 0 && (
              <div className="text-center py-20">

                <h2 className="text-2xl font-semibold text-gray-800">
                  No creators found
                </h2>

                <p className="text-gray-500 mt-2">
                  Try changing your search or filters.
                </p>

                <button
                  onClick={resetFilters}
                  className="mt-5 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Reset Filters
                </button>
              </div>
            )}

        </div>
      </section>
    </MainLayout>
  );
}

export default FilterCreators;