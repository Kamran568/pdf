import React from 'react';
import { Compass, Github, Globe, RefreshCcw, ShieldCheck, Zap } from 'lucide-react';

export const DeploymentGuide: React.FC = () => {
  return (
    <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-8 animate-fade-in text-slate-800">
      {/* Header Panel */}
      <div className="border-b border-slate-50 pb-6 space-y-2">
        <span className="text-[10px] font-bold text-cyan-600 uppercase tracking-widest bg-cyan-50 px-2.5 py-1 rounded-md">Deploy to Production</span>
        <h3 className="font-bold text-slate-900 text-lg md:text-xl">Vercel & Netlify Hosting Guide</h3>
        <p className="text-xs text-slate-400">Step-by-step instructions to publish this exact laboratory dashboard live on the web for free</p>
      </div>

      {/* Why This Webapp is perfect for static servers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 bg-gradient-to-br from-slate-50 to-slate-100/50 rounded-2xl border border-slate-150 flex gap-4">
          <div className="p-3 bg-cyan-50 text-cyan-600 rounded-xl h-10 w-10 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-slate-800 text-xs">Zero API Secrets Needed</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              This application compiles all LaTeX experiments, viva practicing suites, and PDF generating tools fully client-side. No backend servers, databases, or API keys are required.
            </p>
          </div>
        </div>

        <div className="p-5 bg-gradient-to-br from-slate-50 to-slate-100/50 rounded-2xl border border-slate-150 flex gap-4">
          <div className="p-3 bg-yellow-50 text-yellow-600 rounded-xl h-10 w-10 flex items-center justify-center shrink-0">
            <Zap className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-slate-800 text-xs">Lightning Fast Static Hosting</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Because the bundle consists solely of compiled HTML, CSS and JS static assets, static platforms like Vercel and Netlify serve it instantly via edge CDNs at zero cost.
            </p>
          </div>
        </div>
      </div>

      {/* Deployment steps timeline */}
      <div className="space-y-6">
        <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">3-Step Deployment Blueprint</h4>

        <div className="relative border-l border-slate-200 pl-6 ml-3 space-y-8 text-xs">
          {/* Step 1 */}
          <div className="relative">
            <div className="absolute -left-[30px] top-0 bg-white border-2 border-cyan-600 text-cyan-700 font-bold w-5 h-5 rounded-full flex items-center justify-center text-[10px] shadow-sm">
              1
            </div>
            <div className="space-y-2">
              <h5 className="font-bold text-slate-800 flex items-center gap-2">
                <Github className="w-4 h-4 text-slate-700" /> Commit to GitHub / GitLab
              </h5>
              <p className="text-slate-500 leading-relaxed text-[11px] max-w-xl">
                Create a Git repository on GitHub and commit your workspace files. Ensure that <span className="font-mono text-[10px] bg-slate-100 px-1 py-0.5 rounded">package.json</span> and <span className="font-mono text-[10px] bg-slate-100 px-1 py-0.5 rounded">vite.config.ts</span> are included in the repository root directory.
              </p>
              <div className="bg-slate-900 text-slate-350 p-4 rounded-xl font-mono text-[10px] space-y-1 select-all shadow-inner">
                <p className="text-slate-500"># Initializing git repository</p>
                <p>git init</p>
                <p>git add .</p>
                <p>git commit -m "feat: initial release of LaTeX manual dashboard"</p>
                <p>git remote add origin https://github.com/username/vtu-latex-app.git</p>
                <p>git branch -M main</p>
                <p>git push -u origin main</p>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative">
            <div className="absolute -left-[30px] top-0 bg-white border-2 border-cyan-600 text-cyan-700 font-bold w-5 h-5 rounded-full flex items-center justify-center text-[10px] shadow-sm">
              2
            </div>
            <div className="space-y-4">
              <h5 className="font-bold text-slate-800 flex items-center gap-2">
                <Globe className="w-4 h-4 text-slate-700" /> Connect your static host
              </h5>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Vercel Card */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-slate-900 text-xs">
                    <span className="w-4 h-4 bg-black rounded-full flex items-center justify-center text-[8px] text-white">▲</span>
                    Deploy to Vercel
                  </div>
                  <ol className="list-decimal pl-4 text-[10px] text-slate-500 space-y-1 leading-relaxed">
                    <li>Log in to <span className="font-semibold text-slate-700">vercel.com</span>.</li>
                    <li>Click <span className="font-semibold text-slate-700">Add New Project</span>.</li>
                    <li>Import your <span className="font-mono">vtu-latex-app</span> repo.</li>
                    <li>Vercel autodetects Vite preset. Click <span className="font-semibold text-slate-700 text-cyan-600">Deploy</span>!</li>
                  </ol>
                </div>

                {/* Netlify Card */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 space-y-2">
                  <div className="flex items-center gap-2 font-bold text-slate-900 text-xs">
                    <span className="w-4 h-4 bg-teal-500 rounded-full flex items-center justify-center text-[8px] text-white">N</span>
                    Deploy to Netlify
                  </div>
                  <ol className="list-decimal pl-4 text-[10px] text-slate-500 space-y-1 leading-relaxed">
                    <li>Log in to <span className="font-semibold text-slate-700">netlify.com</span>.</li>
                    <li>Select <span className="font-semibold text-slate-700">Add new site › Import from Git</span>.</li>
                    <li>Authorize and select your repo link.</li>
                    <li>Netlify configures the build script. Click <span className="font-semibold text-slate-700 text-cyan-600">Deploy Site</span>!</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="relative">
            <div className="absolute -left-[30px] top-0 bg-white border-2 border-cyan-600 text-cyan-700 font-bold w-5 h-5 rounded-full flex items-center justify-center text-[10px] shadow-sm">
              3
            </div>
            <div className="space-y-2">
              <h5 className="font-bold text-slate-800 flex items-center gap-2">
                <RefreshCcw className="w-4 h-4 text-slate-700 animate-spin-slow" /> Automatic Continuous Deployment
              </h5>
              <p className="text-slate-500 leading-relaxed text-[11px] max-w-xl">
                Once connected, whenever you push changes to your GitHub <span className="font-mono text-[10px] bg-slate-100 px-1 py-0.5 rounded">main</span> branch, Vercel/Netlify will automatically rebuild your site and publish the update live. You get a custom production URL (e.g., <span className="font-semibold text-slate-700">vtu-latex-app.vercel.app</span>) on the spot!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
