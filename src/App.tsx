import { Header } from "@/components/Header";
import { Intro } from "@/components/Intro";
import { ProjectList } from "@/components/ProjectList";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

function App() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Header />
      <main>
        <Intro />
        <ProjectList />
        <ExperienceTimeline />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
