import HeroWork from "./components/HeroWork";
import About from "./components/About";
import Experience from "./components/Experience";
import Behance from "./components/Behance";
import Services from "./components/Services";

export default function Home() {
  return (
    <div id="home">
      <HeroWork />
      <About />
      <Experience />
      <Behance />
      <Services />
    </div>
  );
}
