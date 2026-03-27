"use client";

import { User, ArrowUp, ShieldCheck, GitMerge, CheckCircle, Database } from "lucide-react";
import React from "react";

export default function ArchitectureDiagram() {
  return (
    <div className="w-full flex justify-center items-center py-16 hidden md:flex">
      {/* Fixed aspect ratio container for perfect absolute positioning */}
      <div className="relative w-[1000px] h-[550px] scale-[0.80] lg:scale-100 origin-top text-white">
        
        {/* ================= SVG CONNECTIONS ================= */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" viewBox="0 0 1000 550">
          <defs>
            <linearGradient id="line-grad-horizontal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(109,59,239,0.8)" />
              <stop offset="100%" stopColor="rgba(178,197,255,0.8)" />
            </linearGradient>
            <linearGradient id="line-grad-vertical" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(109,59,239,0.8)" />
              <stop offset="100%" stopColor="rgba(109,59,239,0.2)" />
            </linearGradient>
            
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="glow-strong" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="10" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* 1. User Input to Diamond */}
          <line x1="320" y1="120" x2="400" y2="120" stroke="url(#line-grad-horizontal)" strokeWidth="2" filter="url(#glow)" />
          
          {/* 2. Diamond to Shield */}
          <line x1="450" y1="120" x2="520" y2="120" stroke="url(#line-grad-horizontal)" strokeWidth="2" filter="url(#glow)" />
          
          {/* 3. User Input down to User Auth */}
          <line x1="200" y1="150" x2="200" y2="230" stroke="url(#line-grad-vertical)" strokeWidth="2" filter="url(#glow)" />
          
          {/* 4. Shield down to Vault Stack (Dotted) */}
          <line x1="560" y1="180" x2="560" y2="220" stroke="url(#line-grad-vertical)" strokeWidth="2" strokeDasharray="4 4" filter="url(#glow)" />
          
          {/* 5. Vault Nodes to Merger */}
          {/* From Token Vault (top block) */}
          <path d="M 670 260 L 740 260 L 740 120 L 760 120" fill="none" stroke="rgba(178,197,255,0.6)" strokeWidth="2" strokeDasharray="4 4" filter="url(#glow)" />
          {/* From Async Auth (mid block) */}
          <path d="M 670 410 L 725 410 L 725 120 L 760 120" fill="none" stroke="rgba(178,197,255,0.5)" strokeWidth="2" strokeDasharray="4 4" filter="url(#glow)" />
          {/* From FGA (bottom block) */}
          <path d="M 670 480 L 710 480 L 710 120 L 760 120" fill="none" stroke="rgba(178,197,255,0.4)" strokeWidth="2" strokeDasharray="4 4" filter="url(#glow)" />
          
          {/* 6. Merger to Output */}
          <line x1="770" y1="120" x2="790" y2="120" stroke="url(#line-grad-horizontal)" strokeWidth="2" filter="url(#glow)" />

          {/* SVG Connection Nodes (small glowing circles) */}
          <circle cx="200" cy="150" r="4" fill="#a78bfa" filter="url(#glow)" />
          <circle cx="760" cy="120" r="4" fill="#a78bfa" filter="url(#glow)" />
        </svg>

        {/* ================= HTML ELEMENTS ================= */}
        
        {/* 1. User Input Box */}
        <div 
          className="absolute left-[20px] top-[90px] w-[300px] h-[60px] rounded-[30px] flex items-center justify-between px-2 bg-[#0c0c0c]/80 backdrop-blur-md border border-[rgba(167,139,250,0.3)] shadow-[0_0_30px_rgba(109,59,239,0.3)] z-10 transition-transform hover:-translate-y-1"
        >
          {/* Inner purple glow overlay */}
          <div className="absolute inset-0 rounded-[30px] bg-gradient-to-r from-[rgba(109,59,239,0.15)] to-transparent pointer-events-none" />
          
          <div className="flex items-center gap-4 z-10 pl-2">
            <div className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.1)] border border-[rgba(255,255,255,0.15)] flex items-center justify-center">
              <User size={20} className="text-[#e5e2e1]" />
            </div>
            <span className="text-sm font-medium text-[#e5e2e1]">Help me with...</span>
          </div>
          
          <div className="w-10 h-10 rounded-full bg-transparent border border-[rgba(255,255,255,0.15)] flex items-center justify-center z-10 opacity-70">
            <ArrowUp size={18} className="text-[#a78bfa]" />
          </div>
        </div>

        {/* 2. User Authentication Label */}
        <div 
          className="absolute left-[75px] top-[230px] h-[40px] px-5 rounded-full flex items-center gap-2 bg-[#0A0A0A] border border-[rgba(167,139,250,0.3)] shadow-[0_0_20px_rgba(109,59,239,0.15)] z-10"
        >
          <ShieldCheck size={14} className="text-[#a78bfa]" />
          <span className="text-[10px] sm:text-xs font-mono font-semibold tracking-widest text-[#a78bfa]">USER AUTHENTICATION</span>
        </div>

        {/* 3. Purple Diamond Node */}
        <div className="absolute left-[390px] top-[100px] w-[60px] h-[40px] z-10 flex items-center justify-center pointer-events-none">
          {/* Diamond shape using CSS rotate */}
          <div className="w-8 h-8 bg-gradient-to-br from-[#c4b5fd] to-[#6d3bef] rotate-45 rounded-sm shadow-[0_0_30px_#6d3bef]" />
        </div>

        {/* 4. Center Glowing Shield */}
        <div className="absolute left-[500px] top-[60px] w-[120px] h-[120px] z-20 flex items-center justify-center">
          {/* Intense backlight */}
          <div className="absolute inset-0 bg-[#c4b5fd] blur-[40px] opacity-40 rounded-full pointer-events-none" />
          
          {/* Shield Icon styling to match the geometric crest */}
          <div className="relative w-24 h-28 flex flex-col items-center justify-center">
             <svg viewBox="0 0 100 120" className="w-full h-full drop-shadow-[0_0_15px_rgba(196,181,253,0.8)]">
                <path d="M50 0 C50 0 90 20 90 20 C90 70 50 120 50 120 C50 120 10 70 10 20 C10 20 50 0 50 0 Z" fill="rgba(10,10,10,0.9)" stroke="url(#line-grad-vertical)" strokeWidth="4"/>
                <path d="M50 10 C50 10 80 25 80 25 C80 65 50 105 50 105 C50 105 20 65 20 25 C20 25 50 10 50 10 Z" fill="url(#line-grad-horizontal)" opacity="0.9"/>
             </svg>
          </div>
        </div>

        {/* 5. Token Vault Stack */}
        <div className="absolute left-[450px] top-[220px] w-[220px] flex flex-col z-10">
          {/* Top Block: Token Vault */}
          <div className="w-full p-4 bg-[#0a0a0a]/90 backdrop-blur-xl border border-[rgba(255,255,255,0.1)] rounded-t-xl rounded-b shadow-[0_-15px_40px_rgba(109,59,239,0.2)]">
            <div className="flex items-center justify-between mb-4">
              <GitMerge size={14} className="text-[#a78bfa] -rotate-90" />
              <span className="text-[10px] font-mono font-semibold tracking-widest text-[#a78bfa]">TOKEN VAULT</span>
            </div>
            
            {/* 3x4 Grid of Real Logos */}
            <div className="grid grid-cols-4 gap-2">
              {[
                "gmail", "googledrive", "microsoft", "notion",
                "reddit", "asana", "azuredevops", "slack",
                "jira", "dropbox", "googlecalendar", "salesforce"
              ].map((logo) => (
                <div key={logo} className="w-8 h-8 rounded bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.05)] flex items-center justify-center transition-transform hover:scale-110">
                  {/* Using single white/colored logos from simpleicons CDN */}
                  <img 
                    src={logo === 'notion' || logo === 'github' ? `https://cdn.simpleicons.org/${logo}/white` : `https://cdn.simpleicons.org/${logo}`} 
                    alt={logo} 
                    className="w-4 h-4" 
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Middle Block: Async Auth */}
          <div className="w-full mt-2 p-3 bg-[#0a0a0a]/90 backdrop-blur-xl border border-[rgba(255,255,255,0.1)] rounded shadow-[0_5px_15px_rgba(0,0,0,0.5)] flex items-center justify-between">
            <CheckCircle size={14} className="text-white opacity-70" />
            <span className="text-[10px] font-mono font-semibold tracking-widest text-white opacity-90">ASYNC AUTH</span>
          </div>

          {/* Bottom Block: FGA FOR RAG */}
          <div className="w-full mt-2 p-3 bg-[#0a0a0a]/90 backdrop-blur-xl border border-[rgba(255,255,255,0.1)] rounded-t rounded-b-xl shadow-[0_5px_15px_rgba(0,0,0,0.5)] flex items-center justify-between">
            <Database size={14} className="text-white opacity-70" />
            <span className="text-[10px] font-mono font-semibold tracking-widest text-white opacity-90">FGA FOR RAG</span>
          </div>
        </div>

        {/* 6. Agent Output Box */}
        <div 
          className="absolute left-[790px] top-[80px] w-[260px] h-[80px] rounded-xl flex flex-col justify-center px-4 bg-[#0c0c0c]/80 backdrop-blur-md border border-[rgba(167,139,250,0.5)] shadow-[0_0_30px_rgba(109,59,239,0.2)] z-10 transition-transform hover:-translate-y-1"
        >
          {/* Inner purple glow overlay */}
          <div className="absolute inset-0 rounded-xl bg-gradient-to-l from-[rgba(109,59,239,0.1)] to-transparent pointer-events-none" />
          
          <div className="relative z-10 flex flex-col gap-2">
            {/* Small diamond icon */}
            <div className="w-4 h-4 bg-gradient-to-br from-[#c4b5fd] to-[#6d3bef] rotate-45 rounded-[2px] shadow-[0_0_10px_#6d3bef]" />
            <span className="text-sm font-medium text-[#e5e2e1]">Agent has completed your request.</span>
          </div>
        </div>

      </div>
    </div>
  );
}
