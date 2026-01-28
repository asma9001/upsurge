import { useState, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination as SwiperPagination } from "swiper/modules";
import "swiper/css";

import AgentSearchBar from "./AgentSearchBar";
import { agents } from "../assets/assets";
import AgentCard from "./AgentCard";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const AgentFilter = () => {
    const [search, setSearch] = useState("");
    const [filters, setFilters] = useState({ position: "", designation: "", language: "" });
    const [currentPage, setCurrentPage] = useState(1);
    const swiperRef = useRef(null);

    // Filter agents
    const filteredAgents = agents.filter(agent => {
        const matchesSearch = agent.name.toLowerCase().includes(search.toLowerCase());
        const matchesPosition = !filters.position || agent.position === filters.position;
        const matchesDesignation = !filters.designation || agent.designation === filters.designation;
        const matchesLanguage = !filters.language || agent.language === filters.language;
        return matchesSearch && matchesPosition && matchesDesignation && matchesLanguage;
    });

    // Slides per view for pagination
    const slidesPerView = 4;
    const totalPages = Math.ceil(filteredAgents.length / slidesPerView);

    // Navigate to page
    const goToPage = (page) => {
        if (!swiperRef.current) return;
        if (page < 1 || page > totalPages) return; // prevent out of bounds
        swiperRef.current.slideTo((page - 1) * slidesPerView);
        setCurrentPage(page);
    };

    return (
   <section className="max-w-6xl mx-auto px-4 py-10">
  <AgentSearchBar search={search} setSearch={setSearch} filters={filters} setFilters={setFilters} />

  <div className="text-center mb-8 mt-11">
    <h2 className="text-3xl font-semibold">Meet Our Agents</h2>
    <p className="text-gray-500 text-sm max-w-xl mx-auto mt-2">
      Our team of experienced professionals is dedicated to helping you navigate the real estate market with confidence and ease.
    </p>
  </div>

  {filteredAgents.length > 0 ? (
    <>
      {/* Swiper */}
      <Swiper
        modules={[SwiperPagination]}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        spaceBetween={20}
        slidesPerView={slidesPerView}
        onSlideChange={() => {
          const newPage = Math.floor(swiperRef.current.activeIndex / slidesPerView) + 1;
          setCurrentPage(newPage);
        }}
        breakpoints={{
          0: { slidesPerView: 1 },      // Mobile
          640: { slidesPerView: 1 },    // Small tablets
          768: { slidesPerView: 2 },    // Medium tablets
          1024: { slidesPerView: 3 },   // Laptops
          1280: { slidesPerView: 4 },   // Desktops
        }}
      >
        {filteredAgents.map(agent => (
          <SwiperSlide key={agent.id}>
            <AgentCard agent={agent} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Pagination with Arrows */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
        {/* Left Arrow */}
        <button
          onClick={() => goToPage(currentPage - 1)}
          className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-white shadow border border-[#D1D5DB] hover:bg-gray-100 disabled:opacity-50"
          disabled={currentPage === 1}
        >
          <FiChevronLeft size={20} />
        </button>

        {/* Page Numbers */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => goToPage(page)}
              className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full border text-sm font-medium ${
                currentPage === page
                  ? "bg-[#5856D6] text-white border-[#5856D6]"
                  : "border-[#D1D5DB] text-[#4B5563] hover:bg-gray-100"
              }`}
            >
              {page}
            </button>
          ))}
        </div>

        {/* Right Arrow */}
        <button
          onClick={() => goToPage(currentPage + 1)}
          className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-white shadow border border-[#D1D5DB] hover:bg-gray-100 disabled:opacity-50"
          disabled={currentPage === totalPages}
        >
          <FiChevronRight size={20} />
        </button>
      </div>
    </>
  ) : (
    <p className="text-center text-gray-500 mt-10">No agents found.</p>
  )}
</section>


    );
};

export default AgentFilter;
