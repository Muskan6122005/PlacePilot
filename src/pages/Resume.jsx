import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, FileText, CheckCircle, AlertTriangle, Lightbulb, Zap, ArrowRight, Download, Eye, X, AlertCircle } from 'lucide-react';
import clsx from 'clsx';

const atsSuggestions = [
  { title: 'Use Standard Job Titles', desc: 'ATS looks for common titles. Avoid "Code Ninja" or "Software Wizard". Use "Full Stack Developer".' },
  { title: 'Quantify Impact', desc: 'Instead of "Worked on a React app", use "Increased user engagement by 20% using React optimization techniques".' },
  { title: 'Keywords are King', desc: 'Mirror keywords from the job description (e.g., "REST APIs", "Kubernetes", "GraphQL").' },
  { title: 'Clean Formatting', desc: 'Avoid tables, columns, or images. ATS parses simple single-column layouts best.' },
  { title: 'Standard Fonts', desc: 'Use Inter, Arial, or Roboto. Avoid complex cursive or decorative fonts.' }
];

export default function Resume() {
  const [file, setFile] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [score, setScore] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const handleUpload = (e) => {
    const uploadedFile = e.target.files[0];
    if (uploadedFile) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFile({
          name: uploadedFile.name,
          size: (uploadedFile.size / (1024 * 1024)).toFixed(2) + ' MB',
          type: uploadedFile.type,
          data: event.target.result
        });
        setAnalyzing(true);
        setScore(null);
        
        // Mock analysis
        setTimeout(() => {
          setAnalyzing(false);
          setScore(78); // Simulate a score that needs improvement
        }, 2500);
      };
      reader.readAsDataURL(uploadedFile);
    }
  };

  const handleDownload = () => {
    if (!file) return;
    const link = document.createElement('a');
    link.href = file.data;
    link.download = `optimized_${file.name}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif text-academia-gold flex items-center gap-3">
          Resume Architect
        </h1>
        <p className="text-academia-parchment/60 font-mono mt-2">Build, analyze, and optimize your professional summary.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={clsx(
              "glass-panel p-8 flex flex-col items-center justify-center text-center border-dashed border-2 transition-all group",
              file ? "border-future-cyan/30 bg-future-cyan/5" : "border-white/10 hover:border-future-cyan/50"
            )}
          >
            <input 
              type="file" 
              id="resume-upload" 
              className="hidden" 
              accept=".pdf,.doc,.docx"
              onChange={handleUpload}
            />
            {!file ? (
              <label htmlFor="resume-upload" className="cursor-pointer flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-dark-700 flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(0,0,0,0.3)]">
                  <UploadCloud className="w-10 h-10 text-academia-gold" />
                </div>
                <div>
                  <h3 className="text-xl font-serif text-white mb-2">Upload Current Resume</h3>
                  <p className="text-sm text-academia-parchment/60 font-mono">
                    PDF, DOCX up to 5MB
                  </p>
                </div>
                <span className="btn-cyber mt-4">Select Artifact</span>
              </label>
            ) : (
              <div className="w-full flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-future-cyan/10 flex items-center justify-center border border-future-cyan/20">
                  <FileText className="w-10 h-10 text-future-cyan" />
                </div>
                <div>
                  <h3 className="text-lg font-serif text-white mb-1">{file.name}</h3>
                  <p className="text-xs font-mono text-academia-parchment/40 uppercase tracking-widest">{file.size} Artifact Detected</p>
                </div>
                <div className="flex gap-3 mt-2">
                  <button onClick={() => setIsPreviewOpen(true)} className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-mono text-white transition-all">
                    <Eye className="w-4 h-4 text-future-cyan" /> Preview
                  </button>
                  <label htmlFor="resume-upload" className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-xs font-mono text-white cursor-pointer transition-all">
                    <UploadCloud className="w-4 h-4 text-academia-gold" /> Replace
                  </label>
                </div>
              </div>
            )}
          </motion.div>

          <section className="glass-panel p-6">
            <h3 className="text-lg font-serif text-academia-gold mb-6 flex items-center gap-2 border-b border-white/5 pb-4">
              <Lightbulb className="w-5 h-5" /> 100% ATS Strategy
            </h3>
            <div className="space-y-4">
              {atsSuggestions.map((s, idx) => (
                <div key={idx} className="flex gap-4 group">
                  <div className="mt-1 shrink-0">
                    <div className="w-6 h-6 rounded-full bg-future-cyan/10 border border-future-cyan/30 flex items-center justify-center text-[10px] font-mono text-future-cyan group-hover:bg-future-cyan group-hover:text-dark-900 transition-all">
                      {idx + 1}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-white text-sm font-medium mb-1 group-hover:text-future-cyan transition-colors">{s.title}</h4>
                    <p className="text-xs text-academia-parchment/60 font-mono leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel p-8 flex flex-col"
        >
          <h2 className="text-xl font-serif text-academia-gold mb-6 border-b border-white/5 pb-4 flex items-center justify-between">
            ATS Analysis Report
            {score && <Zap className="w-5 h-5 text-future-cyan animate-pulse" />}
          </h2>
          
          <div className="flex-grow">
            {!file && !analyzing && !score && (
              <div className="h-full flex flex-col items-center justify-center text-academia-parchment/40 font-mono text-center gap-4 py-12">
                <FileText className="w-12 h-12 opacity-20" />
                <p>Awaiting artifact for protocol initialization...</p>
              </div>
            )}

            {analyzing && (
              <div className="h-full flex flex-col items-center justify-center gap-6 text-future-cyan font-mono py-12">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full border-4 border-future-cyan/10 border-t-future-cyan animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Zap className="w-6 h-6 animate-pulse" />
                  </div>
                </div>
                <div className="text-center">
                  <p className="animate-pulse mb-1 text-lg uppercase tracking-widest">Scanning Patterns...</p>
                  <p className="text-xs opacity-50">Cross-referencing 5,000+ industry keywords</p>
                </div>
              </div>
            )}

            {score && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center justify-between bg-white/5 p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-future-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <span className="block font-mono text-[10px] text-academia-parchment/40 uppercase tracking-[0.2em] mb-2">Neural Match Score</span>
                    <span className="text-6xl font-serif text-future-cyan font-bold">{score}%</span>
                  </div>
                  <div className="text-right relative z-10">
                    <div className={clsx(
                      "px-4 py-1.5 rounded-full text-[10px] font-mono border uppercase tracking-widest",
                      score >= 80 ? "bg-future-emerald/10 text-future-emerald border-future-emerald/30" : "bg-yellow-500/10 text-yellow-500 border-yellow-500/30"
                    )}>
                      {score >= 80 ? 'Optimal Pattern' : 'Suboptimal Matrix'}
                    </div>
                    <p className="text-[10px] font-mono text-academia-parchment/40 mt-2">v4.2 Engine</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h4 className="text-[10px] font-mono text-academia-gold uppercase tracking-[0.2em]">Protocol Adjustments Required:</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-4 p-4 bg-red-500/[0.03] border border-red-500/10 rounded-xl group hover:border-red-500/30 transition-colors">
                      <AlertTriangle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                      <div className="font-mono">
                        <span className="text-red-400 text-xs block mb-1 uppercase tracking-wider">Quantifiable Metrics Missing</span>
                        <p className="text-xs text-academia-parchment/70 leading-relaxed">
                          Neural scan detected low numerical density. Convert qualitative statements to quantitative metrics (e.g., "Increased efficiency" → "Optimized latency by 45%").
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-yellow-500/[0.03] border border-yellow-500/10 rounded-xl group hover:border-yellow-500/30 transition-colors">
                      <Zap className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
                      <div className="font-mono">
                        <span className="text-yellow-400 text-xs block mb-1 uppercase tracking-wider">Keyword Mismatch</span>
                        <p className="text-xs text-academia-parchment/70 leading-relaxed">
                          Critical nodes like "System Design", "Microservices", and "Agile Protocol" are absent. Integrate these into your summary.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-future-emerald/[0.03] border border-future-emerald/10 rounded-xl group">
                      <CheckCircle className="w-5 h-5 text-future-emerald shrink-0 mt-0.5" />
                      <div className="font-mono">
                        <span className="text-future-emerald text-xs block mb-1 uppercase tracking-wider">Structure Integrity</span>
                        <p className="text-xs text-academia-parchment/70 leading-relaxed">
                          Single-column layout verified. Parsing compatibility at 100%.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={handleDownload}
                  className="w-full btn-primary flex items-center justify-center gap-3 py-4 shadow-[0_0_20px_rgba(0,240,255,0.1)] hover:shadow-[0_0_30px_rgba(0,240,255,0.2)] transition-all"
                >
                  Generate Optimized Artifact <Download className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Preview Modal */}
      <AnimatePresence>
        {isPreviewOpen && file && (
          <div className="fixed inset-0 bg-dark-950/98 backdrop-blur-xl z-[60] flex flex-col p-4">
            <div className="flex justify-between items-center mb-6 px-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-future-cyan/10 rounded-xl border border-future-cyan/20">
                  <FileText className="w-8 h-8 text-future-cyan" />
                </div>
                <div>
                  <h3 className="text-xl font-serif text-white">{file.name}</h3>
                  <p className="text-[10px] font-mono text-academia-parchment/40 uppercase tracking-widest">{file.size} • Neural Scan Active</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={handleDownload}
                  className="btn-cyber flex items-center gap-2 text-xs py-2 px-6"
                >
                  <Download className="w-4 h-4" /> Download Artifact
                </button>
                <button 
                  onClick={() => setIsPreviewOpen(false)} 
                  className="p-2 hover:bg-white/10 rounded-full transition-colors text-academia-parchment/60 hover:text-white"
                >
                  <X className="w-10 h-10" />
                </button>
              </div>
            </div>
            
            <div className="flex-1 rounded-3xl bg-dark-900 border border-white/5 overflow-hidden shadow-2xl relative">
              {file.type.includes('pdf') ? (
                <iframe 
                  src={file.data} 
                  className="w-full h-full border-none"
                  title="Resume Preview"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-8">
                   <div className="w-24 h-24 bg-future-cyan/5 rounded-full flex items-center justify-center border border-future-cyan/20 animate-pulse">
                      <AlertCircle className="w-12 h-12 text-future-cyan" />
                   </div>
                   <div className="text-center space-y-3">
                      <h4 className="text-2xl font-serif text-white">Preview Matrix Restricted</h4>
                      <p className="text-sm text-academia-parchment/60 max-w-md mx-auto font-mono leading-relaxed">
                        Direct neural preview is currently optimized for PDF artifacts. For DOCX files, please use the reconstruction download protocol.
                      </p>
                   </div>
                   <button 
                    onClick={handleDownload}
                    className="btn-primary px-8"
                   >
                    Download Artifact
                   </button>
                </div>
              )}
              
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 px-8 py-2.5 bg-dark-800/90 backdrop-blur-md rounded-full border border-future-cyan/20 text-[10px] font-mono text-future-cyan uppercase tracking-[0.3em] shadow-[0_0_20px_rgba(0,240,255,0.1)]">
                Neural View Enabled
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}


