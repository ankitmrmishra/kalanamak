import Hero from "@/components/Hero";
import MockupShowCase from "@/components/MockupShowCase";
import Navbar from "@/components/Navbar";
import Products from "@/components/Products";
import Story from "@/components/Story";
import Testimonials from "@/components/Testimonial";
import CartDrawer from "@/components/CartDrawer";
import SalesPopup from "@/components/SalesPopup";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Hero />
      <MockupShowCase />
      <Products />
      <Story />
      <Testimonials />
      <CartDrawer />
      <SalesPopup />
    </div>
  );
}
