import Hero from "./components/Hero";
import About from "./components/About";
import Strategies from "./components/Strategies";
import Technology from "./components/Technology";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Strategies />
      <Technology />
      <Footer />
    </main>
  );
}
