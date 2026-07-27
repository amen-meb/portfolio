export default function Hero({ data }) {
  return (
    <section id="hero" className="hero-section">
      <h1>Hi, I’m {data.name}</h1>
      <p className="hero-title">{data.title}</p>
      <p className="hero-intro">{data.intro}</p>
      <a className="btn" href="#contact">Let’s Connect</a>
    </section>
  );
}
