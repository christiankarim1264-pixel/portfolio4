import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import AboutMe from "../components/AboutMe";

export const metadata: Metadata = {
  title: "About Me | Developer Portfolio",
  description:
    "Discover my journey, passion for software engineering, and approach to technology.",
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