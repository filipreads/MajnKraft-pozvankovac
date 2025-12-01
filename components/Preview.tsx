import React from 'react';
import { Clock, MapPin, Phone, Sword, Gem } from 'lucide-react';
import { PreviewProps } from '../types';

export const Preview: React.FC<PreviewProps> = ({ data, variant }) => {
  return (
    <div className="w-full lg:w-2/3 flex items-center justify-center bg-gray-950 p-4 rounded-lg border border-gray-800 overflow-hidden relative print-area min-h-[600px]">
      {/* Abstract Background pattern simulating game world */}
      <div className="absolute inset-0 opacity-30 pointer-events-none no-print" style={{
          backgroundImage: `linear-gradient(45deg, #1a2e1a 25%, transparent 25%), linear-gradient(-45deg, #1a2e1a 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #1a2e1a 75%), linear-gradient(-45deg, transparent 75%, #1a2e1a 75%)`,
          backgroundSize: '40px 40px',
          backgroundColor: '#0f1f0f'
      }}></div>

      {/* THE INVITATION CARD */}
      <div className="relative w-full max-w-md bg-zinc-900 shadow-2xl overflow-hidden flex flex-col print-card transform transition-transform">
          
          {/* Top Hazard Border */}
          <div className="h-4 w-full hazard-border"></div>
          
          <div className="p-6 flex flex-col items-center text-center relative z-10 border-l-4 border-r-4 border-zinc-800 bg-opacity-90 bg-zinc-900 flex-grow">
              
              {/* Variant A Header */}
              {variant === 'A' && (
                <>
                  <div className="text-gray-400 font-minecraft-title text-sm mb-2 tracking-widest animate-pulse">SSSSSSS... BOOM!</div>
                  <h1 className="text-3xl md:text-4xl text-orange-500 font-minecraft-title mb-6 leading-tight drop-shadow-[4px_4px_0_rgba(0,0,0,1)]">
                      TATO PÁRTY<br/><span className="text-red-600">BUDE BOMBA!</span>
                  </h1>
                </>
              )}

              {/* Variant B Header */}
              {variant === 'B' && (
                <div className="mb-6 w-full">
                  <div className="bg-yellow-500 text-black font-minecraft-title text-xs py-1 px-2 mb-2 inline-block transform -rotate-1 border-2 border-black">
                     ⚠️ POZOR! NEBEZPEČÍ ZÁBAVY! ⚠️
                  </div>
                  <h1 className="text-3xl md:text-4xl text-white font-minecraft-title mb-2 drop-shadow-[4px_4px_0_rgba(0,0,0,1)]">
                      EPICKÁ<br/><span className="text-orange-500">EXPLOZE</span>
                  </h1>
                </div>
              )}

              {/* CREEPER FACE VISUAL */}
              <div className="creeper-container relative w-40 h-40 mb-6 cursor-pointer group">
                  {/* Particles */}
                  <div className="absolute -top-4 -left-4 w-4 h-4 bg-gray-200 opacity-50 pixel-particle-1"></div>
                  <div className="absolute top-10 -right-6 w-3 h-3 bg-orange-500 opacity-70 pixel-particle-2"></div>
                  <div className="absolute -bottom-2 -left-2 w-5 h-5 bg-yellow-600 opacity-60 pixel-particle-3"></div>
                  <div className="absolute top-0 right-0 w-full h-full bg-orange-500 opacity-0 group-hover:opacity-20 transition-opacity duration-75 animate-ping rounded-sm"></div>

                  {/* The Face SVG */}
                  <svg viewBox="0 0 8 8" className="w-full h-full creeper-face drop-shadow-2xl shape-rendering-crispEdges">
                      <rect width="8" height="8" fill="#4ade80" /> {/* Light Green Base */}
                      {/* Eyes */}
                      <rect x="1" y="2" width="2" height="2" fill="black" />
                      <rect x="5" y="2" width="2" height="2" fill="black" />
                      {/* Mouth/Nose */}
                      <rect x="3" y="4" width="2" height="1" fill="black" />
                      <rect x="2" y="5" width="4" height="1" fill="black" />
                      <rect x="2" y="6" width="1" height="1" fill="black" />
                      <rect x="5" y="6" width="1" height="1" fill="black" />
                  </svg>
              </div>

              {/* Main Content */}
              <div className="font-minecraft-text text-2xl text-white mb-2 leading-tight">
                  {variant === 'A' ? (
                      <>
                          <span className="text-green-400">{data.name}</span> dosahuje LEVELU <span className="text-yellow-400 text-3xl">{data.age}</span>!
                      </>
                  ) : (
                      <>
                          <span className="text-green-400">{data.name}</span> slaví <span className="text-yellow-400">{data.age}.</span> narozeniny!
                      </>
                  )}
              </div>
              
              <p className="font-minecraft-text text-gray-300 text-xl leading-none mb-8">
                   {variant === 'A' ? "Přijď nám pomoct odpálit tu nejlepší zábavu!" : "Nenech si ujít tenhle BOOM!"}
              </p>

              {/* Footer Details */}
              <div className="w-full bg-black/40 p-4 rounded border-2 border-zinc-700 space-y-3 text-left mt-auto">
                  <div className="flex items-center gap-3">
                      <Clock className="w-6 h-6 text-yellow-400 shrink-0" />
                      <div>
                          <p className="font-minecraft-title text-[10px] text-gray-400 uppercase">Usekni si čas</p>
                          <p className="font-minecraft-text text-xl text-white">{data.date} | {data.time}</p>
                      </div>
                  </div>

                  <div className="flex items-center gap-3">
                      <MapPin className="w-6 h-6 text-red-500 shrink-0" />
                      <div>
                           <p className="font-minecraft-title text-[10px] text-gray-400 uppercase">Spawnpoint</p>
                          <p className="font-minecraft-text text-xl text-white leading-tight">{data.location}</p>
                      </div>
                  </div>

                  <div className="flex items-center gap-3">
                      <Phone className="w-6 h-6 text-blue-400 shrink-0" />
                      <div>
                           <p className="font-minecraft-title text-[10px] text-gray-400 uppercase">Potvrď účast</p>
                          <p className="font-minecraft-text text-xl text-white">{data.rsvp}</p>
                      </div>
                  </div>

                   <div className="flex items-center gap-3 pt-2 border-t border-gray-700">
                      {data.note.includes('!') ? <Sword className="w-5 h-5 text-purple-400 shrink-0" /> : <Gem className="w-5 h-5 text-cyan-400 shrink-0" />}
                      <p className="font-minecraft-text text-lg text-gray-300 italic">"{data.note}"</p>
                  </div>
              </div>

          </div>

          {/* Bottom Hazard Border */}
          <div className="h-4 w-full hazard-border"></div>
      </div>
      
      <div className="absolute bottom-2 right-2 text-gray-600 text-xs font-mono no-print">
          Preview Mode
      </div>
    </div>
  );
};