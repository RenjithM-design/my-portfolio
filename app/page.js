import HeroWork from "./components/HeroWork";
import About from "./components/About";
import Experience from "./components/Experience";
import Behance from "./components/Behance";
import Services from "./components/Services";

// rebuild the page in the background at most once an hour, so new Behance posts appear
export const revalidate = 3600;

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
