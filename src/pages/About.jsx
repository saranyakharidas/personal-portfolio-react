export default function About() {
  return (
    <main id="main">
      <section id="about" className="about">
        <div className="container" data-aos="fade-up">
          <div className="section-title">
            <h2>About</h2>
          </div>

          <div className="row">
            <div className="col-lg-4">
              <div style={{
                width: '100%',
                height: '300px',
                backgroundColor: '#f0f0f0',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
                color: '#666'
              }}>
                Profile Image
              </div>
            </div>
            <div className="col-lg-8 pt-4 pt-lg-0 content">
              <h3>Web Developer</h3>
              <p className="fst-italic">
                "Hello, my name is Saranya K H and I am a Web Developer. With 2 years of experience in IT field, I have developed a strong background in Python, Django, React, html, CSS, JAVASCRIPT, Bootstrap. Currently, I am working as a Frontend Developer specializing in React and also focusing on developing basic coding skills.

                Throughout my career, I have had the opportunity to work on several notable projects. My areas of interest and expertise include React, Python-django and I am committed to staying up-to-date with the latest trends and developments in my field"
              </p>
              <div className="row">
                <div className="col-lg-6">
                  <ul>
                    <li><i className="bi bi-rounded-right"></i> <strong>Birthday:</strong> 30 July 1990</li>
                    <li><i className="bi bi-rounded-right"></i> <strong>Phone:</strong> 7293482085</li>
                    <li><i className="bi bi-rounded-right"></i> <strong>City:</strong> Calicut, Kerala</li>
                  </ul>
                </div>
                <div className="col-lg-6">
                  <ul>
                    <li><i className="bi bi-rounded-right"></i> <strong>Age:</strong> 35</li>
                    <li><i className="bi bi-rounded-right"></i> <strong>Degree:</strong> Master</li>
                    <li><i className="bi bi-rounded-right"></i> <strong>Email:</strong> saranyakh307@gmail.com</li>
                  </ul>
                </div>
              </div>
              <p>
                As a professional, I value discipline. In my free time, I enjoy by looking to create web pages.

                Thank you for taking the time to read my profile, and I look forward to connecting with you!
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="skills">
        <div className="container" data-aos="fade-up">
          <div className="section-title">
            <h2>Skills</h2>
            <p>I do have the following skills</p>
          </div>

          <div className="row skills-content">
            <div className="col-lg-6">
              <div className="progress">
                <span className="skill">React Js <i className="val">90%</i></span>
                <div className="progress-bar-wrap">
                  <div className="progress-bar" style={{ width: '90%' }}></div>
                </div>
              </div>

              <div className="progress">
                <span className="skill">JavaScript <i className="val">80%</i></span>
                <div className="progress-bar-wrap">
                  <div className="progress-bar" style={{ width: '80%' }}></div>
                </div>
              </div>


              <div className="progress">
                <span className="skill">HTML <i className="val">90%</i></span>
                <div className="progress-bar-wrap">
                  <div className="progress-bar" style={{ width: '90%' }}></div>
                </div>
              </div>

              <div className="progress">
                <span className="skill">CSS <i className="val">80%</i></span>
                <div className="progress-bar-wrap">
                  <div className="progress-bar" style={{ width: '80%' }}></div>
                </div>
              </div>
              <div className="progress">
                <span className="skill">PostgreSQL <i className="val">50%</i></span>
                <div className="progress-bar-wrap">
                  <div className="progress-bar" style={{ width: '50%' }}></div>
                </div>
              </div>

            </div>

            <div className="col-lg-6">
              <div className="progress">
                <span className="skill">Python <i className="val">75%</i></span>
                <div className="progress-bar-wrap">
                  <div className="progress-bar" style={{ width: '75%' }}></div>
                </div>
              </div>
              <div className="progress">
                <span className="skill">django <i className="val">75%</i></span>
                <div className="progress-bar-wrap">
                  <div className="progress-bar" style={{ width: '75%' }}></div>
                </div>
              </div>
              <div className="progress">
                <span className="skill">Bootstrap <i className="val">50%</i></span>
                <div className="progress-bar-wrap">
                  <div className="progress-bar" style={{ width: '50%' }}></div>
                </div>
              </div>
              <div className="progress">
                <span className="skill">MongoDB <i className="val">50%</i></span>
                <div className="progress-bar-wrap">
                  <div className="progress-bar" style={{ width: '50%' }}></div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
