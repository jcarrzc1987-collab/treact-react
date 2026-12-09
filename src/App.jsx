import SvgDefs from "./components/SvgDefs.jsx";
import Header from "./components/Header.jsx";
import { Hero, Features, Quality, Steps, Values } from "./components/Sections.jsx";
import Pricing from "./components/Pricing.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <SvgDefs />
      <Header />
      <main>
        <Hero />
        <Features />
        <Quality />
        <Steps />
        <Values />
        <Pricing />
      </main>
      <Footer />
    </>
  );
}
