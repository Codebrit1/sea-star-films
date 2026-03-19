import SmoothScroll from "./_SmoothScroll";
import About from "@/components/sections/About";
import Blog from "@/components/sections/Blog";
import FAQs from "@/components/sections/FAQs";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/whatWeDo";
import Whatyouneed from "@/components/sections/Whatyouneed";
import WhyChooseus from "@/components/sections/WhyChooseus";
import AboutVisionaries from "@/components/About/AboutVisionaries";

export default function Home() {
  return (
    <SmoothScroll>
      <Hero />
      <About />
      <Whatyouneed />
      <Services />
      <WhyChooseus />
      <AboutVisionaries />
      <FAQs />
      {/* <ReviewsWidget /> */}
      <Blog />
    </SmoothScroll>
  );
}