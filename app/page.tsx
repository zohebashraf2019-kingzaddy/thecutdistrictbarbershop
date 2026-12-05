import CinematicExperience from "@/components/CinematicExperience";
import Experience from "@/components/Experience";
import Services from "@/components/Services";
import BarberProfiles from "@/components/BarberProfiles";
import Gallery from "@/components/Gallery";
import GoogleReviews from "@/components/GoogleReviews";
import GrandOpening from "@/components/GrandOpening";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <CinematicExperience />
      <Experience />
      <Services />
      <BarberProfiles />
      <GrandOpening />
      <Gallery />
      <GoogleReviews />
      <Contact />
    </>
  );
}
