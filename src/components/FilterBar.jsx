import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { CiSearch } from "react-icons/ci";

const Dropdown = ({ label, options }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative w-full">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-3 bg-gray-100 rounded-lg text-sm text-gray-700"
      >
        {label}
        <FiChevronDown
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute top-full mt-2 left-0 w-full bg-white rounded-lg shadow-lg border z-30">
          {options.map((item, i) => (
            <div
              key={i}
              className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 cursor-pointer"
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const FilterBar = () => {
  return (
    <div className="mt-12 w-full px-4 flex justify-center">
      <div
        className="
          bg-white rounded-2xl shadow-xl p-4
          w-full max-w-5xl
          grid grid-cols-1 gap-4
          sm:grid-cols-2
          lg:flex lg:items-end
        "
      >
        {/* Status */}
        <div className="flex flex-col lg:flex-1 px-2">
          <span className="text-sm text-left font-medium mb-1">Status</span>
          <Dropdown
            label="All Status"
            options={["For Sale", "For Rent", "Sold"]}
          />
        </div>

        <span className="hidden lg:block h-12 w-px bg-[#F4F4F4]" />

        {/* Labels */}
        <div className="flex flex-col lg:flex-1 px-2">
          <span className="text-sm text-left font-medium mb-1">Labels</span>
          <Dropdown
            label="All Labels"
            options={["Featured", "Hot", "New"]}
          />
        </div>

        <span className="hidden lg:block h-12 w-px bg-[#F4F4F4]" />

        {/* Types */}
        <div className="flex flex-col lg:flex-1 px-2">
          <span className="text-sm text-left font-medium mb-1">Types</span>
          <Dropdown
            label="All Types"
            options={["House", "Apartment", "Villa"]}
          />
        </div>

        <span className="hidden lg:block h-12 w-px bg-[#F4F4F4]" />

        {/* Advance */}
        <div className="flex flex-col lg:flex-1 px-2">
          <span className="text-sm text-left font-medium mb-1">Advance</span>
          <Dropdown
            label="Advance"
            options={["Price Range", "Bedrooms", "Bathrooms"]}
          />
        </div>

        {/* Search Button */}
        <div className="flex lg:flex-none px-2">
          <button
            className="
              w-full lg:w-auto
              bg-[#5856D6] hover:bg-indigo-700
              text-white px-6 py-3
              rounded-lg font-medium
              flex items-center justify-center gap-2
            "
          >
            Search
            <CiSearch className="text-xl" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
