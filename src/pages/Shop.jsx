import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { HiOutlineSearch, HiOutlineAdjustments } from "react-icons/hi";
import ProductCard from "../components/ui/ProductCard";
import { products } from "../data/products";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

/**
 * Shop page with search, filters, and product grid
 */
export default function Shop() {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category") || "";
  const filterParam = searchParams.get("filter") || "";

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(categoryParam);
  const [sort, setSort] = useState("featured");
  const [priceRange, setPriceRange] = useState([0, 1500]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setCategory(categoryParam);
  }, [categoryParam]);

  const filtered = useMemo(() => {
    let result = [...products];

    if (category) result = result.filter((p) => p.category === category);
    if (filterParam === "sale")
      result = result.filter((p) => p.originalPrice > p.price);
    if (search)
      result = result.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    result = result.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    switch (sort) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }
    return result;
  }, [category, search, sort, priceRange, filterParam]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-2">
          {filterParam === "sale" ? (
            <>Flash <span className="gradient-text">Sale</span></>
          ) : (
            <>Our <span className="gradient-text">Shop</span></>
          )}
        </h1>
        <p className="text-zinc-500">
          {filtered.length} products found
        </p>
      </motion.div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-12 pr-4 py-3 glass rounded-xl text-white placeholder-zinc-500 outline-none focus:border-purple-500/30"
          />
        </div>
        <div className="flex flex-wrap gap-3 w-full sm:w-auto">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="flex-1 sm:flex-none min-w-0 px-4 py-3 glass rounded-xl text-sm text-white outline-none cursor-pointer"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-zinc-900">
                {opt.label}
              </option>
            ))}
          </select>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-3 glass rounded-xl text-white flex items-center gap-2 hover:bg-white/10 transition-colors"
          >
            <HiOutlineAdjustments className="w-5 h-5" />
            Filters
          </button>
        </div>
      </div>

      {/* Filters panel */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="glass rounded-2xl p-6 mb-8 grid sm:grid-cols-2 gap-6"
        >
          <div>
            <label className="text-sm text-zinc-400 mb-2 block">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 glass rounded-xl text-white text-sm outline-none"
            >
              <option value="" className="bg-zinc-900">All Categories</option>
              <option value="footwear" className="bg-zinc-900">Footwear</option>
              <option value="audio" className="bg-zinc-900">Audio</option>
              <option value="tech" className="bg-zinc-900">Technology</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-zinc-400 mb-2 block">
              Max Price: ${priceRange[1]}
            </label>
            <input
              type="range"
              min="0"
              max="1500"
              value={priceRange[1]}
              onChange={(e) =>
                setPriceRange([0, Number(e.target.value)])
              }
              className="w-full accent-purple-500"
            />
          </div>
        </motion.div>
      )}

      {/* Product grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-zinc-500 text-lg">No products found</p>
          <button
            onClick={() => {
              setSearch("");
              setCategory("");
              setPriceRange([0, 1500]);
            }}
            className="mt-4 text-purple-400 hover:text-purple-300 text-sm"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
