import { useState } from 'react';
import { EXPERIMENTS_DATA } from './data/experiments';
import { ExperimentViewer } from './components/ExperimentViewer';
import { VivaSuite } from './components/VivaSuite';
import { CheatSheet } from './components/CheatSheet';
import { DeploymentGuide } from './components/DeploymentGuide';
import { generateLabManualPDF } from './components/PdfGenerator';
import { FileText, Compass, Terminal, Globe, Award, Sparkles, User, GraduationCap, Download, Check } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'experiments' | 'viva' | 'cheatsheet' | 'deploy'>('experiments');
  const [studentName, setStudentName] = useState<string>('');
  const [studentUsn, setStudentUsn] = useState<string>('');
  const [activeExptIndex, setActiveExptIndex] = useState<number>(0);
  const [pdfGenerating, setPdfGenerating] = useState<boolean>(false);
  const [pdfDownloaded, setPdfDownloaded] = useState<boolean>(false);

  const handleDownloadPDF = () => {
    setPdfGenerating(true);
    setTimeout(() => {
      generateLabManualPDF(studentName, studentUsn);
      setPdfGenerating(false);
      setPdfDownloaded(true);
      setTimeout(() => setPdfDownloaded(false), 3000);
    }, 1200);
  };

  const selectedExperiment = EXPERIMENTS_DATA[activeExptIndex];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans antialiased selection:bg-cyan-155 selection:text-cyan-900">
      
      {/* 1. Global Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Institution Identity */}
          <div className="flex items-center gap-3 select-none">
            <div className="h-10 w-10 flex items-center justify-center bg-cyan-600 rounded-xl shadow-md shadow-cyan-100 text-white font-serif font-extrabold pb-0.5 text-base relative group">
              <span className="group-hover:scale-110 transition-transform">G</span>
              <div className="absolute -inset-0.5 rounded-xl border border-yellow-500 opacity-20 group-hover:opacity-40 transition-opacity"></div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-slate-900 tracking-tight text-sm uppercase">GITW Bangalore</span>
                <span className="px-1.5 py-0.5 text-[8px] font-bold bg-cyan-50 text-cyan-600 rounded uppercase">VTU</span>
              </div>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Technical Writing using LaTeX (BCSL456D)</p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="flex items-center bg-slate-100 p-1 rounded-2xl border border-slate-150/40">
            <button
              type="button"
              onClick={() => setActiveTab('experiments')}
              className={`flex items-center gap-2 px-3 py-1.8 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'experiments' ? 'bg-white text-cyan-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <FileText className="w-3.8 h-3.8" />
              Experiments
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('viva')}
              className={`flex items-center gap-2 px-3 py-1.8 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'viva' ? 'bg-white text-cyan-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Award className="w-3.8 h-3.8" />
              Viva Exam prep
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('cheatsheet')}
              className={`flex items-center gap-2 px-3 py-1.8 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'cheatsheet' ? 'bg-white text-cyan-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Terminal className="w-3.8 h-3.8" />
              Reference Sheet
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('deploy')}
              className={`flex items-center gap-2 px-3 py-1.8 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'deploy' ? 'bg-white text-cyan-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Globe className="w-3.8 h-3.8" />
              Deploy Website
            </button>
          </nav>
        </div>
      </header>

      {/* 2. Primary Dashboard Hero Area */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-950 py-10 relative overflow-hidden select-none border-b border-slate-800">
        {/* Abstract vector backgrounds */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-12 w-60 h-60 bg-yellow-500/5 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Hero descriptors */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-1.5 text-cyan-400 font-semibold tracking-widest text-[9px] uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Academic Workspace Portal
            </div>
            
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Master Technical LaTeX <br className="hidden md:inline" />
              <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-yellow-400 bg-clip-text text-transparent">Curriculum (BCSL456D)</span>
            </h1>
            
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xl">
              Equipped with copyable templates of all 13 laboratory experiments, real-time customized variables substitution to output tailored latex, interactive 99 Viva questions practicing, and instant PDF lab records generation.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-[10px] text-slate-400 font-semibold font-mono pb-2 pt-1 border-t border-slate-800/60 max-w-lg">
              <span className="flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-cyan-400" />
                CS / IS STREAMS
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span>
              <span>4TH SEMESTER B.E. DEGREE</span>
              <span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span>
              <span>VTU 2022 SCHEME</span>
            </div>
          </div>

          {/* Right Hero: Global PDF download hub */}
          <div className="lg:col-span-5 bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-5 text-white shadow-xl relative overflow-hidden group">
            {/* Top design accent */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-500 through-teal-400 to-yellow-400"></div>

            <div className="space-y-1">
              <h3 className="font-bold text-sm tracking-wide flex items-center gap-2">
                Download Comprehensive Manual
              </h3>
              <p className="text-[10px] text-slate-400">Generates custom-tailored multi-page PDF on the fly</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="hero-student-name" className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Student Name</label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
                  <input
                    id="hero-student-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter Student Name"
                    className="w-full text-xs font-semibold pl-8 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-500 text-slate-100 transition-all placeholder:text-slate-600 placeholder:font-normal"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="hero-student-usn" className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Register USN</label>
                <div className="relative">
                  <GraduationCap className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
                  <input
                    id="hero-student-usn"
                    type="text"
                    value={studentUsn}
                    onChange={(e) => setStudentUsn(e.target.value)}
                    placeholder="Enter USN ID"
                    className="w-full text-xs font-semibold pl-8 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-500 text-slate-100 font-mono transition-all uppercase placeholder:text-slate-600 placeholder:font-normal"
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDownloadPDF}
              disabled={pdfGenerating}
              className="w-full py-3 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-500 disabled:bg-cyan-800 font-bold text-xs tracking-wider transition-all select-none shadow-md shadow-cyan-950 flex items-center justify-center gap-2 cursor-pointer text-white"
            >
              {pdfGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-350 border-t-white rounded-full animate-spin"></div>
                  <span>Compiling PDF Data...</span>
                </>
              ) : pdfDownloaded ? (
                <>
                  <Check className="w-4 h-4 text-green-400" />
                  <span>Manual Downloaded successfully!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download Lab Manual PDF</span>
                </>
              )}
            </button>

            <p className="text-[9px] text-slate-500 text-center leading-relaxed">
              * Compiles cover page, certificate layouts, table formulas, syllabus outlines, and top viva practice pools fully complete!
            </p>
          </div>

        </div>
      </section>

      {/* 3. Main Display Screen Coordinator */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {activeTab === 'experiments' && (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Experiments navigator sidebar */}
            <div className="xl:col-span-3 space-y-4 bg-white p-5 rounded-3xl border border-slate-100 shadow-sm max-h-[660px] overflow-y-auto scrollbar-thin">
              <h3 className="font-bold text-xs text-slate-400 uppercase tracking-widest pb-3 border-b border-slate-50">Experiments Index ({EXPERIMENTS_DATA.length})</h3>
              
              <div className="space-y-1">
                {EXPERIMENTS_DATA.map((ex, idx) => {
                  const isSelected = activeExptIndex === idx;
                  return (
                    <button
                      type="button"
                      key={ex.id}
                      onClick={() => setActiveExptIndex(idx)}
                      className={`w-full p-3 rounded-xl text-left select-none transition-all flex items-start gap-3 cursor-pointer ${
                        isSelected
                          ? 'bg-cyan-600 text-white shadow-md shadow-cyan-100'
                          : 'hover:bg-slate-50 text-slate-600 hover:text-slate-900 border border-transparent'
                      }`}
                    >
                      <span className={`font-mono text-[10px] font-bold px-2 py-1 rounded-lg shrink-0 mt-0.5 ${
                        isSelected ? 'bg-cyan-700/80 text-white' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {String(ex.number).padStart(2, '0')}
                      </span>
                      <div className="space-y-0.5 min-w-0">
                        <p className="font-bold text-xs leading-snug truncate">{ex.title}</p>
                        <p className={`text-[9px] uppercase tracking-wider font-semibold ${
                          isSelected ? 'text-cyan-200' : 'text-slate-400'
                        }`}>{ex.outputType}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Experiment work area */}
            <div className="xl:col-span-9">
              <ExperimentViewer
                experiment={selectedExperiment}
                studentName={studentName}
                studentUsn={studentUsn}
                onNameChange={setStudentName}
                onUsnChange={setStudentUsn}
              />
            </div>

          </div>
        )}

        {activeTab === 'viva' && <VivaSuite />}

        {activeTab === 'cheatsheet' && <CheatSheet />}

        {activeTab === 'deploy' && <DeploymentGuide />}
      </main>

      {/* 4. Global Scholastic Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 text-slate-500 py-12 select-none select-none text-xs leading-relaxed shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-center md:text-left">
          
          <div className="space-y-2">
            <p className="font-bold text-slate-400 text-sm">Technical LaTeX Companion BCSL456D</p>
            <p className="text-[11px] max-w-sm mx-auto md:mx-0">
              Created for the Department of Computer Science & Engineering, Ghousia Institute of Technology for Women, Bangalore. Affiliated with VTU.
            </p>
          </div>

          <div className="space-y-4 md:text-right">
            <div className="flex flex-wrap justify-center md:justify-end gap-1.5 text-[9px] font-bold font-mono">
              <span className="px-2 py-1 bg-slate-950 text-slate-400 border border-slate-800 rounded">VITE REACT SPA</span>
              <span className="px-2 py-1 bg-slate-950 text-slate-400 border border-slate-800 rounded">TAILWIND STYLE</span>
              <span className="px-2 py-1 bg-slate-950 text-slate-400 border border-slate-800 rounded">PDF COMPILER</span>
              <span className="px-2 py-1 bg-slate-950 text-slate-400 border border-slate-800 rounded">VIVA STUDY SUITE</span>
            </div>
            <p className="text-[10px] text-slate-600">
              © {new Date().getFullYear()} GITW Lab Companion. Dedicated to Academic Excellence.
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}
