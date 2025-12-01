import React, { useState } from 'react';
import { InvitationData, Variant } from './types';
import { Editor } from './components/Editor';
import { Preview } from './components/Preview';

// Custom Styles injected as a string to avoid external CSS files
const customStyles = `
  .font-minecraft-title {
    font-family: 'Press Start 2P', cursive;
  }
  .font-minecraft-text {
    font-family: 'VT323', monospace;
  }
  
  .hazard-border {
    background: repeating-linear-gradient(
      45deg,
      #facc15,
      #facc15 15px,
      #000 15px,
      #000 30px
    );
  }

  .creeper-face {
    transition: all 0.3s ease;
  }
  
  .creeper-container:hover .creeper-face {
    filter: drop-shadow(0 0 15px white);
    transform: scale(1.05);
  }
  
  .pixel-btn {
    box-shadow: inset -4px -4px 0px 0px rgba(0,0,0,0.5);
  }
  .pixel-btn:active {
    box-shadow: inset 4px 4px 0px 0px rgba(0,0,0,0.5);
  }

  .shape-rendering-crispEdges {
    shape-rendering: crispEdges;
  }

  /* PRINT STYLES */
  @media print {
    body {
      background-color: #18181b !important;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    .no-print {
      display: none !important;
    }
    .print-area {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: #18181b;
      margin: 0;
      padding: 0;
      border: none;
      overflow: visible;
      min-height: 100vh;
    }
    .print-card {
      transform: scale(1) !important;
      box-shadow: none !important;
      margin: auto;
      width: 100%;
      max-width: 600px;
    }
  }
`;

const App: React.FC = () => {
  const [variant, setVariant] = useState<Variant>('A');
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState<InvitationData>({
    name: 'STEVE',
    age: '10',
    date: '20. ŘÍJNA',
    time: '14:00 - 18:00',
    location: 'HERNA GALAXY, ULICE KOSTIČKOVÁ 8',
    rsvp: 'MAMCE NA TEL. 123 456 789',
    note: 'PŘINES SI VLASTNÍ KRUMPÁČ!'
  });

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const text = `🟩 MINECRAFT PÁRTY! 🟩\n\n${variant === 'A' ? 'Sssssss... BOOM! TATO PÁRTY BUDE BOMBA!' : '⚠️ POZOR! NEBEZPEČÍ ZÁBAVY! ⚠️'}\n\n${formData.name} slaví narozeniny (Level ${formData.age})!\n\n📅 Kdy: ${formData.date}\n⏰ Čas: ${formData.time}\n🗺️ Kde: ${formData.location}\n📞 RSVP: ${formData.rsvp}\n\n${formData.note}\n\nNenech si ujít tenhle BOOM! 🧨`;
    
    // Fallback function
    const fallbackCopy = () => {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        textArea.style.top = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        try {
            const successful = document.execCommand('copy');
            if (successful) {
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            }
        } catch (err) {
            console.error('Fallback: Oops, unable to copy', err);
        }
        document.body.removeChild(textArea);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text)
            .then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            })
            .catch((err) => {
                console.warn('Clipboard API failed, using fallback', err);
                fallbackCopy();
            });
    } else {
        fallbackCopy();
    }
  };

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-900 text-white font-sans p-4 gap-8">
      <style>{customStyles}</style>
      
      <Editor 
        data={formData}
        setData={setFormData}
        variant={variant}
        setVariant={setVariant}
        onPrint={handlePrint}
        onCopy={handleCopyText}
        copied={copied}
      />
      
      <Preview 
        data={formData}
        variant={variant}
      />
    </div>
  );
};

export default App;