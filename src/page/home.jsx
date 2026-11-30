import "../css/home.css";
function Home() {
  return (
    <section className="home">
      <div className="home-content">
        <h3>Hello, I'm</h3>

        <h1>Doeun Samnang</h1>

        <h2>Frontend Developer</h2>

        <p>
          I'm a Computer Science student passionate about programming, web
          development, and technology. I enjoy learning new technologies,
          solving problems, and building practical applications. Currently, I'm
          developing my skills in HTML, CSS, JavaScript, React, and reaserch
          about strong AI to become a Full-Stack Developer.
        </p>

        <div className="home-buttons">
          <button className="btn-primary">View My Projects</button>
          <button className="btn-secondary">Contact Me</button>
        </div>
      </div>
    </section>
  );
}

export default Home;
