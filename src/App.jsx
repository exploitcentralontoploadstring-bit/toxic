import React, { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { useAppState } from './context/AppState';
import ConstellationCanvas from './components/WebGL/ConstellationCanvas';
import TerminalForm from './components/UI/TerminalForm';
import ProjectDetails from './components/UI/ProjectDetails';
import ChatSystem from './components/Dashboard/ChatSystem';
import KineticTitle from './components/UI/KineticTitle';
import { Monitor, LogOut } from 'lucide-react';

function App() {
  const { user, activeRole, toggleRole, logout } = useAppState();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  if (!user) {
    return <TerminalForm />;
  }

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#020202] text-[#F5F5F5] selection:bg-[#FF2A5F] selection:text-white isolate font-mono">
      {/* WebGL Background */}
      <div className="absolute inset-0 z-0">
        <ConstellationCanvas />
      </div>

      {/* Kinetic Typography Layer */}
      <div className="absolute inset-0 z-1 pointer-events-none flex items-center justify-center overflow-hidden mix-blend-difference opacity-20">
        <KineticTitle text="FREELANCE_HUB" className="scale-[1.5] rotate-[-10deg]" />
      </div>

      {/* HTML Overlay Content */}
      <nav className="fixed top-0 left-0 w-full p-6 flex justify-between items-start z-[100] pointer-events-none">
        <div className="pointer-events-auto">
          <div className="flex items-center gap-4 mb-2">
            <div className="w-12 h-12 border-2 border-[#F5F5F5] flex items-center justify-center font-black text-2xl">
              PN
            </div>
            <div>
              <h1 className="text-xl font-black uppercase tracking-tighter leading-none">
                FREELANCE_HUB
              </h1>
              <span className="text-[10px] uppercase tracking-[0.4em] opacity-50">
                The_Nodes // System_4.0
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-end gap-4 pointer-events-auto">
          <div className="flex items-center gap-4 bg-[#020202]/80 border border-[#F5F5F5]/20 backdrop-blur-sm p-2 px-4">
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full animate-pulse ${activeRole === 'client' ? 'bg-[#FFB000]' : 'bg-[#FF2A5F]'}`} />
              <span className="text-[10px] uppercase font-bold tracking-widest">{activeRole}</span>
            </div>
            <div className="w-[1px] h-4 bg-[#F5F5F5]/20" />
            <button
              onClick={toggleRole}
              className="text-[10px] uppercase hover:text-[#FF2A5F] transition-colors flex items-center gap-1"
              aria-label="Switch role"
            >
              <Monitor size={12} />
              Switch_Mode
            </button>
            <div className="w-[1px] h-4 bg-[#F5F5F5]/20" />
            <button
              onClick={logout}
              className="text-[10px] uppercase hover:text-red-500 transition-colors"
              aria-label="Logout"
            >
              <LogOut size={12} />
            </button>
          </div>

          <div className="text-right">
            <div className="text-xs font-bold uppercase">{user.fullname}</div>
            <div className="text-[8px] text-[#F5F5F5]/40 uppercase tracking-widest">{user.email}</div>
          </div>
        </div>
      </nav>

      {/* HUD Elements */}
      <div className="fixed bottom-8 left-8 z-30 pointer-events-auto">
         <ChatSystem />
      </div>

      <ProjectDetails />

      {/* Grid Lines Overlay */}
      <div className="fixed inset-0 pointer-events-none z-10 border-[20px] border-[#020202]">
        <div className="w-full h-full border border-[#F5F5F5]/5 relative">
          <div className="absolute top-0 left-1/4 h-full w-[1px] bg-[#F5F5F5]/5" />
          <div className="absolute top-0 left-2/4 h-full w-[1px] bg-[#F5F5F5]/5" />
          <div className="absolute top-0 left-3/4 h-full w-[1px] bg-[#F5F5F5]/5" />
          <div className="absolute top-1/4 left-0 w-full h-[1px] bg-[#F5F5F5]/5" />
          <div className="absolute top-2/4 left-0 w-full h-[1px] bg-[#F5F5F5]/5" />
          <div className="absolute top-3/4 left-0 w-full h-[1px] bg-[#F5F5F5]/5" />
        </div>
      </div>

      {/* Dynamic Status Bar */}
      <div className="fixed bottom-0 left-0 w-full bg-[#F5F5F5] text-[#020202] p-1 px-4 flex justify-between items-center text-[8px] uppercase font-bold z-[110]">
        <div className="flex gap-4">
          <span>Status: Optimal</span>
          <span>Latency: 12ms</span>
          <span>Nodes: 200/Active</span>
        </div>
        <div className="flex gap-4">
          <span>Loc: 52.5200° N, 13.4050° E</span>
          <span>Ref: FP5OU9</span>
        </div>
      </div>
    </div>
  );
}

export default App;
