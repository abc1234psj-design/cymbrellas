import Hero from "../sections/Hero";
import Cakes from "../sections/Cakes";
import Products from "../sections/Products";
import Gallery from "../sections/Gallery";
import Customize from "../sections/Customize";
import Testimonials from "../sections/Testimonials";
import Outlets from "../sections/Outlets";
import Franchise from "../sections/Franchise";
import Faq from "../sections/Faq";
import Reveal from "../components/Reveal";

const Home = ({ openCustomizeModal }) => {
  return (
    <>
      <Hero />

      <Reveal>
        <Cakes />
      </Reveal>

      <Reveal>
        <Products />
      </Reveal>

      <Reveal>
        <Gallery />
      </Reveal>

      <Reveal>
        <Customize openCustomizeModal={openCustomizeModal} />
      </Reveal>

      <Reveal>
        <Testimonials />
      </Reveal>

      <Reveal>
        <Outlets />
      </Reveal>

      <Reveal>
        <Franchise />
      </Reveal>

      <Reveal>
        <Faq />
      </Reveal>
    </>
  );
};

export default Home;
