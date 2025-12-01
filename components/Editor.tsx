import React from 'react';
import { Printer, Share2, Check } from 'lucide-react';
import { EditorProps } from '../types';

export const Editor: React.FC<EditorProps> = ({ 
  data, 
  setData, 
  variant, 
  setVariant, 
  onPrint, 
  onCopy, 
  copied 
}) => {
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="w-full lg:w-1/3 bg-gray-800 p-6 rounded-lg shadow-xl border-4 border-gray-700 no-print flex flex-col h-fit">
      <h2 className="text-xl font-bold mb-4 text-green-400 font-minecraft-title flex items-center gap-2">
        <span className="text-2xl">🛠️</span> Editor
      </h2>
      
      <div className="space-y-4 mb-8">
        {/* Variant Selection */}
        <div>
          <label className="block text-gray-400 text-sm mb-1 font-minecraft-text text-lg">Varianta Textu</label>
          <div className="flex gap-2">
            <button 
              onClick={() => setVariant('A')}
              className={`flex-1 py-3 font-minecraft-title text-xs ${variant === 'A' ? 'bg-green-600 text-white' : 'bg-gray-700 text-gray-400'} pixel-btn border-2 border-black transition-all`}
            >
              A: KLASIKA
            </button>
            <button 
              onClick={() => setVariant('B')}
              className={`flex-1 py-3 font-minecraft-title text-xs ${variant === 'B' ? 'bg-orange-600 text-white' : 'bg-gray-700 text-gray-400'} pixel-btn border-2 border-black transition-all`}
            >
              B: VAROVÁNÍ
            </button>
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-400 text-sm mb-1 font-minecraft-text text-lg">Jméno</label>
            <input 
              type="text" 
              name="name" 
              value={data.name} 
              onChange={handleChange} 
              className="w-full bg-gray-900 border-2 border-gray-600 p-2 text-white font-minecraft-text text-xl focus:border-green-500 outline-none transition-colors" 
            />
          </div>
          <div>
            <label className="block text-gray-400 text-sm mb-1 font-minecraft-text text-lg">Věk (Level)</label>
            <input 
              type="text" 
              name="age" 
              value={data.age} 
              onChange={handleChange} 
              className="w-full bg-gray-900 border-2 border-gray-600 p-2 text-white font-minecraft-text text-xl focus:border-green-500 outline-none transition-colors" 
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-1 font-minecraft-text text-lg">Datum</label>
          <input 
            type="text" 
            name="date" 
            value={data.date} 
            onChange={handleChange} 
            className="w-full bg-gray-900 border-2 border-gray-600 p-2 text-white font-minecraft-text text-xl focus:border-green-500 outline-none transition-colors" 
          />
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-1 font-minecraft-text text-lg">Čas</label>
          <input 
            type="text" 
            name="time" 
            value={data.time} 
            onChange={handleChange} 
            className="w-full bg-gray-900 border-2 border-gray-600 p-2 text-white font-minecraft-text text-xl focus:border-green-500 outline-none transition-colors" 
          />
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-1 font-minecraft-text text-lg">Místo (Spawnpoint)</label>
          <input 
            type="text" 
            name="location" 
            value={data.location} 
            onChange={handleChange} 
            className="w-full bg-gray-900 border-2 border-gray-600 p-2 text-white font-minecraft-text text-xl focus:border-green-500 outline-none transition-colors" 
          />
        </div>

        <div>
          <label className="block text-gray-400 text-sm mb-1 font-minecraft-text text-lg">RSVP</label>
          <input 
            type="text" 
            name="rsvp" 
            value={data.rsvp} 
            onChange={handleChange} 
            className="w-full bg-gray-900 border-2 border-gray-600 p-2 text-white font-minecraft-text text-xl focus:border-green-500 outline-none transition-colors" 
          />
        </div>

         <div>
          <label className="block text-gray-400 text-sm mb-1 font-minecraft-text text-lg">Server Note</label>
          <input 
            type="text" 
            name="note" 
            value={data.note} 
            onChange={handleChange} 
            className="w-full bg-gray-900 border-2 border-gray-600 p-2 text-white font-minecraft-text text-xl focus:border-green-500 outline-none transition-colors" 
          />
        </div>
      </div>

      {/* Actions */}
      <div className="mt-auto pt-6 border-t-2 border-gray-700">
         <h3 className="text-lg font-bold mb-3 text-yellow-400 font-minecraft-title">📤 Akce</h3>
         <div className="flex flex-col gap-3">
            <button 
              onClick={onPrint}
              className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-500 text-white font-minecraft-title text-sm pixel-btn border-2 border-black transition-colors"
            >
              <Printer size={18} />
              STÁHNOUT / TISK (PDF)
            </button>
            
            <button 
              onClick={onCopy}
              className={`w-full flex items-center justify-center gap-2 py-3 ${copied ? 'bg-green-500' : 'bg-zinc-700 hover:bg-zinc-600'} text-white font-minecraft-title text-sm pixel-btn border-2 border-black transition-colors`}
            >
              {copied ? <Check size={18} /> : <Share2 size={18} />}
              {copied ? 'ZKOPÍROVÁNO!' : 'ZKOPÍROVAT TEXT'}
            </button>
            
            <p className="text-xs text-gray-500 text-center mt-2 font-mono">
              Tip: Pro uložení obrázku použijte funkci "Tisk" a zvolte "Uložit jako PDF".
            </p>
         </div>
      </div>
    </div>
  );
};