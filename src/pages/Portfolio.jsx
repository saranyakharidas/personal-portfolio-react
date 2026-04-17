import { useState } from 'react';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('*');

  const portfolioItems = [
    { id: 1, title: 'React Dashboard', category: 'filter-app' },
    { id: 2, title: 'Responsive Landing Page', category: 'filter-web' },
    { id: 3, title: 'Mobile App UI', category: 'filter-app' },
    { id: 4, title: 'Product Card Design', category: 'filter-card' },
    { id: 5, title: 'E-commerce Web Page', category: 'filter-web' },
    { id: 6, title: 'Admin Panel', category: 'filter-app' },
    { id: 7, title: 'Profile Card Layout', category: 'filter-card' },
    { id: 8, title: 'Service Card Set', category: 'filter-card' },
    { id: 9, title: 'Portfolio Website', category: 'filter-web' }
  ];

  const filters = [
    { label: 'All', value: '*' },
    { label: 'App', value: 'filter-app' },
    { label: 'Card', value: 'filter-card' },
    { label: 'Web', value: 'filter-web' }
  ];

  const filteredItems = activeFilter === '*' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <main id="main">
      <section id="portfolio" className="portfolio">
        <div className="container" data-aos="fade-up">
          <div className="section-title">
            <h2>Portfolio</h2>
            <p>Here are a few examples of my frontend work, including React applications, responsive websites, and UI card designs. These projects showcase my skills in HTML, CSS, JavaScript, Bootstrap, and React.</p>
          </div>

          <div className="row" data-aos="fade-up" data-aos-delay="100">
            <div className="col-lg-12 d-flex justify-content-center">
              <ul id="portfolio-flters">
                {filters.map(filter => (
                  <li 
                    key={filter.value}
                    data-filter={filter.value}
                    className={`filter-${activeFilter === filter.value ? 'active' : 'inactive'}`}
                    onClick={() => setActiveFilter(filter.value)}
                    style={{ cursor: 'pointer' }}
                  >
                    {filter.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="row portfolio-container" data-aos="fade-up" data-aos-delay="200">
            {filteredItems.map(item => (
              <div key={item.id} className={`col-lg-4 col-md-6 portfolio-item ${item.category}`}>
                <div className="portfolio-wrap">
                  <div style={{
                    backgroundColor: '#e0e0e0',
                    height: '250px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '14px',
                    color: '#666'
                  }}>
                    Portfolio Image {item.id}
                  </div>
                  <div className="portfolio-info">
                    <h4>{item.title}</h4>
                    <p>{item.category.replace('filter-', '')}</p>
                    <div className="portfolio-links">
                      <a href="#portfolio" className="portfolio-lightbox" title={item.title}><i className="bx bx-plus"></i></a>
                      <a href="#portfolio-details" className="portfolio-details-lightbox" title="Portfolio Details"><i className="bx bx-link"></i></a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
