import { Contact } from "./components/Contact";
import { Destinations } from "./components/Destinations";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Scholarships } from "./components/Scholarships";
import { Services } from "./components/Services";
import { Stats } from "./components/Stats";
import { SuccessStories } from "./components/SuccessStories";
import { Testimonials } from "./components/Testimonials";
import { Universities } from "./components/Universities";
import { WhyChoose } from "./components/WhyChoose";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Stats />
        <WhyChoose />
        <Services />
        <Destinations />
        <Universities />
        <Scholarships />
        <SuccessStories />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
