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
      <main className="mx-auto px-8 py-8 sm:px-12" style={{ maxWidth: '736px' }}>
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
