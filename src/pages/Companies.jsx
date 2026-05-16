import { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, ChevronRight, DollarSign, Award, ExternalLink, Search, Briefcase, Globe } from 'lucide-react';
import clsx from 'clsx';

const companies = [
  { 
    id: 1, name: 'Google', role: 'SWE', package: '40-60 LPA', difficulty: 'Hard', 
    careers: 'https://www.google.com/about/careers/applications/jobs/results/?q=Software%20Engineer',
    topics: ['Dynamic Programming', 'Graph Algorithms', 'System Design', 'Core OS'],
    rounds: [
      { name: 'Online Assessment', detail: '2 coding questions (Medium-Hard), 20 MCQs on CS Fundamentals.' },
      { name: 'Technical Interview 1', detail: 'Focus on DSA (Trees, Graphs, DP). 45 minutes.' },
      { name: 'System Design & Core CS', detail: 'OS, DBMS, and high-level design principles.' }
    ]
  },
  { 
    id: 2, name: 'Microsoft', role: 'SDE', package: '45-50 LPA', difficulty: 'Medium',
    careers: 'https://careers.microsoft.com/us/en/search-results?keywords=Software%20Engineer',
    topics: ['Linked Lists', 'Arrays', 'Strings', 'System Design'],
    rounds: [
      { name: 'Codility Test', detail: '3 coding questions in 90 minutes. Focus on edge cases.' },
      { name: 'DSA Round', detail: 'Heavy focus on Linked Lists and Binary Trees.' },
      { name: 'Managerial Round', detail: 'Behavioral + basic technical overview.' }
    ]
  },
  { 
    id: 3, name: 'Amazon', role: 'SDE 1', package: '30-45 LPA', difficulty: 'Medium',
    careers: 'https://www.amazon.jobs/en/search?base_query=Software+Development+Engineer',
    topics: ['Hash Maps', 'Priority Queues', 'Object Oriented Design'],
    rounds: [
      { name: 'OA', detail: 'Coding + Behavioral (Leadership Principles).' },
      { name: 'Technical Round 1', detail: 'DSA + Leadership Principles (STAR method).' },
      { name: 'Bar Raiser', detail: 'Hardest round, focus on architecture and cultural fit.' }
    ]
  },
  { 
    id: 4, name: 'Atlassian', role: 'Graduate SWE', package: '50-80 LPA', difficulty: 'Hard',
    careers: 'https://www.atlassian.com/company/careers/all-jobs?search=Software+Engineer',
    topics: ['Concurrency', 'Design Patterns', 'API Design'],
    rounds: [
      { name: 'Coding Challenge', detail: 'Focus on clean code and unit tests.' },
      { name: 'Technical 1', detail: 'DSA + Architecture design.' },
      { name: 'Values Fit', detail: 'In-depth behavioral assessment.' }
    ]
  },
  { 
    id: 5, name: 'Meta', role: 'Software Engineer', package: '50-70 LPA', difficulty: 'Hard',
    careers: 'https://www.metacareers.com/jobs/?q=software%20engineer',
    topics: ['Strings', 'Sorting', 'Trie', 'Memory Management'],
    rounds: [
      { name: 'Screening', detail: '2 medium DSA questions in 45 minutes.' },
      { name: 'Onsite 1', detail: 'Product Design / Systems Architecture.' },
      { name: 'Onsite 2', detail: 'Behavioral (Impact and ownership).' }
    ]
  },
  { 
    id: 6, name: 'NVIDIA', role: 'System Software', package: '45-65 LPA', difficulty: 'Hard',
    careers: 'https://nvidia.wd5.myworkdayjobs.com/NVIDIAExternalCareerSite',
    topics: ['C/C++', 'Computer Architecture', 'Multithreading'],
    rounds: [
      { name: 'Hardware Basics', detail: 'Logic gates, Cache memory, and OS internals.' },
      { name: 'C++ Mastery', detail: 'Pointers, memory layout, and optimization.' }
    ]
  },
  { 
    id: 7, name: 'Adobe', role: 'MTS 1', package: '35-50 LPA', difficulty: 'Medium',
    careers: 'https://adobe.wd5.myworkdayjobs.com/external_experienced',
    topics: ['Backtracking', 'Sliding Window', 'OOPs'],
    rounds: [
      { name: 'Aptitude + Code', detail: 'Logical reasoning and 2 easy coding questions.' },
      { name: 'DSA Final', detail: 'Recursion and Backtracking focus.' }
    ]
  }
];

export default function Companies() {
  const [selectedCompany, setSelectedCompany] = useState(companies[0]);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCompanies = companies.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-serif text-academia-gold flex items-center gap-3">
          <Building2 className="w-8 h-8 text-future-cyan" />
          Company Archives
        </h1>
        <p className="text-academia-parchment/60 font-mono mt-2">Targeted intelligence for corporate placement.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 h-[calc(100vh-200px)]">
        {/* Sidebar */}
        <div className="w-full lg:w-1/3 space-y-4 flex flex-col">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-academia-parchment/40" />
            <input 
              type="text" 
              placeholder="Search companies or roles..." 
              className="input-field pl-10 py-2 text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="glass-panel p-2 overflow-y-auto flex-grow space-y-2">
            {filteredCompanies.map(company => (
              <motion.div 
                layoutId={`company-${company.id}`}
                key={company.id}
                onClick={() => setSelectedCompany(company)}
                className={clsx(
                  "p-4 rounded-lg cursor-pointer transition-all border flex items-center justify-between group",
                  selectedCompany.id === company.id 
                    ? "bg-future-cyan/10 border-future-cyan text-white shadow-[0_0_10px_rgba(0,240,255,0.1)]"
                    : "bg-dark-900/50 border-white/5 text-academia-parchment/70 hover:border-academia-gold/30 hover:text-academia-gold"
                )}
              >
                <div>
                  <div className="font-serif text-lg">{company.name}</div>
                  <div className="text-xs font-mono opacity-60">{company.role}</div>
                </div>
                <ChevronRight className={clsx("w-4 h-4 transition-transform group-hover:translate-x-1", selectedCompany.id === company.id ? "text-future-cyan" : "opacity-30")} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Details */}
        <motion.div 
          key={selectedCompany.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full lg:w-2/3 glass-panel p-8 overflow-y-auto custom-scrollbar"
        >
          <div className="flex justify-between items-start mb-8 pb-6 border-b border-white/5">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h2 className="text-4xl font-serif text-white">{selectedCompany.name}</h2>
                <a 
                  href={selectedCompany.careers} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 bg-future-cyan/10 rounded-full hover:bg-future-cyan/20 transition-colors group"
                  title="View Fresh Openings"
                >
                  <Globe className="w-5 h-5 text-future-cyan group-hover:scale-110 transition-transform" />
                </a>
              </div>
              <div className="flex gap-4 font-mono text-sm">
                <span className="flex items-center gap-1 text-future-cyan"><Award className="w-4 h-4"/> {selectedCompany.role}</span>
                <span className="flex items-center gap-1 text-future-emerald"><DollarSign className="w-4 h-4"/> {selectedCompany.package}</span>
              </div>
            </div>
            <span className={clsx(
              "px-3 py-1 rounded text-xs font-mono",
              selectedCompany.difficulty === 'Hard' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
            )}>
              {selectedCompany.difficulty}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-8">
              <section>
                <h3 className="text-xl font-serif text-academia-gold mb-4 flex items-center gap-2">
                   <Briefcase className="w-5 h-5" /> Preparation Roadmap
                </h3>
                <div className="space-y-4">
                  {selectedCompany.rounds.map((round, idx) => (
                    <div key={idx} className="bg-dark-700/50 p-4 rounded border border-white/5 hover:border-future-cyan/20 transition-colors">
                      <h4 className="text-white font-medium mb-1">{idx + 1}. {round.name}</h4>
                      <p className="text-sm font-mono text-academia-parchment/60 leading-relaxed">{round.detail}</p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="space-y-8">
              <section>
                <h3 className="text-xl font-serif text-academia-gold mb-4">Top Asked Topics</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedCompany.topics.map(topic => (
                    <span key={topic} className="bg-white/5 px-3 py-1 rounded-full text-xs font-mono text-academia-parchment/80 border border-white/10 hover:border-future-cyan/50 hover:bg-future-cyan/5 transition-all cursor-pointer">
                      {topic}
                    </span>
                  ))}
                </div>
              </section>

              <section className="p-6 border border-future-cyan/20 rounded-xl bg-future-cyan/5">
                <h3 className="text-lg font-serif text-white mb-3 flex items-center gap-2">
                  <ExternalLink className="w-4 h-4 text-future-cyan" /> Fresh Openings
                </h3>
                <p className="text-sm text-academia-parchment/60 mb-4 font-mono">
                  Real-time job feed active for {selectedCompany.name}. Click below to view the latest technical roles and apply directly.
                </p>
                <a 
                  href={selectedCompany.careers} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-cyber w-full py-2 flex justify-center items-center gap-2"
                >
                  Apply to Protocol <ExternalLink className="w-4 h-4" />
                </a>
              </section>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

