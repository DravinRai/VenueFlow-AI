import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Map, Zap, Navigation, ArrowRight, MapPin, Send } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

function Card({ className, children }) {
  return (
    <div className={cn("bg-[#131313] border border-neutral-800/80 rounded-3xl p-5 md:p-6 shadow-2xl transition-all hover:border-neutral-700/80 group", className)}>
      {children}
    </div>
  )
}

function Badge({ text, color }) {
  const colorMap = {
    emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    rose: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    amber: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  }
  return (
    <span className={cn("px-2.5 py-1 rounded-full text-xs font-medium border", colorMap[color])}>
      {text}
    </span>
  )
}

function HeatmapCard() {
  return (
    <Card className="col-span-1 md:col-span-2 row-span-2 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 z-0 transition-opacity duration-1000 group-hover:opacity-100 opacity-50"></div>
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Map className="w-5 h-5 text-indigo-400" />
              Live Crowd Heatmap
            </h2>
            <p className="text-sm text-neutral-400 mt-0.5">Real-time stadium density</p>
          </div>
          <Badge text="Live" color="emerald" />
        </div>
        
        {/* Stadium Simulation */}
        <div className="flex-1 relative bg-neutral-950/50 rounded-2xl border border-neutral-800/50 flex items-center justify-center p-4 overflow-hidden mt-2">
          {/* A simple geometric stadium abstract layout */}
          <div className="relative w-full max-w-[300px] aspect-[4/3] border-2 border-neutral-800 rounded-[3rem] p-6 flex flex-col items-center justify-center">
             {/* Center field */}
             <div className="w-full h-12 border border-neutral-700/50 rounded-full flex items-center justify-center mb-1">
                <div className="w-16 h-16 border border-neutral-700/50 rounded-full"></div>
             </div>
             
             {/* Hotzones */}
             <motion.div 
               animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }} 
               transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
               className="absolute top-4 left-6 w-16 h-16 bg-rose-500/30 blur-xl rounded-full"
             />
             <motion.div 
               animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0.9, 0.6] }} 
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
               className="absolute bottom-8 right-8 w-20 h-20 bg-orange-500/30 blur-2xl rounded-full"
             />
             <motion.div 
               animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }} 
               transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", delay: 0.5 }}
               className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-emerald-500/20 blur-xl rounded-full"
             />
             
             {/* Markers */}
             <div className="absolute top-8 left-10 flex flex-col items-center z-10 w-28">
               <div className="relative">
                 <div className="w-2.5 h-2.5 rounded-full bg-rose-500 absolute -top-1 -left-1 opacity-50 animate-ping"></div>
                 <div className="w-2.5 h-2.5 rounded-full bg-rose-500 relative"></div>
               </div>
               <span className="text-[10px] text-rose-300 mt-1.5 font-medium bg-rose-500/10 border border-rose-500/20 px-1.5 py-0.5 rounded shadow-sm text-center">Gate A (102%)</span>
             </div>
             
             <div className="absolute bottom-12 right-12 flex flex-col items-center z-10 w-28">
               <div className="relative">
                 <div className="w-2.5 h-2.5 rounded-full bg-orange-500 absolute -top-1 -left-1 opacity-50 animate-ping" style={{animationDelay: '1s'}}></div>
                 <div className="w-2.5 h-2.5 rounded-full bg-orange-500 relative"></div>
               </div>
               <span className="text-[10px] text-orange-300 mt-1.5 font-medium bg-orange-500/10 border border-orange-500/20 px-1.5 py-0.5 rounded shadow-sm text-center">Concession D</span>
             </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

function WaitTimesCard() {
  const times = [
    { label: "Restrooms (North)", time: "2 min", trend: "down", color: "text-emerald-400 -ml-1 text-lg font-semibold" },
    { label: "Concessions (Main)", time: "12 min", trend: "up", color: "text-rose-400 -ml-1 text-lg font-semibold" },
    { label: "Exit Gate East", time: "5 min", trend: "stable", color: "text-amber-400 -ml-1 text-lg font-semibold" },
  ];
  return (
    <Card className="col-span-1 row-span-1 flex flex-col">
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-amber-400" />
          Smart Wait Times
        </h2>
      </div>
      <div className="flex-1 space-y-3 flex flex-col justify-center mt-2">
        {times.map((item, i) => (
          <div key={i} className="flex items-center justify-between p-3 rounded-2xl bg-neutral-950/80 border border-neutral-800/80 hover:border-neutral-700 transition-colors">
            <span className="text-sm font-medium text-neutral-300">{item.label}</span>
            <div className={item.color}>
              {item.time}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ConciergeCard() {
  return (
    <Card className="col-span-1 row-span-2 flex flex-col relative overflow-hidden">
      <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-purple-500/10 blur-[50px] rounded-full pointer-events-none transition-all duration-1000 group-hover:bg-purple-500/20"></div>
      <div className="mb-5 z-10">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <Zap className="w-5 h-5 text-purple-400" />
          AI Event Concierge
        </h2>
        <p className="text-sm text-neutral-400 mt-0.5">Attendee assistant</p>
      </div>
      
      {/* Chat Area */}
      <div className="flex-1 flex flex-col gap-3 z-10 overflow-hidden relative">
        <div className="flex-1 flex flex-col gap-3.5 bg-neutral-950/60 rounded-2xl border border-neutral-800/50 p-4 -mx-1 overflow-y-auto custom-scrollbar">
           {/* Messages */}
           <div className="self-end bg-neutral-800 text-white p-3 rounded-2xl rounded-tr-sm text-sm max-w-[85%] shadow-sm leading-relaxed">
             Where is the nearest merch stand?
           </div>
           
           <motion.div 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.4 }}
             className="self-start bg-purple-500/10 border border-purple-500/20 text-neutral-200 p-3 rounded-2xl rounded-tl-sm text-sm max-w-[95%] shadow-sm leading-relaxed backdrop-blur-sm"
           >
             <p>The nearest open merch stand is located at <span className="text-purple-300 font-semibold bg-purple-500/10 px-1 rounded">Section 114</span>. Wait time is under 3 minutes.</p>
           </motion.div>
        </div>
        
        {/* Input */}
        <div className="relative mt-2">
          <input 
            type="text" 
            placeholder="Ask AI..." 
            className="w-full bg-neutral-950/80 border border-neutral-800 rounded-xl py-3.5 pl-4 pr-12 text-sm text-white focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all placeholder:text-neutral-600"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-purple-500 text-white rounded-lg hover:bg-purple-400 transition-colors shadow-lg shadow-purple-500/20">
            <Send className="w-4 h-4 ml-0.5" />
          </button>
        </div>
      </div>
    </Card>
  )
}

function RoutingCard() {
  return (
    <Card className="col-span-1 row-span-1 flex flex-col justify-between bg-gradient-to-br from-[#131313] to-sky-950/20">
      <div className="space-y-1">
        <h2 className="text-lg font-semibold text-white flex items-center gap-2">
          <Navigation className="w-5 h-5 text-sky-400" />
          Smart Routing
        </h2>
        <p className="text-sm text-neutral-400 mt-0.5">Fastest exit path calculation</p>
      </div>
      
      <div className="mt-5 p-4 rounded-2xl bg-sky-500/5 border border-sky-500/20 backdrop-blur-sm group-hover:bg-sky-500/10 transition-colors">
         <div className="flex items-center gap-3.5 mb-2.5">
           <div className="w-10 h-10 rounded-full bg-sky-500/20 flex flex-shrink-0 items-center justify-center border border-sky-500/20 shadow-[0_0_15px_rgba(14,165,233,0.2)]">
             <MapPin className="w-4 h-4 text-sky-400" />
           </div>
           <div>
             <div className="text-[15px] font-semibold text-white leading-tight">Route to West Garage</div>
             <div className="text-xs text-sky-400 font-medium tracking-wide mt-1">VIA GATE C • ZERO DELAY</div>
           </div>
         </div>
         <div className="flex items-center justify-between mt-4 text-xs font-semibold text-neutral-500 px-1 uppercase tracking-wider">
           <span>Current Loc</span>
           <div className="flex-1 px-4 relative flex items-center">
             <div className="w-full h-px bg-neutral-800/80"></div>
             <motion.div 
               initial={{ left: "10%" }}
               animate={{ left: "90%" }}
               transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
               className="absolute -top-1.5"
             >
               <ArrowRight className="w-3 h-3 text-sky-400" />
             </motion.div>
           </div>
           <span className="text-sky-400">Exit C</span>
         </div>
      </div>
    </Card>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 p-6 md:p-10 lg:p-12 font-sans selection:bg-purple-500/30 overflow-x-hidden">
      <div className="max-w-[1200px] mx-auto space-y-10">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
              VenueFlow <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">AI</span>
            </h1>
            <p className="text-neutral-400 text-sm md:text-base flex items-center gap-2.5 font-medium">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              Live from PromptWars Arena
            </p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <button className="flex-1 md:flex-none px-5 py-2.5 rounded-full border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 text-sm font-semibold transition-all shadow-sm hover:shadow-md hover:border-neutral-700 text-white">
              Manage Venue
            </button>
            <button className="flex-1 md:flex-none px-5 py-2.5 rounded-full bg-white text-black hover:bg-neutral-200 text-sm font-semibold transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)]">
              Run Simulation
            </button>
          </div>
        </header>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[minmax(280px,auto)] gap-5 lg:gap-6">
          <HeatmapCard />
          <WaitTimesCard />
          <ConciergeCard />
          <RoutingCard />
        </div>
      </div>
    </div>
  );
}
