import React from 'react';
import { useAppState } from '../../context/AppState';
import { X, Briefcase, Calendar, DollarSign, Send } from 'lucide-react';
import gsap from 'gsap';

const ProjectDetails = () => {
  const { projects, selectedProjectId, setSelectedProjectId, activeRole, submitApplication } = useAppState();
  const project = projects.find(p => p.id === selectedProjectId);

  if (!project) return null;

  const handleApply = () => {
    submitApplication({
      projectId: project.id,
      message: "PROPOSAL_INITIATED: READY_TO_DEPLOY_SKILLS"
    });
    // Add some visual feedback
    gsap.to('.apply-btn', { scale: 0.9, duration: 0.1, yoyo: true, repeat: 1 });
  };

  const handleMouseEnter = (e) => {
    gsap.to(e.currentTarget, {
      skewX: -3,
      scale: 1.05,
      duration: 0.3,
      ease: "power2.out"
    });
  };

  const handleMouseLeave = (e) => {
    gsap.to(e.currentTarget, {
      skewX: 0,
      scale: 1,
      duration: 0.3,
      ease: "power2.inOut"
    });
  };

  return (
    <div className="fixed top-0 right-0 h-full w-full md:w-[400px] bg-background/90 backdrop-blur-md border-l border-foreground/20 z-40 p-8 transform transition-transform duration-500 ease-out flex flex-col">
      <button
        onClick={() => setSelectedProjectId(null)}
        className="self-end p-2 hover:text-cyber-crimson transition-colors"
        aria-label="Close details"
      >
        <X size={24} />
      </button>

      <div className="mt-12 flex-1">
        <div className="text-[10px] uppercase tracking-widest text-foreground/40 mb-2">Project_Manifest // {project.id}</div>
        <h2 className="text-3xl font-extrabold uppercase leading-none tracking-tighter mb-8">
          {project.title}
        </h2>

        <div className="space-y-6">
          <div className="flex items-center gap-4 border-b border-foreground/10 pb-4">
            <DollarSign className={activeRole === 'client' ? 'text-electric-amber' : 'text-cyber-crimson'} size={20} />
            <div>
              <div className="text-[10px] uppercase text-foreground/40">Budget_Allocated</div>
              <div className="font-bold tracking-widest">${project.budget.toLocaleString()}</div>
            </div>
          </div>

          <div className="flex items-center gap-4 border-b border-foreground/10 pb-4">
            <Calendar className={activeRole === 'client' ? 'text-electric-amber' : 'text-cyber-crimson'} size={20} />
            <div>
              <div className="text-[10px] uppercase text-foreground/40">Temporal_Deadline</div>
              <div className="font-bold tracking-widest">{project.deadline}</div>
            </div>
          </div>

          <div className="flex items-center gap-4 border-b border-foreground/10 pb-4">
            <Briefcase className={activeRole === 'client' ? 'text-electric-amber' : 'text-cyber-crimson'} size={20} />
            <div>
              <div className="text-[10px] uppercase text-foreground/40">Skill_Domain</div>
              <div className="px-2 py-0.5 border border-foreground/20 text-[10px] inline-block mt-1">
                {project.category.toUpperCase()}
              </div>
            </div>
          </div>
        </div>

        <p className="mt-8 text-sm leading-relaxed text-foreground/70">
          SECURE_DATA_FRAGMENT: Implementation of highly optimized {project.category.toLowerCase()} systems required. Must adhere to strict protocol standards and latency requirements. Deployment scheduled for {project.deadline}.
        </p>
      </div>

      {activeRole === 'freelancer' && (
        <button
          onClick={handleApply}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="apply-btn w-full mt-auto bg-cyber-crimson text-white py-4 font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:bg-white hover:text-cyber-crimson transition-all"
        >
          <Send size={18} />
          Deploy_Proposal
        </button>
      )}

      {/* Visual Glitch/Background Decor */}
      <div className="absolute bottom-4 left-4 text-[8px] text-foreground/10 rotate-90 origin-bottom-left uppercase tracking-widest">
        Node_Link_Established // Tracking_Active
      </div>
    </div>
  );
};

export default ProjectDetails;
