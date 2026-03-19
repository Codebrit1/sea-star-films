import AboutVisionaries from "@/components/About/AboutVisionaries";
import About from "@/components/sections/About";
import FAQs from "@/components/sections/FAQs";
import ServicesWhatWeDo from "@/components/servicecomponent/ServicesWhatWeDo";
import ServicesHero from "@/components/servicecomponent/ServicesHero";
import ServiceTestemonial from "@/components/servicecomponent/ServiceTestemonial";
import Blog from "@/components/sections/Blog";

export default function ServicesPage() {
  return (
    <div>
      <ServicesHero/>
      <ServicesWhatWeDo/>
      {/* <AboutVisionaries/> */}
      <About/>
      <ServiceTestemonial/>
      <FAQs/>
      <Blog/>
    </div>
  );
}
