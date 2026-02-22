import React, { useEffect, useState } from "react";
import { LoadingFallback } from "../router/LoadingFallback";

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Service categories
  const categories = [
    { id: "all", name: "All Services" },
    { id: "design", name: "Design" },
    { id: "development", name: "Development" },
    { id: "marketing", name: "Marketing" },
    { id: "consulting", name: "Consulting" },
  ];

  // Fetch services correctly
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch("http://localhost:4000/api/auth/service");
        const data = await res.json();
        setServices(data); // Store backend data
      } catch (error) {
        console.error("Error fetching services:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  // Filter services based on category and search term
  const filteredServices = services.filter((service) => {
    const matchesCategory =
      activeCategory === "all" || service.category === activeCategory;
    const matchesSearch =
      service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="main-container">
      {/* Services Section */}
      <div className="container">
        {/* Filter and Search */}
        <div className="services-filter">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="category-filter">
            {categories.map((category) => (
              <button
                key={category.id}
                className={activeCategory === category.id ? "active" : ""}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="loading">
            <LoadingFallback />
          </div>
        )}

        {/* Services Grid */}
        {!loading && (
          <div className="services-grid">
            {filteredServices.length > 0 ? (
              filteredServices.map((service) => (
                <div
                  key={service.id}
                  className={`service-card ${service.popular ? "popular" : ""}`}
                >
                  {service.popular && (
                    <div className="popular-badge">Most Popular</div>
                  )}
                  <div className="service-header">
                    <h3>{service.title}</h3>
                    <div className="service-price">{service.price}</div>
                  </div>
                  <p className="service-description">{service.description}</p>
                  <div className="service-duration">
                    <i className="fas fa-clock"></i>
                    <span>{service.duration}</span>
                  </div>
                  <ul className="service-features">
                    {service.features.map((feature, index) => (
                      <li key={index}>
                        <i className="fas fa-check"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="service-actions">
                    <button className="btn-primary">Get Quote</button>
                    <button className="btn-outline">Learn More</button>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-results">
                <i className="fas fa-search"></i>
                <h3>No services found</h3>
                <p>Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
