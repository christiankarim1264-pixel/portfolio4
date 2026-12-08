
import Hero from "./components/Hero";
import ProjectDeck from "./components/ProjectDeck";
import Timeline from "./components/Timeline";
// import AboutMe from "./components/AboutMe";


export default function Home() {
  return (
    <main>
      <Hero />
      <ProjectDeck />
     <Timeline />
     {/* <AboutMe /> */}
    </main>
  );
}
