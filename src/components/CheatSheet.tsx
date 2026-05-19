import React, { useState } from 'react';
import { CHEAT_COMMANDS } from '../data/commands';
import { Search, Copy, Check, Terminal, Code } from 'lucide-react';

export const CheatSheet: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const categories = [
    { key: 'all', label: 'All Syntax' },
    { key: 'document-structure', label: 'Layout' },
    { key: 'text-formatting', label: 'Typography' },
    { key: 'mathematics', label: 'Math Formulas' },
    { key: 'graphics-tables', label: 'Tables & Figs' },
    { key: 'packages', label: 'Libraries' },
    { key: 'citations', label: 'Citations' }
  ];

  const filteredCommands = CHEAT_COMMANDS.filter(cmd => {
    const matchesSearch = cmd.command.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          cmd.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || cmd.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCopy = (command: string, index: number) => {
    navigator.clipboard.writeText(command);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-6">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-50 pb-4">
        <div>
          <h3 className="font-bold text-slate-800 text-base flex items-center gap-2">
            <Terminal className="w-5 h-5 text-cyan-600" />
            Quick Reference LaTeX Cheatsheet
          </h3>
          <p className="text-xs text-slate-400">Searchable guide covering core VTU syllabus packages and variables</p>
        </div>
      </div>

      {/* Inputs Filters */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-4 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            id="cheat-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search keywords or codes..."
            className="w-full text-xs pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-850 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:bg-white transition-all"
          />
        </div>

        <div className="md:col-span-8 flex flex-wrap gap-1 overflow-x-auto py-1">
          {categories.map((cat) => (
            <button
              type="button"
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`text-[10px] font-bold px-3 py-1.5 rounded-full transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.key
                  ? 'bg-cyan-600 text-white shadow-sm'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-600'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Spreadsheet List */}
      <div className="overflow-x-auto select-none">
        {filteredCommands.length > 0 ? (
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-2.5 px-3">LaTeX Code Trigger</th>
                <th className="py-2.5 px-3">Functional Description</th>
                <th className="py-2.5 px-3 text-right">Utility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredCommands.map((cmd, idx) => (
                <tr key={idx} className="hover:bg-slate-50/55 transition-colors group">
                  <td className="py-3 px-3 font-mono font-bold text-cyan-750 text-[11px] whitespace-nowrap select-all max-w-[200px] overflow-hidden truncate">
                    {cmd.command}
                  </td>
                  <td className="py-3 px-3 text-slate-600 leading-relaxed max-w-sm">
                    {cmd.description}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleCopy(cmd.command, idx)}
                      className="inline-flex items-center gap-1 text-[10px] font-bold py-1.5 px-2.5 bg-slate-50 group-hover:bg-cyan-50 text-slate-500 group-hover:text-cyan-700 rounded-lg border border-slate-100 group-hover:border-cyan-100 transition-all cursor-pointer"
                    >
                      {copiedIndex === idx ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-green-500" />
                          <span className="text-green-600">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-600" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-12 text-slate-400 text-xs">
            No syntax triggers found matching your filters.
          </div>
        )}
      </div>
    </div>
  );
};
