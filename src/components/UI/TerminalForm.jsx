import React, { useState, useEffect } from 'react';
import { useAppState } from '../../context/AppState';
import { Terminal, Shield, User } from 'lucide-react';
import gsap from 'gsap';

const TerminalForm = () => {
  const { login } = useAppState();
  const [formData, setFormData] = useState({ fullname: '', email: '', role: 'freelancer' });
  const [text, setText] = useState('');
  const fullText = "INITIALIZING SECURE PROTOCOL... ACCESSING FREELANCE_HUB // THE_NODES...";

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(timer);
    }, 30);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate terminal processing
    gsap.to('.terminal-container', {
      skewX: 10,
      opacity: 0,
      duration: 0.5,
      onComplete: () => login(formData)
    });
  };

  const handleMouseEnter = (e) => {
    gsap.to(e.currentTarget, {
      skewX: -5,
      scale: 1.02,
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
    <div className="terminal-container fixed inset-0 flex items-center justify-center bg-background/90 z-50 p-4">
      <div className="w-full max-w-md terminal-border p-6 font-mono relative overflow-hidden">
        <div className="flex items-center gap-2 mb-6 text-foreground/50 border-b border-foreground/20 pb-2">
          <Terminal size={16} />
          <span className="text-[10px] uppercase tracking-widest">{text}</span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="fullname" className="block text-[10px] uppercase tracking-tighter text-foreground/60 mb-1">
              User_ID / Fullname
            </label>
            <input
              id="fullname"
              type="text"
              required
              className="w-full bg-transparent border border-foreground/20 p-2 text-foreground focus:border-cyber-crimson outline-none transition-colors"
              value={formData.fullname}
              onChange={(e) => setFormData({ ...formData, fullname: e.target.value })}
              aria-label="Full Name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-[10px] uppercase tracking-tighter text-foreground/60 mb-1">
              Secure_Comm / Email
            </label>
            <input
              id="email"
              type="email"
              required
              className="w-full bg-transparent border border-foreground/20 p-2 text-foreground focus:border-electric-amber outline-none transition-colors"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              aria-label="Email Address"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onClick={() => setFormData({ ...formData, role: 'freelancer' })}
              className={`flex items-center justify-center gap-2 p-3 border transition-all ${
                formData.role === 'freelancer'
                  ? 'border-cyber-crimson text-cyber-crimson bg-cyber-crimson/10'
                  : 'border-foreground/20 text-foreground/40'
              }`}
            >
              <User size={16} />
              <span className="text-xs uppercase">Freelancer</span>
            </button>
            <button
              type="button"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onClick={() => setFormData({ ...formData, role: 'client' })}
              className={`flex items-center justify-center gap-2 p-3 border transition-all ${
                formData.role === 'client'
                  ? 'border-electric-amber text-electric-amber bg-electric-amber/10'
                  : 'border-foreground/20 text-foreground/40'
              }`}
            >
              <Shield size={16} />
              <span className="text-xs uppercase">Client</span>
            </button>
          </div>

          <button
            type="submit"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="w-full bg-foreground text-background py-3 font-bold uppercase tracking-[0.2em] text-sm hover:invert transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            Authenticate // Enter_Matrix
          </button>
        </form>

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 p-2 text-[8px] text-foreground/10 pointer-events-none">
          SYS_REV_4.0.2<br/>
          ENCRYPT_AES_256
        </div>
      </div>
    </div>
  );
};

export default TerminalForm;
