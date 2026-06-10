import React, { useState, useEffect, useRef } from 'react';
import { useAppState } from '../../context/AppState';
import { MessageSquare, Send } from 'lucide-react';

const MatrixText = ({ text }) => {
  const [display, setDisplay] = useState('');
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>[]{}/?*!@#$%^&";

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplay(
        text.split("")
          .map((letter, index) => {
            if (index < iteration) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 30);
    return () => clearInterval(interval);
  }, [text]);

  return <span>{display}</span>;
};

const ChatSystem = () => {
  const { messages, sendMessage, user, activeRole } = useAppState();
  const [input, setInput] = useState('');
  const scrollRef = useRef();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendMessage({
      senderId: user.fullname,
      text: input,
      timestamp: Date.now()
    });
    setInput('');
  };

  return (
    <div className="fixed bottom-8 left-8 w-[300px] h-[400px] terminal-border flex flex-col z-30 pointer-events-auto">
      <div className="p-3 border-b border-foreground/20 flex items-center gap-2 bg-background/50">
        <MessageSquare size={14} className={activeRole === 'client' ? 'text-electric-amber' : 'text-cyber-crimson'} />
        <span className="text-[10px] uppercase tracking-widest font-bold">Encrypted_Channel</span>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
        {messages.map((msg, i) => (
          <div key={i} className={`flex flex-col ${msg.senderId === user?.fullname ? 'items-end' : 'items-start'}`}>
            <div className="text-[8px] uppercase text-foreground/30 mb-1">{msg.senderId}</div>
            <div className={`p-2 text-xs border ${
              msg.senderId === user?.fullname
                ? (activeRole === 'client' ? 'border-electric-amber/40 bg-electric-amber/5' : 'border-cyber-crimson/40 bg-cyber-crimson/5')
                : 'border-foreground/20'
            }`}>
              <MatrixText text={msg.text} />
            </div>
          </div>
        ))}
        {messages.length === 0 && (
          <div className="text-center mt-10 text-[10px] text-foreground/20 uppercase tracking-widest">
            Waiting for transmission...
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="p-2 border-t border-foreground/20 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="ENTER_DATA..."
          className="flex-1 bg-transparent border border-foreground/10 p-2 text-[10px] outline-none focus:border-foreground/40"
          aria-label="Message text"
        />
        <button
          type="submit"
          className="p-2 border border-foreground/10 hover:bg-foreground hover:text-background transition-all"
          aria-label="Send message"
        >
          <Send size={14} />
        </button>
      </form>
    </div>
  );
};

export default ChatSystem;
