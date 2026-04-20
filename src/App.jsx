import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Map, Zap, Navigation, ArrowRight, MapPin, Send, X } from 'lucide-react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- FIREBASE SYNC DEMONSTRATION ---
// In a real environment, you would import db and onSnapshot:
// import { db } from './firebase';
// import { collection, onSnapshot } from 'firebase/firestore';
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
    <span className={cn("px-2.5 py-1 rounded-full text-xs font-bold border", colorMap[color])}>
      {text}
    </span>
  )
}

// Custom Hook for Simulated Data
function useVenueData() {
  const [waitTimes, setWaitTimes] = useState([
    { id: 'north_restroom', label: "Restrooms (North)", time: 2, trend: "down" },
    { id: 'main_concessions', label: "Concessions (Main)", time: 12, trend: "up" },
    { id: 'east_gate', label: "Exit Gate East", time: 5, trend: "stable" },
  ]);

  const [heatmapData, setHeatmapData] = useState([
    { id: 'zone_a', name: 'Gate A', density: 102, status: 'critical' },
    { id: 'zone_d', name: 'Concession D', density: 45, status: 'normal' },
    { id: 'zone_center', name: 'Center Field', density: 80, status: 'high' },
  ]);

  useEffect(() => {
    // --- FIREBASE REALTIME SYNC (Commented out for mock data demo) ---
    /*
    const unsubscribe = onSnapshot(collection(db, 'venue_live_stats'), (snapshot) => {
      // In production, syncs from the 'venue_live_stats' collection
      const stats = snapshot.docs.map(doc => doc.data());
      // 1. Process and update setWaitTimes(stats.waitTimes)
      // 2. Process and update setHeatmapData(stats.heatmapData)
    });
    // return () => unsubscribe();
    */

    const interval = setInterval(() => {
      setWaitTimes(prev => prev.map(item => {
        const diff = Math.floor(Math.random() * 5) - 2; // Change between -2 and 2
        let newTime = Math.max(0, item.time + diff);
        let newTrend = diff > 0 ? 'up' : diff < 0 ? 'down' : 'stable';
        return { ...item, time: newTime, trend: newTrend };
      }));

      setHeatmapData(prev => prev.map(zone => {
        const diff = Math.floor(Math.random() * 11) - 5; // Change between -5 and 5
        let newDensity = Math.max(10, Math.min(150, zone.density + diff));
        let newStatus = newDensity > 100 ? 'critical' : newDensity > 70 ? 'high' : 'normal';
        return { ...zone, density: newDensity, status: newStatus };
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return { waitTimes, heatmapData };
}

function HeatmapCard({ heatmapData }) {
  const [activeZone, setActiveZone] = useState(null);

  const gateA = heatmapData.find(d => d.id === 'zone_a');
  const concessionD = heatmapData.find(d => d.id === 'zone_d');
  const centerZone = heatmapData.find(d => d.id === 'zone_center');

  return (
    <Card className="col-span-1 md:col-span-2 row-span-2 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 z-0 transition-opacity duration-1000 group-hover:opacity-100 opacity-50"></div>
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Map className="w-5 h-5 text-indigo-400" aria-hidden="true" />
              Live Crowd Heatmap
            </h2>
            <p className="text-sm text-neutral-400 mt-0.5">Real-time stadium density</p>
          </div>
          <Badge text="Live" color="emerald" />
        </div>
        
        {/* Stadium Simulation with Google Maps Integration */}
        <div className="flex-1 relative bg-neutral-950/50 rounded-2xl border border-neutral-800/50 flex items-center justify-center p-2 overflow-hidden mt-2">
          
          <div 
            className="relative w-full h-full min-h-[240px] rounded-xl overflow-hidden shadow-inner"
            role="region"
            aria-label="Interactive Google Stadium Map"
          >
             {/* Google Maps Embed - Styled to look like a high-end overlay with invert/dark mode filters */}
             <iframe 
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1511.066491763784!2d-73.99432658428543!3d40.75051993437508!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25a21fb011c85%3A0x33df10e4976faf8e!2sMadison%20Square%20Garden!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
               className="absolute inset-0 w-full h-full border-0 pointer-events-auto" 
               style={{ filter: 'invert(100%) hue-rotate(180deg) brightness(85%) contrast(120%)' }} 
               allowFullScreen="" 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
             ></iframe>
             
             {/* Dark Overlay for better contrast with our heatmap UI */}
             <div className="absolute inset-0 bg-neutral-950/50 pointer-events-none mix-blend-multiply border border-white/5 rounded-xl"></div>
             
             {/* Hotzones */}
             <motion.button 
               aria-label={`View details for Gate A, Density ${gateA?.density}%`}
               aria-expanded={activeZone === 'zone_a'}
               onClick={() => setActiveZone(activeZone === 'zone_a' ? null : 'zone_a')}
               animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }} 
               transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
               className={`absolute top-4 left-6 w-16 h-16 rounded-full cursor-pointer hover:bg-white/20 transition-colors z-10 focus:outline-none focus:ring-2 focus:ring-white ${gateA?.status === 'critical' ? 'bg-rose-500/40 blur-xl' : gateA?.status === 'high' ? 'bg-amber-500/40 blur-xl' : 'bg-emerald-500/40 blur-xl'}`}
             />
             <motion.button 
               aria-label={`View details for Concession D, Density ${concessionD?.density}%`}
               aria-expanded={activeZone === 'zone_d'}
               onClick={() => setActiveZone(activeZone === 'zone_d' ? null : 'zone_d')}
               animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0.9, 0.6] }} 
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
               className={`absolute bottom-8 right-8 w-20 h-20 rounded-full cursor-pointer hover:bg-white/20 transition-colors z-10 focus:outline-none focus:ring-2 focus:ring-white ${concessionD?.status === 'critical' ? 'bg-rose-500/40 blur-2xl' : concessionD?.status === 'high' ? 'bg-amber-500/40 blur-2xl' : 'bg-emerald-500/40 blur-2xl'}`}
             />
             <motion.button 
               aria-label={`View details for Center Field, Density ${centerZone?.density}%`}
               aria-expanded={activeZone === 'zone_center'}
               onClick={() => setActiveZone(activeZone === 'zone_center' ? null : 'zone_center')}
               animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }} 
               transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut", delay: 0.5 }}
               className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full cursor-pointer hover:bg-white/20 transition-colors z-10 focus:outline-none focus:ring-2 focus:ring-white ${centerZone?.status === 'critical' ? 'bg-rose-500/30 blur-xl' : centerZone?.status === 'high' ? 'bg-amber-500/30 blur-xl' : 'bg-emerald-500/30 blur-xl'}`}
             />
             
             {/* Markers */}
             <div className="absolute top-8 left-10 flex flex-col items-center z-10 w-28 pointer-events-none">
               <div className="relative">
                 <div className={`w-3 h-3 rounded-full absolute -top-1 -left-1 opacity-60 animate-ping ${gateA?.status === 'critical' ? 'bg-rose-500' : gateA?.status === 'high' ? 'bg-amber-500' : 'bg-emerald-500'}`}></div>
                 <div className={`w-3 h-3 rounded-full relative ${gateA?.status === 'critical' ? 'bg-rose-500' : gateA?.status === 'high' ? 'bg-amber-500' : 'bg-emerald-500'}`}></div>
               </div>
               <span className={`text-[11px] mt-1.5 font-bold px-2 py-0.5 rounded shadow-sm text-center border backdrop-blur-md ${gateA?.status === 'critical' ? 'bg-rose-950/80 text-rose-300 border-rose-500/50' : gateA?.status === 'high' ? 'bg-amber-950/80 text-amber-300 border-amber-500/50' : 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50'}`}>Gate A ({gateA?.density}%)</span>
             </div>
             
             <div className="absolute bottom-12 right-12 flex flex-col items-center z-10 w-28 pointer-events-none">
               <div className="relative">
                 <div className={`w-3 h-3 rounded-full absolute -top-1 -left-1 opacity-60 animate-ping ${concessionD?.status === 'critical' ? 'bg-rose-500' : concessionD?.status === 'high' ? 'bg-amber-500' : 'bg-emerald-500'}`} style={{animationDelay: '1s'}}></div>
                 <div className={`w-3 h-3 rounded-full relative ${concessionD?.status === 'critical' ? 'bg-rose-500' : concessionD?.status === 'high' ? 'bg-amber-500' : 'bg-emerald-500'}`}></div>
               </div>
               <span className={`text-[11px] mt-1.5 font-bold px-2 py-0.5 rounded shadow-sm text-center border backdrop-blur-md ${concessionD?.status === 'critical' ? 'bg-rose-950/80 text-rose-300 border-rose-500/50' : concessionD?.status === 'high' ? 'bg-amber-950/80 text-amber-300 border-amber-500/50' : 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50'}`}>Concession D ({concessionD?.density}%)</span>
             </div>

             {/* Details Popup */}
             {activeZone && (
               <motion.div 
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm rounded-[3rem]"
               >
                 <div className="bg-neutral-900 border border-neutral-700 p-5 rounded-2xl shadow-2xl w-full max-w-[220px] relative">
                   <button 
                     onClick={() => setActiveZone(null)}
                     aria-label="Close details"
                     className="absolute top-3 right-3 text-neutral-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white rounded"
                   >
                     <X className="w-4 h-4" />
                   </button>
                   <h3 className="text-white font-bold mb-2 text-lg">{heatmapData.find(d => d.id === activeZone)?.name}</h3>
                   <div className="space-y-1.5 mb-4">
                     <p className="text-sm font-medium text-neutral-300 flex justify-between">
                       <span>Density:</span>
                       <span className="text-white font-bold">{heatmapData.find(d => d.id === activeZone)?.density}%</span>
                     </p>
                     <p className="text-sm font-medium text-neutral-300 flex justify-between">
                       <span>Status:</span>
                       <span className="capitalize text-white font-bold">
                         <span className={cn(
                           "px-1.5 py-0.5 rounded text-xs",
                           heatmapData.find(d => d.id === activeZone)?.status === 'critical' ? 'bg-rose-500/20 text-rose-300' :
                           heatmapData.find(d => d.id === activeZone)?.status === 'high' ? 'bg-amber-500/20 text-amber-300' :
                           'bg-emerald-500/20 text-emerald-300'
                         )}>
                           {heatmapData.find(d => d.id === activeZone)?.status}
                         </span>
                       </span>
                     </p>
                   </div>
                 </div>
               </motion.div>
             )}
          </div>
        </div>
      </div>
    </Card>
  )
}

function WaitTimesCard({ waitTimes }) {
  const getColorClasses = (time) => {
    if (time > 10) return "text-rose-400";
    if (time > 5) return "text-amber-400";
    return "text-emerald-400";
  };

  return (
    <Card className="col-span-1 row-span-1 flex flex-col">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-amber-400" aria-hidden="true" />
          Smart Wait Times
        </h2>
      </div>
      <div 
        className="flex-1 space-y-3 flex flex-col justify-center mt-2"
        aria-live="polite"
        aria-atomic="true"
      >
        {waitTimes.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-3 rounded-2xl bg-neutral-950/80 border border-neutral-800/80 hover:border-neutral-700 transition-colors">
            <span className="text-sm font-bold text-neutral-200">{item.label}</span>
            <div className={cn("-ml-1 text-lg font-bold", getColorClasses(item.time))}>
              {item.time} min
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

function ConciergeCard() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi there! I'm the VenueFlow AI Concierge. How can I help you navigate Stadium X?", sender: "ai" }
  ]);
  const [inputText, setInputText] = useState("");

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMsg = { id: Date.now(), text: inputText, sender: "user" };
    setMessages(prev => [...prev, userMsg]);
    setInputText("");

    // AI Logic Simulation
    setTimeout(() => {
      let aiText = "I'm not sure about that. Try asking about restrooms, food, or merch!";
      const lowerInput = inputText.toLowerCase();
      
      if (lowerInput.includes('restroom') || lowerInput.includes('bathroom') || lowerInput.includes('toilet')) {
        aiText = "The nearest restroom is the North Restroom. The current wait time is around 2 minutes.";
      } else if (lowerInput.includes('merch') || lowerInput.includes('shop') || lowerInput.includes('store')) {
         aiText = "The nearest open merch stand is located at Section 114. Wait time is under 3 minutes.";
      } else if (lowerInput.includes('food') || lowerInput.includes('snack') || lowerInput.includes('eat') || lowerInput.includes('concession')) {
         aiText = "The Main Concessions stand is closest, but it's quite busy (12 min wait). I recommend Concession D for a shorter wait.";
      } else if (lowerInput.includes('exit') || lowerInput.includes('leave')) {
         aiText = "The fastest exit from your current location is Exit Gate East. Wait time is 5 minutes.";
      }

      const aiMsg = { id: Date.now() + 1, text: aiText, sender: "ai" };
      setMessages(prev => [...prev, aiMsg]);
    }, 800);
  };

  return (
    <Card className="col-span-1 row-span-2 flex flex-col relative overflow-hidden">
      <div className="absolute top-[-50px] right-[-50px] w-48 h-48 bg-purple-500/10 blur-[50px] rounded-full pointer-events-none transition-all duration-1000 group-hover:bg-purple-500/20"></div>
      <div className="mb-5 z-10">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Zap className="w-5 h-5 text-purple-400" aria-hidden="true" />
          AI Event Concierge
        </h2>
        <p className="text-sm text-neutral-400 mt-0.5">Stadium X virtual assistant</p>
      </div>
      
      {/* Chat Area */}
      <div className="flex-1 flex flex-col gap-3 z-10 overflow-hidden relative">
        <div 
          className="flex-1 flex flex-col gap-3.5 bg-neutral-950/60 rounded-2xl border border-neutral-800/50 p-4 -mx-1 overflow-y-auto custom-scrollbar"
          aria-live="polite"
          role="log"
        >
           {messages.map(msg => (
             <motion.div 
               key={msg.id}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.3 }}
               className={msg.sender === "user"
                 ? "self-end bg-neutral-800 text-white font-medium p-3 rounded-2xl rounded-tr-sm text-sm max-w-[85%] shadow-sm leading-relaxed"
                 : "self-start bg-purple-500/10 border border-purple-500/20 text-neutral-100 font-medium p-3 rounded-2xl rounded-tl-sm text-sm max-w-[95%] shadow-sm leading-relaxed backdrop-blur-sm"}
             >
               {msg.text}
             </motion.div>
           ))}
        </div>
        
        {/* Input */}
        <div className="relative mt-2">
          <input 
            type="text" 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask AI..." 
            aria-label="Ask the AI Event Concierge a question"
            className="w-full bg-neutral-950/80 border border-neutral-700/80 rounded-xl py-3.5 pl-4 pr-12 text-sm text-white font-medium focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/50 transition-all placeholder:text-neutral-500 shadow-sm"
          />
          <button 
            onClick={handleSend}
            aria-label="Send message"
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-neutral-900 transition-colors shadow-lg shadow-purple-900/20"
          >
            <Send className="w-4 h-4 ml-0.5" aria-hidden="true" />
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
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Navigation className="w-5 h-5 text-sky-400" aria-hidden="true" />
          Smart Routing
        </h2>
        <p className="text-sm text-neutral-400 mt-0.5">Fastest exit path calculation</p>
      </div>
      
      <div 
        className="mt-5 p-4 rounded-2xl bg-sky-500/5 border border-sky-500/30 backdrop-blur-sm group-hover:bg-sky-500/10 transition-colors"
        role="region"
        aria-label="Current routing path"
      >
         <div className="flex items-center gap-3.5 mb-2.5">
           <div className="w-10 h-10 rounded-full bg-sky-500/20 flex flex-shrink-0 items-center justify-center border border-sky-500/30 shadow-[0_0_15px_rgba(14,165,233,0.3)]">
             <MapPin className="w-4 h-4 text-sky-300" aria-hidden="true" />
           </div>
           <div>
             <div className="text-[15px] font-bold text-white leading-tight">Route to West Garage</div>
             <div className="text-xs text-sky-400 font-bold tracking-wide mt-1">VIA GATE C • ZERO DELAY</div>
           </div>
         </div>
         <div className="flex items-center justify-between mt-4 text-xs font-bold text-neutral-400 px-1 uppercase tracking-wider">
           <span>Current Loc</span>
           <div className="flex-1 px-4 relative flex items-center" aria-hidden="true">
             <div className="w-full h-px bg-neutral-700"></div>
             <motion.div 
               initial={{ left: "10%" }}
               animate={{ left: "90%" }}
               transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
               className="absolute -top-1.5"
             >
               <ArrowRight className="w-3 h-3 text-sky-400" />
             </motion.div>
           </div>
           <span className="text-sky-300">Exit C</span>
         </div>
      </div>
    </Card>
  )
}

export default function App() {
  const { waitTimes, heatmapData } = useVenueData();

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 p-6 md:p-10 lg:p-12 font-sans selection:bg-purple-500/30 overflow-x-hidden">
      <div className="max-w-[1200px] mx-auto space-y-10">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
              VenueFlow <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">AI</span>
            </h1>
            <p className="text-neutral-300 text-sm md:text-base flex items-center gap-2.5 font-bold">
              <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              Live from Stadium X
            </p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <button className="flex-1 md:flex-none px-5 py-2.5 rounded-full border border-neutral-700 bg-neutral-900 hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-500 text-sm font-bold transition-all shadow-sm hover:shadow-md text-white">
              Manage Venue
            </button>
            <button className="flex-1 md:flex-none px-5 py-2.5 rounded-full bg-white text-black hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-neutral-950 text-sm font-bold transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)]">
              Run Simulation
            </button>
          </div>
        </header>

        {/* Bento Grid */}
        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 auto-rows-[minmax(280px,auto)] gap-5 lg:gap-6">
          <HeatmapCard heatmapData={heatmapData} />
          <WaitTimesCard waitTimes={waitTimes} />
          <ConciergeCard />
          <RoutingCard />
        </main>
      </div>
    </div>
  );
}

