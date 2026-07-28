export default function Hero({ data }) {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <h1>Hi, I’m {data.name}</h1>
          <p className="hero-title">{data.title}</p>
          <p className="hero-intro">{data.intro}</p>
          <a className="btn" href="#contact">Let’s Connect</a>
        </div>

        <div className="hero-media">
          <img src="/Amen.jpg" alt={data.name} className="hero-image" />
        </div>
      </div>
    </section>
  );
}
