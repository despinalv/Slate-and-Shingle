/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Download, Phone, Mail } from 'lucide-react';

const MILESTONES = [
  "Job Approved",
  "Materials Ordered",
  "Permitting",
  "Job Scheduled",
  "Job In Progress",
  "In Progress Inspection",
  "Final Inspection",
  "Job Completed",
  "Paid in Full"
];

const MOCK_PROJECT = {
  id: "8812",
  currentMilestoneIndex: 4, // "Job In Progress"
  heroImage: "https://picsum.photos/seed/roofing/1920/1080?grayscale",
  gallery: [
    "https://picsum.photos/seed/roof1/800/450?grayscale",
    "https://picsum.photos/seed/roof2/800/450?grayscale",
    "https://picsum.photos/seed/roof3/800/450?grayscale",
    "https://picsum.photos/seed/roof4/800/450?grayscale",
  ],
  manager: {
    name: "Sarah Jenkins",
    email: "sarah@slateandshingle.com",
    phone: "(555) 123-4567"
  },
  documents: [
    { name: "Permit PDF", url: "#" },
    { name: "Warranty Certificate", url: "#" },
    { name: "Initial Estimate", url: "#" }
  ]
};

function Header({ projectId }: { projectId: string }) {
  return (
    <header className="flex justify-between items-center py-6 px-6 md:px-12 border-b-[0.5px] border-black/10 bg-white sticky top-0 z-50">
      <div className="font-semibold tracking-widest uppercase text-sm">
        Slate & Shingle
      </div>
      <div className="text-gray-medium text-sm tracking-wider">
        Project #{projectId}
      </div>
    </header>
  );
}

function HeroStatus({ currentMilestone, imageUrl }: { currentMilestone: string, imageUrl: string }) {
  return (
    <section className="relative w-full h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={imageUrl} 
          alt="Project Site" 
          className="w-full h-full object-cover opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>
      <div className="relative z-10 text-center px-4">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-white text-4xl md:text-6xl lg:text-7xl font-light tracking-tighter uppercase"
        >
          Your Roof Is<br />
          <span className="font-medium">{currentMilestone}</span>
        </motion.h1>
      </div>
    </section>
  );
}

function Timeline({ currentIndex }: { currentIndex: number }) {
  return (
    <section className="py-16 px-6 md:px-12 bg-white border-b-[0.5px] border-black/10 overflow-x-auto">
      <div className="max-w-7xl mx-auto">
        <div className="relative flex items-center min-w-[800px] py-8">
          {/* The 1px horizontal line */}
          <div className="absolute left-0 right-0 h-[1px] bg-black/20 top-1/2 -translate-y-1/2 z-0" />
          
          {/* The filled line up to current progress */}
          <div 
            className="absolute left-0 h-[1px] bg-black top-1/2 -translate-y-1/2 z-0 transition-all duration-1000 ease-in-out"
            style={{ width: `${(currentIndex / (MILESTONES.length - 1)) * 100}%` }}
          />

          <div className="relative z-10 flex justify-between w-full">
            {MILESTONES.map((milestone, index) => {
              const isCompleted = index < currentIndex;
              const isActive = index === currentIndex;
              const isFuture = index > currentIndex;
              
              // Only show labels for current and next by default
              const showLabel = isActive || index === currentIndex + 1;

              return (
                <div key={milestone} className="flex flex-col items-center relative group">
                  <div className="h-8 flex items-center justify-center">
                    {isCompleted && (
                      <div className="w-1.5 h-1.5 bg-black" />
                    )}
                    {isActive && (
                      <div className="w-2.5 h-2.5 border-[1.5px] border-black bg-white" />
                    )}
                    {isFuture && (
                      <div className="w-1 h-1 bg-gray-light rounded-full" />
                    )}
                  </div>
                  
                  <div className={`absolute top-10 whitespace-nowrap text-xs tracking-wider uppercase transition-opacity duration-300
                    ${showLabel ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}
                    ${isActive ? 'font-medium text-black' : 'text-gray-medium'}
                  `}>
                    {milestone}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Gallery({ images }: { images: string[] }) {
  return (
    <section className="py-16 md:py-24 px-6 md:px-12 bg-offwhite border-b-[0.5px] border-black/10">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-sm font-medium tracking-widest uppercase mb-8">Evidence Gallery</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[2px] bg-white">
          {images.map((img, idx) => (
            <div key={idx} className="aspect-video overflow-hidden bg-gray-light">
              <img 
                src={img} 
                alt={`Project Evidence ${idx + 1}`} 
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactModule({ manager, documents }: { manager: typeof MOCK_PROJECT.manager, documents: typeof MOCK_PROJECT.documents }) {
  return (
    <section className="py-16 md:py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        
        <div>
          <h2 className="text-sm font-medium tracking-widest uppercase mb-8">Project Manager</h2>
          <div className="mb-8">
            <p className="text-2xl font-light tracking-tight mb-2">{manager.name}</p>
            <p className="text-gray-medium text-sm tracking-wide">{manager.phone}</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href={`mailto:${manager.email}`}
              className="inline-flex items-center justify-center px-8 py-4 bg-black text-white text-sm tracking-widest uppercase hover:bg-black/80 transition-colors"
            >
              <Mail className="w-4 h-4 mr-3" />
              Email Manager
            </a>
            <a 
              href={`tel:${manager.phone.replace(/[^0-9]/g, '')}`}
              className="inline-flex items-center justify-center px-8 py-4 border-[0.5px] border-black text-black text-sm tracking-widest uppercase hover:bg-gray-50 transition-colors"
            >
              <Phone className="w-4 h-4 mr-3" />
              Call Manager
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-medium tracking-widest uppercase mb-8">Documents</h2>
          <ul className="space-y-4">
            {documents.map((doc, idx) => (
              <li key={idx}>
                <a 
                  href={doc.url}
                  className="group inline-flex items-center text-lg font-light tracking-tight hover:text-gray-medium transition-colors"
                >
                  <span className="border-b border-black group-hover:border-gray-medium pb-0.5 mr-3">
                    {doc.name}
                  </span>
                  <Download className="w-4 h-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                </a>
              </li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}

function NotesSection() {
  const [notes, setNotes] = useState([
    { id: 1, text: "Will the crew need access to the backyard gate?", date: "Oct 12, 2023", status: "Answered" },
    { id: 2, text: "Please ensure the driveway is clear by 5 PM.", date: "Oct 14, 2023", status: "Pending" }
  ]);
  const [newNote, setNewNote] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    setNotes([{ id: Date.now(), text: newNote, date: "Just now", status: "Pending" }, ...notes]);
    setNewNote("");
  };

  return (
    <section className="py-16 md:py-24 px-6 md:px-12 bg-offwhite border-t-[0.5px] border-black/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h2 className="text-sm font-medium tracking-widest uppercase mb-8">Ask a Question</h2>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <textarea 
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Type your question or note here..."
              className="w-full p-4 border-[0.5px] border-black bg-white text-black placeholder:text-gray-medium focus:outline-none focus:ring-1 focus:ring-black resize-none h-32"
            />
            <button 
              type="submit"
              className="self-start px-8 py-4 bg-black text-white text-sm tracking-widest uppercase hover:bg-black/80 transition-colors"
            >
              Submit Note
            </button>
          </form>
        </div>
        <div>
           <h2 className="text-sm font-medium tracking-widest uppercase mb-8">Previous Notes</h2>
           <div className="space-y-6">
             {notes.map(note => (
               <div key={note.id} className="border-b-[0.5px] border-black/10 pb-6 last:border-0 last:pb-0">
                 <p className="text-lg font-light tracking-tight mb-2">{note.text}</p>
                 <div className="flex justify-between items-center text-xs text-gray-medium tracking-widest uppercase">
                   <span>{note.date}</span>
                   <span className={note.status === 'Answered' ? 'text-black font-medium' : ''}>{note.status}</span>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-8 px-6 md:px-12 border-t-[0.5px] border-black/10 bg-white text-center">
      <p className="text-xs text-gray-medium tracking-widest uppercase">
        &copy; {new Date().getFullYear()} Slate & Shingle Roofing. All rights reserved.
      </p>
    </footer>
  );
}

export default function App() {
  const [project, setProject] = useState<typeof MOCK_PROJECT | null>(null);

  useEffect(() => {
    // Simulate fetching data based on URL token
    const timer = setTimeout(() => {
      setProject(MOCK_PROJECT);
    }, 400);
    return () => clearTimeout(timer);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="w-4 h-4 border-[1.5px] border-black animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
      <Header projectId={project.id} />
      
      <main>
        <HeroStatus 
          currentMilestone={MILESTONES[project.currentMilestoneIndex]} 
          imageUrl={project.heroImage} 
        />
        
        <Timeline currentIndex={project.currentMilestoneIndex} />
        
        <Gallery images={project.gallery} />
        
        <ContactModule manager={project.manager} documents={project.documents} />
        
        <NotesSection />
      </main>

      <Footer />
    </div>
  );
}
