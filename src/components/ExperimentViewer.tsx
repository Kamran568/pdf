import React, { useState } from 'react';
import { Experiment } from '../types';
import { Copy, Check, Info, FileText, Code, Eye, RefreshCw } from 'lucide-react';

interface ExperimentViewerProps {
  experiment: Experiment;
  studentName: string;
  studentUsn: string;
  onNameChange: (val: string) => void;
  onUsnChange: (val: string) => void;
}

export const ExperimentViewer: React.FC<ExperimentViewerProps> = ({
  experiment,
  studentName,
  studentUsn,
  onNameChange,
  onUsnChange
}) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'code' | 'preview'>('preview');

  const customCode = experiment.code
    .replaceAll('[STUDENT_NAME]', studentName.trim() || 'STUDENT NAME')
    .replaceAll('[STUDENT_USN]', studentUsn.trim().toUpperCase() || '1WT23CS000');

  const handleCopy = () => {
    navigator.clipboard.writeText(customCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper to render customized layout outputs resembling compiled LaTeX PDFs
  const renderCompiledPreview = () => {
    const formattedName = studentName.trim() || 'STUDENT NAME';
    const formattedUsn = studentUsn.trim().toUpperCase() || '1WT23CS000';

    switch (experiment.outputType) {
      case 'report':
        return (
          <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-100 max-w-xl mx-auto font-sans leading-relaxed text-slate-800 text-center text-xs space-y-6 relative overflow-hidden select-none" style={{ minHeight: '620px' }}>
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-cyan-600 via-yellow-500 to-cyan-800"></div>
            <div>
              <p className="text-slate-500 uppercase tracking-widest text-[9px] font-semibold">Project Report On</p>
              <h1 className="text-lg font-bold text-cyan-700 mt-2 leading-snug">“Application of LaTeX in Report Writing”</h1>
            </div>
            <div className="text-[10px] text-slate-500 py-2">Submitted To</div>
            <div className="flex flex-col items-center py-2 space-y-1">
              <div className="w-12 h-12 rounded-full border-2 border-dashed border-cyan-500 flex items-center justify-center text-cyan-600 font-mono text-[9px] bg-cyan-50">
                VTU LOGO
              </div>
              <p className="font-bold text-slate-700 mt-2">Visvesvaraya Technological University</p>
              <p className="text-[9px] text-slate-400">Jnana Sangama, Belagavi - 590018</p>
            </div>
            <div className="text-[9px] text-slate-500 px-6 mt-4">
              Submitted in partial fulfilment of the requirement for the award of degree of
              <p className="font-bold text-slate-700 mt-1 uppercase">Bachelor of Engineering in Computer Science & Engineering</p>
            </div>
            <div className="grid grid-cols-2 gap-4 border-t border-b border-slate-100 py-4 mt-6 text-left">
              <div>
                <p className="text-[9px] text-slate-400 uppercase font-semibold">Submitted By:</p>
                <p className="font-bold text-red-600 mt-1">{formattedName}</p>
                <p className="font-mono text-[9px] text-slate-500">{formattedUsn}</p>
              </div>
              <div>
                <p className="text-[9px] text-slate-400 uppercase font-semibold">Under the Guidance of:</p>
                <p className="font-bold text-cyan-700 mt-1">Dr. NAVEED</p>
                <p className="text-[9px] text-slate-500">Assistant Professor, CSE Dept</p>
              </div>
            </div>
            <div className="pt-4 flex flex-col items-center space-y-1">
              <div className="w-10 h-10 border-2 border-double border-yellow-500 bg-yellow-50 flex items-center justify-center text-yellow-600 font-bold font-mono text-[9px]">
                GITW
              </div>
              <p className="font-bold text-slate-800">Ghousia Institute of Technology for Women</p>
              <p className="text-[9px] text-slate-400">DRC Post, Dairy Circle, Bengaluru - 560029</p>
              <p className="font-semibold text-slate-500 mt-2 text-[9px]">November-2024</p>
            </div>
          </div>
        );

      case 'certificate':
        return (
          <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-100 max-w-xl mx-auto font-sans leading-relaxed text-slate-800 text-xs space-y-6 relative select-none" style={{ minHeight: '620px' }}>
            <div className="text-center space-y-1">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Ghousia Institute of Technology for Women</h2>
              <p className="text-[9px] text-slate-400">Affiliated to Visvesvaraya Technological University, Belagavi</p>
              <p className="text-[9px] text-slate-400">Recognised by Government of Karnataka & A.I.C.T.E.</p>
              <p className="text-[10px] font-semibold text-cyan-700 pt-1 uppercase">Department of Computer Science & Engineering</p>
            </div>
            <div className="flex justify-center py-1">
              <div className="w-10 h-10 border-2 border-double border-cyan-500 bg-cyan-50 flex items-center justify-center text-cyan-600 font-bold font-mono text-[9px]">
                GITW
              </div>
            </div>
            <div className="text-center">
              <h1 className="text-xl font-bold text-cyan-700 tracking-widest uppercase py-1 border-b border-slate-100 max-w-xs mx-auto">Certificate</h1>
            </div>
            <p className="text-justify leading-relaxed text-slate-600 indent-8 py-2">
              Certified that the project work entitled <span className="font-bold">“Title of the Project”</span>, is a bonafide work carried out by <span className="font-bold text-red-600">{formattedName}</span> bearing Register Number <span className="font-mono text-cyan-700 font-bold">{formattedUsn}</span> in partial fulfillment for the award of Bachelor of Engineering in Computer Science & Engineering of the Visvesvaraya Technological University, Belagavi during the academic year 2024-25. It is certified that all corrections/suggestions indicated for internal assessment have been incorporated in the report.
            </p>
            <div className="grid grid-cols-3 gap-2 text-center text-[9px] pt-4 text-slate-500 font-medium">
              <div>
                <p className="font-bold text-slate-700">Dr. NAVEED</p>
                <p className="text-[8px] italic">Signature of Guide</p>
              </div>
              <div>
                <p className="font-bold text-slate-700">HOD NAME</p>
                <p className="text-[8px] italic">Signature of HOD</p>
              </div>
              <div>
                <p className="font-bold text-slate-700">PRINCIPAL NAME</p>
                <p className="text-[8px] italic">Signature of Principal</p>
              </div>
            </div>
            <div className="border-t border-slate-100 pt-3">
              <p className="font-bold text-slate-700 text-center text-[10px] mb-2 uppercase">External Viva Examiners</p>
              <div className="grid grid-cols-2 gap-4 text-[9px] text-slate-500">
                <div className="space-y-4">
                  <p className="font-semibold text-slate-600">Name of Examiners:</p>
                  <p>1. _______________________________</p>
                  <p>2. _______________________________</p>
                </div>
                <div className="space-y-4">
                  <p className="font-semibold text-slate-600">Signature with Date:</p>
                  <p>_________________________________</p>
                  <p>_________________________________</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'text':
        return (
          <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-100 max-w-xl mx-auto font-sans leading-loose text-slate-700 text-[11px] space-y-8 select-none" style={{ minHeight: '620px' }}>
            <div className="text-center">
              <h1 className="text-base font-bold text-slate-900 tracking-wider">ABSTRACT</h1>
              <div className="w-12 h-0.5 bg-slate-300 mx-auto mt-2"></div>
            </div>
            <p className="text-justify indent-8 text-slate-600 leading-relaxed text-xs">
              Ghousia Institute of Technology for Women (GITW), located near Dairy Circle, Hosur Road, Bangalore, is surrounded by critical facilities and educational areas. It serves as a heartbeat of academics, innovation, and college collaboration. The campus environment facilitates community action, technological excellence, and progressive research, shaping dynamic female leaders of tomorrow.
            </p>
            <p className="text-justify indent-8 text-slate-600 leading-relaxed text-xs">
              The campus acts as a platform for expression and technical exploration. Empowered by modern laboratory settings, students showcase outstanding talent, creativity, and communication, fostering technical competency and high industrial compatibility.
            </p>
            <div className="border-t border-dashed border-slate-200 my-4"></div>
            <div className="text-center">
              <h1 className="text-base font-bold text-slate-900 tracking-wider">ACKNOWLEDGEMENT</h1>
              <div className="w-12 h-0.5 bg-slate-300 mx-auto mt-2"></div>
            </div>
            <p className="text-justify leading-relaxed text-xs text-slate-600">
              It is a distinct pleasure to acknowledge our project research guide <span className="font-bold text-slate-800">Dr. NAVEED</span>, Assistant Professor, Department of Computer Science & Engineering, with profound gratitude for moral guidance throughout compiling this paper. We sincerely thank the Department HOD and Principal for consistent resources and motivation. Finally, we express warm gratitude towards our parents and cohort colleagues for their key support in making this research successful.
            </p>
            <div className="pt-8 text-right text-xs space-y-1">
              <p className="font-bold text-slate-800">{formattedName}</p>
              <p className="font-mono text-slate-500 text-[10px]">{formattedUsn}</p>
            </div>
          </div>
        );

      case 'table':
        return (
          <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-100 max-w-xl mx-auto font-sans text-slate-800 text-xs space-y-6 select-none" style={{ minHeight: '620px' }}>
            <div className="flex justify-between items-center text-[10px] text-slate-400 border-b border-slate-100 pb-2">
              <span>Chapter-03</span>
              <span>ACADEMIC PERFORMANCE</span>
            </div>
            <div className="text-center">
              <h2 className="font-bold text-slate-700 text-xs">Table 3.1: Students Academic Performance</h2>
              <p className="text-[9px] text-slate-400 italic mt-1">Simulated output representing LaTeX tabular grids</p>
            </div>
            <div className="overflow-x-auto pt-4">
              <table className="w-full border-collapse border border-slate-300 text-center text-xs">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="border border-slate-300 p-2.5 font-bold text-slate-700">S.No</th>
                    <th className="border border-slate-300 p-2.5 font-bold text-slate-700">USN</th>
                    <th className="border border-slate-300 p-2.5 font-bold text-slate-700">Student Name</th>
                    <th colSpan={3} className="border border-slate-300 p-2 text-slate-700 font-bold bg-slate-100">Marks</th>
                  </tr>
                  <tr className="bg-slate-50 text-[10px]">
                    <th colSpan={3} className="border border-slate-300 py-1 p-2"></th>
                    <th className="border border-slate-300 py-1 font-bold text-slate-600">Lab Quiz</th>
                    <th className="border border-slate-300 py-1 font-bold text-slate-600">Execution</th>
                    <th className="border border-slate-300 py-1 font-bold text-slate-600">Record</th>
                  </tr>
                </thead>
                <tbody className="text-slate-600">
                  <tr>
                    <td className="border border-slate-300 p-2 font-semibold">1</td>
                    <td className="border border-slate-300 p-2 font-mono text-[10px]">{formattedUsn}</td>
                    <td className="border border-slate-300 p-2 font-medium text-red-650">{formattedName}</td>
                    <td className="border border-slate-300 p-2">89</td>
                    <td className="border border-slate-300 p-2">60</td>
                    <td className="border border-slate-300 p-2 text-cyan-600 font-bold">90</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 p-2 font-semibold">2</td>
                    <td className="border border-slate-300 p-2 font-mono text-[10px]">1WT23CS001</td>
                    <td className="border border-slate-300 p-2">Ananya Sharma</td>
                    <td className="border border-slate-300 p-2">78</td>
                    <td className="border border-slate-300 p-2">45</td>
                    <td className="border border-slate-300 p-2 text-slate-600 font-bold">98</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 p-2 font-semibold">3</td>
                    <td className="border border-slate-300 p-2 font-mono text-[10px]">1WT23CS002</td>
                    <td className="border border-slate-300 p-2">Fatima Rahman</td>
                    <td className="border border-slate-300 p-2">67</td>
                    <td className="border border-slate-300 p-2">55</td>
                    <td className="border border-slate-300 p-2 text-slate-600 font-bold">59</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="pt-8 text-[9px] text-slate-400 space-y-1">
              <p>{"* Table features customized row line spacing via \\renewcommand{\\arraystretch}{1.8}"}</p>
              <p>* Columns formatted neatly incorporating multi-cell span indices.</p>
            </div>
          </div>
        );

      case 'figures':
        return (
          <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-100 max-w-xl mx-auto font-sans text-slate-800 text-xs space-y-6 select-none" style={{ minHeight: '620px' }}>
            <div className="flex justify-between items-center text-[10px] text-slate-400 border-b border-slate-100 pb-2">
              <span>Chapter-02</span>
              <span>FIGURE LAYOUTS</span>
            </div>

            <div className="space-y-2">
              <h3 className="font-bold text-slate-700 text-xs">Section 2.1: College Infrastructure</h3>
              <div className="aspect-video w-full bg-slate-100 border border-slate-200 rounded-md flex flex-col items-center justify-center text-slate-400 relative overflow-hidden">
                {/* SVG mock grid of campus landscape */}
                <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0,80 L30,40 L60,80 L80,50 L100,80 Z" fill="#000" />
                </svg>
                <div className="p-3 bg-white shadow-sm border border-slate-200/50 rounded flex items-center gap-2">
                  <FileText className="w-5 h-5 text-cyan-600" />
                  <span className="font-bold text-slate-700 text-[10px]">campus_view.png</span>
                </div>
                <span className="text-[10px] text-slate-400 mt-2">Scale factor: 0.25</span>
              </div>
              <p className="text-center text-[9px] text-cyan-700 font-semibold mt-1">Figure 2.1: Panoramic View of GITW Campus</p>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="font-bold text-slate-700 text-xs">Section 2.2: Modern Engineering Laboratories</h3>
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-slate-50 border border-slate-200 rounded p-1 text-center font-semibold text-[8px] text-slate-500">
                  <div className="aspect-square w-full bg-slate-100 mb-1 rounded flex items-center justify-center">
                    <Code className="w-4 h-4 text-slate-300" />
                  </div>
                  Logic Design
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded p-1 text-center font-semibold text-[8px] text-slate-500">
                  <div className="aspect-square w-full bg-slate-100 mb-1 rounded flex items-center justify-center">
                    <FileText className="w-4 h-4 text-slate-300" />
                  </div>
                  DB Server
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded p-1 text-center font-semibold text-[8px] text-slate-500">
                  <div className="aspect-square w-full bg-slate-100 mb-1 rounded flex items-center justify-center">
                    <Info className="w-4 h-4 text-slate-300" />
                  </div>
                  IoT Station
                </div>
              </div>
              <p className="text-center text-[9px] text-cyan-700 font-semibold">Figure 2.2: Advanced Practical Laboratory Centers for Engineering</p>
            </div>
          </div>
        );

      case 'math':
        return (
          <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-100 max-w-xl mx-auto font-sans text-slate-800 text-xs space-y-8 select-none" style={{ minHeight: '620px' }}>
            <div className="flex justify-between items-center text-[10px] text-slate-400 border-b border-slate-100 pb-2">
              <span>Chapter-05</span>
              <span>MATHEMATICAL EQUATIONS</span>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-slate-700 text-xs">1. Solving a Quadratic Equation</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                The general quadratic equation of the form <span className="italic font-serif">ax² + bx + c = 0</span> is solved using the quadratic formula:
              </p>
              
              {/* Centered equation display simulations */}
              <div className="my-6 text-center space-y-4">
                <div className="flex items-center justify-center gap-2">
                  <div className="font-serif text-sm bg-slate-50 border border-slate-200/50 px-4 py-3 rounded-lg shadow-sm">
                    x = <span className="inline-block align-middle text-left ml-1">
                      <div className="border-b border-slate-700 px-1 text-center pb-0.5">-b ± √b² - 4ac</div>
                      <div className="text-center pt-0.5">2a</div>
                    </span>
                  </div>
                  <span className="text-slate-400 text-[10px] font-mono">(5.1)</span>
                </div>

                <p className="text-slate-500 text-[10px] italic">Substituting values: a = 1, b = 2, c = -8</p>

                <div className="flex items-center justify-center gap-2">
                  <div className="font-serif text-sm bg-slate-50 border border-slate-200/50 px-4 py-3 rounded-lg shadow-sm">
                    x = <span className="inline-block align-middle text-left ml-1">
                      <div className="border-b border-slate-700 px-1 text-center pb-0.5">-2 ± √2² - 4(1)(-8)</div>
                      <div className="text-center pt-0.5">2 · 1</div>
                    </span>
                  </div>
                  <span className="text-slate-400 text-[10px] font-mono">(5.2)</span>
                </div>

                <div className="flex items-center justify-center gap-2">
                  <div className="font-serif text-sm bg-slate-50 border border-slate-200/50 px-4 py-3 rounded-lg shadow-sm">
                    x = <span className="inline-block align-middle text-left ml-1">
                      <div className="border-b border-slate-700 px-1 text-center pb-0.5">-2 ± √36</div>
                      <div className="text-center pt-0.5">2</div>
                    </span>
                    {" "}⇒ x = -1 ± 3
                  </div>
                  <span className="text-slate-400 text-[10px] font-mono">(5.3)</span>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-4 border-t border-slate-100">
              <h3 className="font-bold text-slate-700 text-xs">2. Algebraic Derivation Over Groups</h3>
              <div className="bg-slate-50 border border-slate-200/50 p-4 rounded-lg font-serif text-xs leading-relaxed space-y-3">
                <div className="flex justify-between items-center">
                  <span>φ_σ^λ A_t = Σ sgn(π) φ_σ^λ φ_π^λ</span>
                  <span className="text-slate-400 text-[9px] font-mono">(5.4)</span>
                </div>
                <div className="flex justify-between items-center text-slate-400 text-[10px] italic">
                  <span>(Summation over π membership in C_t)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>= Σ sgn(σ⁻¹ τ σ) φ_σ^λ φ_(σ⁻¹ τ σ)^λ</span>
                  <span className="text-slate-400 text-[9px] font-mono">(5.5)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>= A_(σ t) φ_σ^λ</span>
                  <span className="text-slate-400 text-[9px] font-mono">(5.6)</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'theorem':
        return (
          <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-100 max-w-xl mx-auto font-sans text-slate-800 text-xs space-y-6 select-none" style={{ minHeight: '620px' }}>
            <div className="flex justify-between items-center text-[10px] text-slate-400 border-b border-slate-100 pb-2">
              <span>Chapter-06</span>
              <span>THEOREMS & PROOFS</span>
            </div>

            <div className="space-y-6">
              {/* Theorem Card */}
              <div className="border-l-4 border-cyan-600 bg-cyan-50/50 p-4 rounded-r-lg space-y-1">
                <p className="font-bold text-cyan-800 uppercase tracking-wider text-[10px]">Theorem 6.1: Odd Integer Product</p>
                <p className="text-slate-700 italic">
                  If <span className="font-serif">a</span> and <span className="font-serif">b</span> represent odd integers, then their product <span className="font-serif">a · b</span> must also yield an odd integer.
                </p>
              </div>

              {/* Definition Card */}
              <div className="border-l-4 border-yellow-500 bg-yellow-50/30 p-4 rounded-r-lg space-y-1">
                <p className="font-bold text-yellow-800 uppercase tracking-wider text-[10px]">Definition 6.2: Injective Mapping</p>
                <p className="text-slate-700">
                  A function <span className="font-semibold font-serif">f : X → Y</span> is injective (or one-to-one) if for all elements <span className="font-serif">x₁, x₂ ∈ X</span>, <span className="font-serif">f(x₁) = f(x₂)</span> implies <span className="font-serif">x₁ = x₂</span>.
                </p>
              </div>

              {/* Lemma Card */}
              <div className="border-l-4 border-slate-500 bg-slate-50 p-4 rounded-r-lg space-y-1">
                <p className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">Lemma 6.3: Relational Subsets</p>
                <p className="text-slate-700 italic">
                  Let <span className="font-serif">A</span>, <span className="font-serif">B</span>, and <span className="font-serif">C</span> be classic sets. If <span className="font-serif">A ⊆ B</span> and <span className="font-serif">B ⊆ C</span>, then <span className="font-serif">A ⊆ C</span>.
                </p>
              </div>

              {/* Corollary Card */}
              <div className="border-l-4 border-slate-500 bg-slate-50 p-4 rounded-r-lg space-y-1">
                <p className="font-bold text-slate-800 uppercase tracking-wider text-[10px]">Corollary 6.4: Subset Equivalence</p>
                <p className="text-slate-700 italic">
                  If <span className="font-serif">A ⊆ B</span> and <span className="font-serif">A = B</span>, then <span className="font-serif">B ⊆ A</span>.
                </p>
              </div>
            </div>
            
            <div className="pt-6 border-t border-slate-100 text-[10px] text-slate-400">
              <p>* Uses LaTeX standard \\newtheorem rules mapping auto-numbers properly.</p>
              <p>* Math structures utilize '\\subseteq' for subset indicators and '\\cdot' for multipliers.</p>
            </div>
          </div>
        );

      case 'tree':
        return (
          <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-100 max-w-xl mx-auto font-sans text-slate-800 text-xs space-y-6 text-center select-none animate-fade-in" style={{ minHeight: '620px' }}>
            <div className="flex justify-between items-center text-[10px] text-slate-400 border-b border-slate-100 pb-2 text-left">
              <span>Chapter-07</span>
              <span>TIKZ GRAPHICS TREES</span>
            </div>
            
            <h3 className="font-bold text-slate-700 text-xs mt-2 uppercase">Interactive Tree Vector Layout</h3>
            <p className="text-[10px] text-slate-400 mt-1 italic">Compiled visual representation generated of TikZ command trees</p>

            {/* SVG drawing matches exactly Page 68 of the PDF */}
            <div className="flex justify-center py-10">
              <svg className="w-80 h-72 border border-slate-100 bg-slate-50/50 rounded-lg p-4 shadow-sm" viewBox="0 0 400 300">
                {/* Node Branches */}
                {/* Root to left */}
                <line x1="200" y1="50" x2="100" y2="120" stroke="#0e7490" strokeWidth="2" strokeDasharray="3" />
                <path d="M100,120 L108,110 L100,114 L95,108 Z" fill="#0e7490" /> {/* Arrowhead */}
                {/* Root to right */}
                <line x1="200" y1="50" x2="300" y2="120" stroke="#0e7490" strokeWidth="2" strokeDasharray="3" />
                <path d="M300,120 L305,108 L300,114 L292,110 Z" fill="#0e7490" />

                {/* Left child to subchildren */}
                <line x1="100" y1="120" x2="50" y2="210" stroke="#0e7490" strokeWidth="1.5" />
                <path d="M50,210 L56,198 L51,202 L45,198 Z" fill="#0e7490" />
                <line x1="100" y1="120" x2="150" y2="210" stroke="#0e7490" strokeWidth="1.5" />
                <path d="M150,210 L155,198 L149,202 L144,198 Z" fill="#0e7490" />

                {/* Right child to subchildren */}
                <line x1="300" y1="120" x2="250" y2="210" stroke="#0e7490" strokeWidth="1.5" />
                <path d="M250,210 L256,198 L251,202 L245,198 Z" fill="#0e7490" />
                <line x1="300" y1="120" x2="350" y2="210" stroke="#0e7490" strokeWidth="1.5" />
                <path d="M350,210 L355,198 L349,202 L344,198 Z" fill="#0e7490" />

                {/* Draw Node Circles */}
                {/* Root A */}
                <circle cx="200" cy="50" r="22" fill="#e0f2fe" stroke="#0e7490" strokeWidth="2.5" />
                <text x="200" y="55" textAnchor="middle" fontWeight="bold" fontSize="13" fill="#0e7490">A</text>

                {/* B */}
                <circle cx="100" cy="120" r="20" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2" />
                <text x="100" y="124" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#0d9488">B</text>

                {/* C */}
                <circle cx="300" cy="120" r="20" fill="#ccfbf1" stroke="#0d9488" strokeWidth="2" />
                <text x="300" y="124" textAnchor="middle" fontWeight="bold" fontSize="12" fill="#0d9488">C</text>

                {/* D */}
                <circle cx="50" cy="210" r="18" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
                <text x="50" y="214" textAnchor="middle" fontWeight="bold" fontSize="11" fill="#d97706">D</text>

                {/* E */}
                <circle cx="150" cy="210" r="18" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
                <text x="150" y="214" textAnchor="middle" fontWeight="bold" fontSize="11" fill="#d97706">E</text>

                {/* F */}
                <circle cx="250" cy="210" r="18" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
                <text x="250" y="214" textAnchor="middle" fontWeight="bold" fontSize="11" fill="#d97706">F</text>

                {/* G */}
                <circle cx="350" cy="210" r="18" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
                <text x="350" y="214" textAnchor="middle" fontWeight="bold" fontSize="11" fill="#d97706">G</text>
              </svg>
            </div>
            
            <p className="text-center font-semibold text-[10px] text-cyan-700">Figure 7.1: Simple tree structures drawn compiler-side via TikZ libraries</p>
          </div>
        );

      case 'algorithm':
        return (
          <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-100 max-w-xl mx-auto font-sans text-slate-800 text-xs space-y-6 select-none" style={{ minHeight: '620px' }}>
            <div className="flex justify-between items-center text-[10px] text-slate-400 border-b border-slate-100 pb-2">
              <span>Chapter-08</span>
              <span>ALGORITHMIC PSEUDOCODE</span>
            </div>

            <h3 className="font-bold text-slate-700 text-xs uppercase text-center mt-2">Section: Find Maximum of Two Numbers</h3>

            <div className="border border-slate-200 rounded-lg overflow-hidden shadow-sm">
              <div className="bg-slate-100/80 px-4 py-2 border-b border-slate-200 flex justify-between items-center text-[10px] font-mono text-slate-500">
                <span>Algorithm 1: To find maximum of a and b</span>
                <span className="bg-teal-150 text-teal-700 px-1.5 py-0.5 rounded font-bold uppercase text-[8px]">Floating Container</span>
              </div>
              <div className="bg-slate-50/50 p-6 font-mono text-[11px] leading-relaxed text-slate-800 space-y-2">
                <p className="pb-1 border-b border-dashed border-slate-200"><span className="font-bold text-cyan-700">Input (Require):</span> Two numbers <span className="italic font-serif font-bold">a</span> and <span className="italic font-serif font-bold">b</span></p>
                <p className="pb-3 border-b border-dashed border-slate-200"><span className="font-bold text-cyan-700">Output (Ensure):</span> Maximum of <span className="italic font-serif font-bold">a</span> and <span className="italic font-serif font-bold">b</span></p>
                <div className="space-y-1.5 pt-2">
                  <p className="flex gap-4"><span className="text-slate-400 w-4 text-right">1:</span> <span><span className="font-bold text-purple-700">if</span> a &gt; b <span className="font-bold text-purple-700">then</span></span></p>
                  <p className="flex gap-4 text-cyan-700 font-bold"><span className="text-slate-400 w-4 text-right font-normal">2:</span> <span className="pl-6">return a</span></p>
                  <p className="flex gap-4"><span className="text-slate-400 w-4 text-right">3:</span> <span><span className="font-bold text-purple-700">else</span></span></p>
                  <p className="flex gap-4 text-cyan-700 font-bold"><span className="text-slate-400 w-4 text-right font-normal">4:</span> <span className="pl-6">return b</span></p>
                  <p className="flex gap-4"><span className="text-slate-400 w-4 text-right">5:</span> <span><span className="font-bold text-purple-700">end if</span></span></p>
                </div>
              </div>
            </div>

            <div className="pt-10 border-t border-slate-100 text-[10px] text-slate-400 font-medium">
              <p>{"* Built using standard \\begin{algorithm} & \\begin{algorithmic} declarations."}</p>
              <p>* Lines are systematically numbered via the index trigger parameter '[1]'.</p>
            </div>
          </div>
        );

      default:
        return <div className="text-slate-400 text-xs p-10 text-center">Preview template compiled successfully.</div>;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in" id="workspace">
      {/* Configuration & Source Area */}
      <div className="lg:col-span-6 space-y-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-5">
          <div className="flex items-center gap-3 border-b border-slate-50 pb-4">
            <div className="p-2 rounded-xl bg-cyan-50 text-cyan-600">
              <RefreshCw className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-sm">Dynamic Form Customizer</h3>
              <p className="text-xs text-slate-400">Substitute metadata across active LaTeX scripts instantly</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="student-name-input" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Student Name</label>
              <input
                id="student-name-input"
                type="text"
                value={studentName}
                onChange={(e) => onNameChange(e.target.value)}
                placeholder="STUDENT NAME"
                className="w-full text-xs font-semibold px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:bg-white transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="student-usn-input" className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Student USN</label>
              <input
                id="student-usn-input"
                type="text"
                value={studentUsn}
                onChange={(e) => onUsnChange(e.target.value)}
                placeholder="1WT23CS000"
                className="w-full text-xs font-mono px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:bg-white transition-all uppercase"
              />
            </div>
          </div>
        </div>

        {/* Script Viewer */}
        <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-lg overflow-hidden flex flex-col" style={{ minHeight: '600px' }}>
          {/* Header Panel */}
          <div className="bg-slate-950/80 px-4 py-3 border-b border-slate-800 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
              <span className="w-3 h-3 rounded-full bg-green-500"></span>
              <span className="text-slate-400 font-mono text-[10px] ml-2 font-semibold select-none">Expt-{String(experiment.number).padStart(2, '0')}.tex</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="flex items-center gap-1.5 text-[10px] font-bold px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg transition-all focus:outline-none focus:ring-1 focus:ring-cyan-500 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-400" />
                    <span className="text-green-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Code area */}
          <div className="p-5 font-mono text-xs text-slate-300 overflow-y-auto leading-relaxed flex-1 select-all" style={{ maxHeight: '530px' }}>
            <pre className="whitespace-pre-wrap word-break">
              {customCode}
            </pre>
          </div>
        </div>
      </div>

      {/* Visual Workspace & Sidebar Details */}
      <div className="lg:col-span-6 space-y-6">
        {/* Toggle Nav */}
        <div className="bg-white p-1.5 rounded-xl border border-slate-100 shadow-sm flex gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('preview')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold tracking-wide transition-all ${
              activeTab === 'preview'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            <Eye className="w-4 h-4" />
            PDF Simulation Preview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('code')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-bold tracking-wide transition-all ${
              activeTab === 'code'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'
            }`}
          >
            <Code className="w-4 h-4" />
            Package & Lab Specs
          </button>
        </div>

        {activeTab === 'preview' ? (
          <div>
            {renderCompiledPreview()}
          </div>
        ) : (
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6">
            <div>
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Selected Project Title</h4>
              <p className="font-bold text-slate-800 text-base">{experiment.title}</p>
            </div>

            <div>
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Lab Syllabus Objectives (Aim)</h4>
              <p className="text-slate-600 text-xs leading-relaxed">{experiment.aim}</p>
            </div>

            <div>
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Description & Execution Insights</h4>
              <p className="text-slate-600 text-xs leading-relaxed">{experiment.description}</p>
            </div>

            <div>
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Core Packages Deployed</h4>
              <div className="flex flex-wrap gap-2">
                {experiment.packages.map((pkg) => (
                  <span key={pkg} className="font-mono text-[10px] font-bold px-2 py-1 tracking-wide bg-cyan-50 border border-cyan-100 text-cyan-600 rounded-md">
                    {`\\{`}{pkg}{`}`}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-50 flex gap-3">
              <div className="p-2 rounded-xl bg-yellow-50 text-yellow-600 shrink-0">
                <Info className="w-5 h-5" />
              </div>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                <span className="font-bold text-slate-600">Compiling Insight:</span> Ensure your LaTeX distribution has packages preloaded. Packages like <span className="font-mono">amsmath</span>, <span className="font-mono">graphicx</span>, or <span className="font-mono">tikz</span> can be automatically downloaded by setting MiKTeX to install packages on-the-fly.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
