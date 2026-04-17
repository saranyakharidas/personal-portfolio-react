import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <main id="main">
      <section id="contact" className="contact">
        <div className="container" data-aos="fade-up">
          <div className="section-title">
            <h2>Contact</h2>
            <p>I am available for frontend development roles, freelance projects, and collaborations. Please send a message if you'd like to discuss a project or need help building a React-based website.</p>
          </div>

          <div>
            <iframe 
              style={{ border: 0, width: '100%', height: '270px' }}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d202363.13236569004!2d75.63220864013823!3d11.258753397815237!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba651d6fa7df2d5%3A0x44d4341442933ba6!2sKozhikode%2C%20Kerala!5e0!3m2!1sen!2sin!4v1700000000000"
              frameBorder="0"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>

          <div className="row mt-5">
            <div className="col-lg-4">
              <div className="info">
                <div className="address">
                  <i className="bi bi-geo-alt"></i>
                  <p>Near Govt Cyberpark, Calicut, Kerala</p>
                </div>

                <div className="email">
                  <i className="bi bi-envelope"></i>
                  <p>saranyakh307@gmail.com</p>
                </div>

                <div className="linkedin">
                  <i className="bi bi-linkedin"></i>
                  <p><a href="https://linkedin.com/in/saranya-k-h-7377b684" target="_blank" rel="noreferrer">linkedin.com/in/saranya-k-h-7377b684</a></p>
                </div>

                <div className="phone">
                  <i className="bi bi-phone"></i>
                  <p>7293482085</p>
                </div>
              </div>
            </div>

            <div className="col-lg-8 mt-5 mt-lg-0">
              <form onSubmit={handleSubmit} className="php-email-form">
                <div className="row">
                  <div className="col-md-6 form-group">
                    <input 
                      type="text" 
                      name="name" 
                      className="form-control" 
                      id="name" 
                      placeholder="Your Name" 
                      value={formData.name}
                      onChange={handleChange}
                      required 
                    />
                  </div>
                  <div className="col-md-6 form-group mt-3 mt-md-0">
                    <input 
                      type="email" 
                      className="form-control" 
                      name="email" 
                      id="email" 
                      placeholder="Your Email" 
                      value={formData.email}
                      onChange={handleChange}
                      required 
                    />
                  </div>
                </div>
                <div className="form-group mt-3">
                  <input 
                    type="text" 
                    className="form-control" 
                    name="subject" 
                    id="subject" 
                    placeholder="Subject" 
                    value={formData.subject}
                    onChange={handleChange}
                    required 
                  />
                </div>
                <div className="form-group mt-3">
                  <textarea 
                    className="form-control" 
                    name="message" 
                    rows="5" 
                    placeholder="Message" 
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <div className="text-center mt-3">
                  <button type="submit">Send Message</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
