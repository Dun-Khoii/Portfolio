import { useState, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import Header from "./Components/Header";
import WelcomeScreen from "./Pages/WelcomeScreen";
import AnimatedBackground from "./Components/BackGround";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Project from "./Pages/Project";
import ProjectDetails from "./Components/ProjectDetails";

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [selectedProjectId, setSelectedProjectId] = useState<
    string | number | null
  >(null);
  const scrollPositionRef = useRef<number>(0);

  const handleProjectClick = (id: string | number) => {
    scrollPositionRef.current = window.scrollY;
    setSelectedProjectId(id);
  };

  const handleBackToProjects = () => {
    setSelectedProjectId(null);
    setTimeout(() => {
      window.scrollTo({
        top: scrollPositionRef.current,
        behavior: "smooth",
      });
    }, 0);
  };

  return (
    <div className="relative min-h-screen bg-[#030014]">
      <AnimatePresence mode="wait">
        {showWelcome && (
          <WelcomeScreen onLoadingComplete={() => setShowWelcome(false)} />
        )}
      </AnimatePresence>

      {!showWelcome && (
        <>
          <AnimatedBackground />
          <div className="relative z-10">
            {!selectedProjectId && <Header />}

            <main className="text-white">
              {selectedProjectId ? (
                <ProjectDetails
                  projectId={selectedProjectId}
                  onBack={handleBackToProjects}
                />
              ) : (
                <>
                  <Home />
                  <About />
                  <Project onProjectClick={handleProjectClick} />
                </>
              )}
            </main>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
