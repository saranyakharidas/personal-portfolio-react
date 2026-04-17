import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main id="main">
      <section id="hero" className="d-flex align-items-center">
        <div className="container d-flex flex-column align-items-center" data-aos="zoom-in" data-aos-delay="100">
          <div style={{
            backgroundImage: 'linear-gradient(rgba(5, 5, 5, 0.3), rgba(5, 5, 5, 0.3))',
            padding: '60px 40px',
            borderRadius: '20px',
            textAlign: 'center'
          }}>
            <h1>Saranya K H</h1>
            <h2>I'm a Web Developer</h2>
            <Link to="/about" className="btn-about">About Me</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
