import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Trash2, Edit3, Paperclip, FileText, Download, X, Eye, BookOpen, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase/config';
import { collection, query, where, getDocs, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import clsx from 'clsx';

export default function Notes() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewFile, setPreviewFile] = useState(null);
  const [currentNote, setCurrentNote] = useState({ title: '', content: '', topic: '', attachment: null });
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (user) {
      fetchNotes();
    }
  }, [user]);

  async function fetchNotes() {
    try {
      const q = query(collection(db, 'notes'), where('userId', '==', user.uid));
      const querySnapshot = await getDocs(q);
      const fetchedNotes = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setNotes(fetchedNotes);
    } catch (err) {
      console.error("Error fetching notes", err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveNote() {
    if (!currentNote.title || (!currentNote.content && !currentNote.attachment)) return;
    try {
      const noteData = {
        title: currentNote.title,
        content: currentNote.content || '',
        topic: currentNote.topic || 'General',
        attachment: currentNote.attachment || null,
        updatedAt: new Date().toISOString()
      };

      if (currentNote.id) {
        await updateDoc(doc(db, 'notes', currentNote.id), noteData);
      } else {
        await addDoc(collection(db, 'notes'), {
          ...noteData,
          userId: user.uid,
          createdAt: new Date().toISOString()
        });
      }
      setIsModalOpen(false);
      setCurrentNote({ title: '', content: '', topic: '', attachment: null });
      fetchNotes();
    } catch (err) {
      console.error("Error saving note", err);
    }
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 1024 * 1024) {
        alert("File too large. For demo purposes, please upload files under 1MB. Integration with Firebase Storage is required for larger artifacts.");
        return;
      }
      
      setUploading(true);
      const reader = new FileReader();
      reader.onload = (event) => {
        setCurrentNote({
          ...currentNote,
          attachment: {
            name: file.name,
            size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
            type: file.type,
            data: event.target.result // Base64 Data
          }
        });
        setUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const downloadFile = (attachment) => {
    if (!attachment || !attachment.data) return;
    const link = document.createElement('a');
    link.href = attachment.data;
    link.download = attachment.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const openPreview = (attachment) => {
    setPreviewFile(attachment);
    setIsPreviewOpen(true);
  };

  async function handleDelete(id) {
    try {
      await deleteDoc(doc(db, 'notes', id));
      fetchNotes();
    } catch (err) {
      console.error("Error deleting note", err);
    }
  }

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(search.toLowerCase()) || 
    n.content.toLowerCase().includes(search.toLowerCase()) ||
    (n.topic && n.topic.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-serif text-academia-gold flex items-center gap-3">
            Archives & Notes
          </h1>
          <p className="text-academia-parchment/60 font-mono mt-2">Document your scholarly pursuit.</p>
        </div>
        
        <div className="flex gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="w-4 h-4 absolute left-3 top-3.5 text-academia-parchment/50" />
            <input 
              type="text" 
              placeholder="Search archives..." 
              className="input-field pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button 
            className="btn-primary flex items-center gap-2 whitespace-nowrap"
            onClick={() => {
              setCurrentNote({ title: '', content: '', topic: '', attachment: null });
              setIsModalOpen(true);
            }}
          >
            <Plus className="w-4 h-4" /> New Entry
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-10 text-future-cyan animate-pulse font-mono flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-t-2 border-future-cyan animate-spin" />
          Accessing Archives...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map((note, i) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-6 group flex flex-col h-full hover:border-future-cyan/30 transition-all"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-mono text-future-cyan bg-future-cyan/10 px-2 py-1 rounded border border-future-cyan/20 uppercase tracking-widest">
                  {note.topic || 'General'}
                </span>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => { setCurrentNote(note); setIsModalOpen(true); }} className="text-academia-gold hover:text-white transition-colors p-1"><Edit3 className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(note.id)} className="text-red-400 hover:text-red-300 transition-colors p-1"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
              <h3 className="text-xl font-serif text-white mb-2">{note.title}</h3>
              <p className="text-sm text-academia-parchment/70 font-mono line-clamp-3 whitespace-pre-wrap flex-grow mb-4">
                {note.content}
              </p>
              
              {note.attachment && (
                <div className="p-3 bg-white/5 rounded-lg border border-white/5 flex items-center justify-between group/file hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-2 overflow-hidden flex-grow">
                    <FileText className="w-4 h-4 text-academia-gold shrink-0" />
                    <div className="flex flex-col min-w-0">
                      <span className="text-[10px] font-mono text-academia-parchment truncate">{note.attachment.name}</span>
                      <span className="text-[8px] font-mono text-academia-parchment/30">{note.attachment.size}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button 
                      onClick={() => openPreview(note.attachment)}
                      className="p-1.5 hover:text-future-cyan transition-colors" 
                      title="Preview"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button 
                      onClick={() => downloadFile(note.attachment)}
                      className="p-1.5 hover:text-future-cyan transition-colors" 
                      title="Download"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
          {filteredNotes.length === 0 && !loading && (
            <div className="col-span-full flex flex-col items-center justify-center py-20 text-academia-parchment/30 font-mono gap-4">
              <BookOpen className="w-12 h-12 opacity-10 text-academia-gold" />
              <p>No archives found matching your query.</p>
            </div>
          )}
        </div>
      )}

      {/* Entry Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-dark-900/95 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="glass-panel p-8 w-full max-w-2xl max-h-[90vh] flex flex-col shadow-[0_0_50px_rgba(0,0,0,0.5)] border-future-cyan/10"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-serif text-academia-gold">{currentNote.id ? 'Refine Entry' : 'New Scholarly Entry'}</h2>
                <button onClick={() => setIsModalOpen(false)} className="text-academia-parchment/40 hover:text-white transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4 flex-1 overflow-y-auto pr-4 custom-scrollbar">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-academia-parchment/40 uppercase mb-1 tracking-widest">Title</label>
                    <input 
                      type="text" 
                      placeholder="Protocol Name..." 
                      className="input-field"
                      value={currentNote.title}
                      onChange={e => setCurrentNote({...currentNote, title: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-academia-parchment/40 uppercase mb-1 tracking-widest">Category</label>
                    <input 
                      type="text" 
                      placeholder="e.g. System Design, OS..." 
                      className="input-field"
                      value={currentNote.topic}
                      onChange={e => setCurrentNote({...currentNote, topic: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-academia-parchment/40 uppercase mb-1 tracking-widest">Content</label>
                  <textarea 
                    placeholder="Scribe your knowledge patterns here..." 
                    className="input-field h-48 resize-none font-mono text-sm leading-relaxed"
                    value={currentNote.content}
                    onChange={e => setCurrentNote({...currentNote, content: e.target.value})}
                  />
                </div>

                <div className="pt-4 border-t border-white/5">
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-[10px] font-mono text-academia-parchment/40 uppercase tracking-widest">Artifact Attachment</label>
                    {currentNote.attachment && (
                      <button 
                        onClick={() => openPreview(currentNote.attachment)}
                        className="text-[10px] font-mono text-future-cyan hover:underline flex items-center gap-1"
                      >
                        <Eye className="w-3 h-3" /> Live Preview
                      </button>
                    )}
                  </div>
                  
                  {currentNote.attachment ? (
                    <div className="flex items-center justify-between p-4 bg-future-cyan/5 border border-future-cyan/20 rounded-xl">
                      <div className="flex items-center gap-3">
                        <FileText className="w-6 h-6 text-future-cyan" />
                        <div>
                          <p className="text-xs font-mono text-white">{currentNote.attachment.name}</p>
                          <p className="text-[10px] font-mono text-academia-parchment/40">{currentNote.attachment.size}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => downloadFile(currentNote.attachment)}
                          className="p-2 hover:bg-future-cyan/10 rounded transition-colors"
                          title="Download"
                        >
                          <Download className="w-4 h-4 text-future-cyan" />
                        </button>
                        <button 
                          onClick={() => setCurrentNote({...currentNote, attachment: null})}
                          className="p-2 hover:bg-red-500/10 rounded transition-colors"
                          title="Remove"
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="relative">
                      <input 
                        type="file" 
                        id="note-file" 
                        className="hidden" 
                        onChange={handleFileUpload}
                        accept=".pdf,.doc,.docx,.pptx,.txt"
                      />
                      <label 
                        htmlFor="note-file" 
                        className={clsx(
                          "flex flex-col items-center justify-center p-8 border-2 border-dashed border-white/10 rounded-2xl cursor-pointer hover:border-future-cyan/30 transition-all group",
                          uploading && "pointer-events-none opacity-50"
                        )}
                      >
                        {uploading ? (
                          <div className="flex flex-col items-center gap-3">
                            <div className="w-8 h-8 border-2 border-future-cyan border-t-transparent animate-spin rounded-full" />
                            <span className="text-xs font-mono text-future-cyan animate-pulse">Syncing Artifact...</span>
                          </div>
                        ) : (
                          <>
                            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-3 group-hover:bg-future-cyan/10 transition-colors">
                              <Paperclip className="w-6 h-6 text-academia-gold group-hover:text-future-cyan group-hover:scale-110 transition-all" />
                            </div>
                            <span className="text-xs font-mono text-academia-parchment/60 group-hover:text-academia-parchment transition-colors">Attach Scholarly Resources (PDF, PPTX)</span>
                            <span className="text-[10px] font-mono text-academia-parchment/30 mt-1">Limit: 1MB for demo archives</span>
                          </>
                        )}
                      </label>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-white/5">
                <button 
                  className="px-6 py-2 text-academia-parchment/60 hover:text-white transition-colors font-mono text-[10px] uppercase tracking-[0.2em]"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button className="btn-primary px-10 py-2.5 text-[10px] uppercase tracking-[0.2em]" onClick={handleSaveNote}>
                  {currentNote.id ? 'Sync Changes' : 'Commit to Archives'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Preview Modal */}
      <AnimatePresence>
        {isPreviewOpen && previewFile && (
          <div className="fixed inset-0 bg-dark-950/98 backdrop-blur-xl z-[60] flex flex-col p-4">
            <div className="flex justify-between items-center mb-4 px-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-academia-gold/10 rounded-lg">
                  <FileText className="w-6 h-6 text-academia-gold" />
                </div>
                <div>
                  <h3 className="text-lg font-serif text-white">{previewFile.name}</h3>
                  <p className="text-[10px] font-mono text-academia-parchment/40 uppercase tracking-widest">{previewFile.size} • {previewFile.type}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => downloadFile(previewFile)}
                  className="btn-cyber flex items-center gap-2 text-xs py-2"
                >
                  <Download className="w-4 h-4" /> Download Artifact
                </button>
                <button 
                  onClick={() => setIsPreviewOpen(false)} 
                  className="p-2 hover:bg-white/10 rounded-full transition-colors text-academia-parchment/60 hover:text-white"
                >
                  <X className="w-8 h-8" />
                </button>
              </div>
            </div>
            
            <div className="flex-1 rounded-2xl bg-dark-900 border border-white/5 overflow-hidden shadow-2xl relative">
              {previewFile.type.includes('pdf') ? (
                <iframe 
                  src={previewFile.data} 
                  className="w-full h-full border-none"
                  title="PDF Preview"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-6 p-8">
                   <div className="w-24 h-24 bg-future-cyan/5 rounded-full flex items-center justify-center border border-future-cyan/20">
                      <AlertCircle className="w-12 h-12 text-future-cyan" />
                   </div>
                   <div className="text-center space-y-2">
                      <h4 className="text-xl font-serif text-white">Preview Protocol Restricted</h4>
                      <p className="text-sm text-academia-parchment/60 max-w-md mx-auto font-mono">
                        Direct preview is optimized for PDF documents. For other artifact types, please download for full reconstruction.
                      </p>
                   </div>
                   <button 
                    onClick={() => downloadFile(previewFile)}
                    className="btn-primary"
                   >
                    Download for Reconstruction
                   </button>
                </div>
              )}
              
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-6 py-2 bg-dark-800/80 backdrop-blur-md rounded-full border border-white/10 text-[10px] font-mono text-future-cyan uppercase tracking-widest animate-pulse">
                Secure View Active
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}


