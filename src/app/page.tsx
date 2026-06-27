import LoadingScreen from "@/app/loading"
import Navigation from "@/components/Navigation"
import Hero from "@/components/Hero"
import About from "@/components/About"
import SignatureDishes from "@/components/SignatureDishes"
import Experience from "@/components/Experience"
import WhyChooseUs from "@/components/WhyChooseUs"
import Gallery from "@/components/Gallery"
import Testimonials from "@/components/Testimonials"
import Reservation from "@/components/Reservation"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"
import ThemeToggle from "@/components/ThemeToggle"
import ScrollProgressBar from "@/components/ScrollProgressBar"
import BackToTop from "@/components/BackToTop"
import WhatsAppChat from "@/components/WhatsAppChat"
import CustomCursor from "@/components/CustomCursor"

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgressBar />
      <Navigation />
      <Hero />
      <About />
      <SignatureDishes />
      <Experience />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <Reservation />
      <Contact />
      <Footer />
      <ThemeToggle />
      <BackToTop />
      <WhatsAppChat />
      <CustomCursor />
    </>
  )
}
