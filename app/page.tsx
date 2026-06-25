import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import GalleryPreview from "@/components/sections/GalleryPreview";
import Testimonials from "@/components/sections/Testimonials";
import Location from "@/components/sections/Location";
import BookingCTA from "@/components/sections/BookingCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <GalleryPreview />
      <Testimonials />
      <Location />
      <BookingCTA />
    </>
  );
}
