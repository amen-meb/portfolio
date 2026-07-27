import { portfolioData } from './data';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css'; // Import styles

export default function App() {
  return (
    <div>
      <Navbar name={portfolioData.hero.name} links={portfolioData.navLinks} />
      <main>
        <Hero data={portfolioData.hero} />
        <About text={portfolioData.about} />
        <Skills skills={portfolioData.skills} />
        <Projects projects={portfolioData.projects} />
        <Contact contact={portfolioData.contact} />
      </main>
      <Footer name={portfolioData.hero.name} />
    </div>
  );
}