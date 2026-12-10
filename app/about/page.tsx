import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import AboutMe from "../components/AboutMe";

export const metadata: Metadata = {
  title: "About Me | Christian Karim",
  description:
    "Christian Karim: software developer from Cleveland, Ohio, and U.S. Marine Corps veteran who served as an air traffic controller.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      

      <main>
        <AboutMe />
      </main>
    </>
  );
}