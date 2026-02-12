import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import About from "@/components/About";
import MediaGrid from "@/components/MediaGrid";
import PhotosToolkit from "@/components/PhotosToolkit";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Navigation />
      <main className="max-w-2xl mx-auto">
        <About />
        <MediaGrid />
        <PhotosToolkit />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
