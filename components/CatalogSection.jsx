"use client";

import { useMemo, useState } from "react";
import { serviceCategories, services } from "@/data/catalog";
import ProductCard from "@/components/ProductCard";

export default function CatalogSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredServices = useMemo(() => {
    if (activeCategory === "all") {
      return services;
    }

    return services.filter((service) => service.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="section catalog-section" id="catalog">
      <div className="section-heading">
        <p className="eyebrow">Service catalog</p>
        <h2>Productized infrastructure offers with persistent launch pricing.</h2>
        <p>
          Each card has a fixed catalog price for quote building, while still
          showing the original Canadian launch price band from the business
          plan.
        </p>
      </div>

      <div className="filter-bar" aria-label="Filter catalog">
        {serviceCategories.map((category) => (
          <button
            className={activeCategory === category.id ? "active" : ""}
            key={category.id}
            type="button"
            onClick={() => setActiveCategory(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>

      <div className="product-grid">
        {filteredServices.map((service) => (
          <ProductCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
