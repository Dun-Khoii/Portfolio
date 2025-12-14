import { useEffect, useState, useCallback, memo } from "react";
import { Code } from "lucide-react";
import CardProject from "../Components/CardProject";
import AOS from "aos";
import "aos/dist/aos.css";
import { projects } from "../Data/projects";

interface ProjectProps {
  onProjectClick: (id: string | number) => void;
}

interface ToggleButtonProps {
  onClick: () => void;
  isShowingMore: boolean;
}

const ToggleButton = memo<ToggleButtonProps>(({ onClick, isShowingMore }) => (
  <button
    onClick={onClick}
    className="
      px-3 py-1.5
      text-slate-300 
      hover:text-white 
      text-sm 
      font-medium 
      transition-all 
      duration-300 
      ease-in-out
      flex 
      items-center 
      gap-2
      bg-white/5 
      hover:bg-white/10
      rounded-md
      border 
      border-white/10
      hover:border-white/20
      backdrop-blur-sm
      group
      relative
      overflow-hidden
    "
  >
    <span className="relative z-10 flex items-center gap-2">
      {isShowingMore ? "See Less" : "See More"}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`
          transition-transform 
          duration-300 
          ${isShowingMore ? "group-hover:-translate-y-0.5" : "group-hover:translate-y-0.5"}
        `}
      >
        <polyline points={isShowingMore ? "18 15 12 9 6 15" : "6 9 12 15 18 9"}></polyline>
      </svg>
    </span>
    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-500/50 transition-all duration-300 group-hover:w-full"></span>
  </button>
));

ToggleButton.displayName = 'ToggleButton';

const Project = memo<ProjectProps>(({ onProjectClick }) => {
  const [showAllProjects, setShowAllProjects] = useState(false);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const initialItems = isMobile ? 4 : 6;

  useEffect(() => {
    AOS.init({
      once: false,
    });
  }, []);

  const toggleShowMore = useCallback(() => {
    setShowAllProjects(prev => !prev);
  }, []);

  const displayedProjects = showAllProjects ? projects : projects.slice(0, initialItems);

  return (
    <div className="md:px-[10%] px-[5%] w-full sm:mt-0 mt-[3rem] bg-[#030014] overflow-hidden min-h-screen pb-[10%]" id="Project">
      {/* Header */}
      <div className="text-center pb-10" data-aos="fade-up" data-aos-duration="1000">
        <h2 className="inline-block text-3xl md:text-5xl font-bold text-center mx-auto text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7]">
          Portfolio Showcase
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2">
          Explore my journey through projects. Each represents a milestone in my continuous learning path.
        </p>
      </div>

      {/* Projects Header */}
      <div className="mb-8 flex items-center justify-center gap-3">
        <div className="p-3 rounded-xl bg-gradient-to-r from-blue-600/10 to-purple-600/10 border border-blue-500/20">
          <Code className="w-6 h-6 text-blue-400" />
        </div>
        <h3 className="text-2xl font-semibold text-white">Projects</h3>
      </div>

      {/* Projects Grid */}
      <div className="container mx-auto flex justify-center items-center overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-5 w-full">
          {displayedProjects.map((project, index) => (
            <div
              key={project.id}
              data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
              data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
            >
              <CardProject
                Img={project.Img}
                Title={project.Title}
                Description={project.Description}
                Link={project.Link}
                id={project.id}
                onDetailsClick={onProjectClick}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Toggle Button */}
      {projects.length > initialItems && (
        <div className="mt-8 w-full flex justify-center">
          <ToggleButton
            onClick={toggleShowMore}
            isShowingMore={showAllProjects}
          />
        </div>
      )}

      {/* No Projects Message */}
      {projects.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">No projects available yet.</p>
        </div>
      )}
    </div>
  );
});

Project.displayName = 'Project';

export default Project;