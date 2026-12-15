import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

function App() {
  return (
    <div id="top" className="min-h-screen bg-paper text-ink">
      <Header />
      <main>
        <section id="projects" />
        <section id="experience" />
        <section id="skills" />
        <section id="contact" />
      </main>
      <Footer />
    </div>
  );
}

export default App;
