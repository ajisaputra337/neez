import Navbar from "~/components/Navbar";
import Hero from "~/components/Hero";
import Portfolio from "~/components/Portfolio";
import Pricing from "~/components/Pricing";
import Contact from "~/components/Contact";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="bg-black">
        <Hero />
        <Portfolio />
        <Pricing />
        <Contact />
      </main>
    </>
  );
}
