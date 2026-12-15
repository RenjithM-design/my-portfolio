import HeroWork from "./components/HeroWork";
import About from "./components/About";
import Experience from "./components/Experience";
import Behance from "./components/Behance";
import Services from "./components/Services";

// rebuild the page in the background at most every 10 minutes, so new Behance posts appear
// (keep in step with behance.refreshSeconds in data.js)
export const revalidate = 600;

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
