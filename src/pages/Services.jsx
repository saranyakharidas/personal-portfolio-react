export default function Services() {
  const services = [
    {
      title: 'Website design',
      description: 'A web developer can design the layout, graphics, and overall look and feel of a website.',
      icon: 'bxl-dribbble',
      color: 'iconbox-blue'
    },
    {
      title: 'Website development',
      description: 'A web developer can create the functionality of a website using various programming languages such as HTML, CSS, JavaScript, Bootstrap and more.',
      icon: 'bx-file',
      color: 'iconbox-orange'
    },
    {
      title: 'Content management system (CMS) development',
      description: 'A web developer can develop a CMS to help clients manage and update their website content easily',
      icon: 'bx-tachometer',
      color: 'iconbox-pink'
    },
    {
      title: 'E-commerce website development',
      description: 'A web developer can build an online store that enables businesses to sell their products and services online',
      icon: 'bx-layer',
      color: 'iconbox-yellow'
    },
    {
      title: 'Website maintenance',
      description: 'A web developer can provide ongoing maintenance and support services to ensure that the website runs smoothly and remains up-to-date with the latest security patches and software updates',
      icon: 'bx-slideshow',
      color: 'iconbox-red'
    },
    {
      title: 'Web hosting',
      description: 'A web developer can provide web hosting services, which involves hosting a client\'s website on a server and making it accessible to the public',
      icon: 'bx-arch',
      color: 'iconbox-teal'
    }
  ];

  return (
    <main id="main">
      <section id="services" className="services">
        <div className="container" data-aos="fade-up">
          <div className="section-title">
            <h2>Services</h2>
            <p>A web developer is responsible for designing, developing, and maintaining websites. Some of the specific services that a web developer may offer include:</p>
          </div>

          <div className="row">
            {services.map((service, index) => (
              <div key={index} className="col-lg-4 col-md-6 d-flex align-items-stretch" data-aos="zoom-in" data-aos-delay={100 + index * 100}>
                <div className={`icon-box ${service.color}`}>
                  <div className="icon">
                    <i className={`bx ${service.icon}`}></i>
                  </div>
                  <h4><a href="#services">{service.title}</a></h4>
                  <p>{service.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
