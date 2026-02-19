
import React, { useState } from 'react';
import { Document } from '../types';
import { suggestAccreditationTags } from '../services/geminiService';

interface DocumentRepoProps {
  documents: Document[];
  addDocument: (doc: Document) => void;
  updateDocument: (doc: Document) => void;
}

const DocumentRepo: React.FC<DocumentRepoProps> = ({ documents, addDocument, updateDocument }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [search, setSearch] = useState('');
  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  const [tempTags, setTempTags] = useState<string[]>([]);
  const [newTagInput, setNewTagInput] = useState('');

  const filteredDocs = documents.filter(doc => 
    doc.name.toLowerCase().includes(search.toLowerCase()) || 
    doc.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
  );

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const suggestedTags = await suggestAccreditationTags(file.name);
    
    const newDoc: Document = {
      id: `doc-${Date.now()}`,
      name: file.name,
      type: file.name.split('.').pop() || 'unknown',
      category: 'Evidence',
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'Draft',
      tags: suggestedTags
    };

    addDocument(newDoc);
    setIsUploading(false);
  };

  const startEditingTags = (doc: Document) => {
    setEditingDocId(doc.id);
    setTempTags([...doc.tags]);
    setNewTagInput('');
  };

  const cancelEditing = () => {
    setEditingDocId(null);
    setTempTags([]);
    setNewTagInput('');
  };

  const removeTempTag = (tagToRemove: string) => {
    setTempTags(prev => prev.filter(t => t !== tagToRemove));
  };

  const addTempTag = () => {
    const trimmed = newTagInput.trim().toUpperCase();
    if (trimmed && !tempTags.includes(trimmed)) {
      setTempTags(prev => [...prev, trimmed]);
      setNewTagInput('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTempTag();
    }
  };

  const saveUpdatedTags = (doc: Document) => {
    const updatedDoc = { ...doc, tags: tempTags };
    updateDocument(updatedDoc);
    setEditingDocId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 uppercase tracking-tighter">Evidence Vault</h2>
          <p className="text-slate-500 text-sm font-medium">Institutional QA Repository & Traceability</p>
        </div>
        <div className="flex gap-2">
          <label className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 cursor-pointer transition-all shadow-xl shadow-blue-500/20 active:scale-95">
            <i className="fas fa-cloud-upload-alt"></i>
            {isUploading ? 'Analyzing AI Context...' : 'Upload Evidence'}
            <input type="file" className="hidden" onChange={handleFileUpload} />
          </label>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
            <input 
              type="text" 
              placeholder="Search by name or accreditation tag (e.g. ABET-C4)..." 
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-bold focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-inner"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <select className="bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 shadow-sm appearance-none min-w-[150px]">
              <option>All Categories</option>
              <option>Policy</option>
              <option>Evidence</option>
              <option>Curriculum</option>
              <option>Legislation</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 text-[9px] uppercase tracking-[0.2em] font-black border-b border-slate-100">
                <th className="px-8 py-6">Document Identity</th>
                <th className="px-8 py-6">Classification</th>
                <th className="px-8 py-6 min-w-[250px]">Accreditation Tags</th>
                <th className="px-8 py-6">Date</th>
                <th className="px-8 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredDocs.map(doc => (
                <tr key={doc.id} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                        doc.type === 'pdf' ? 'bg-rose-50 text-rose-500 border border-rose-100' : 'bg-blue-50 text-blue-500 border border-blue-100'
                      }`}>
                        <i className={`fas fa-file-${doc.type === 'pdf' ? 'pdf' : 'word'} text-lg`}></i>
                      </div>
                      <div>
                        <span className="font-black text-slate-800 text-xs block">{doc.name}</span>
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{doc.type} format</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-[9px] font-black px-2.5 py-1.5 bg-slate-100 text-slate-500 rounded-lg uppercase tracking-widest border border-slate-200">{doc.category}</span>
                  </td>
                  <td className="px-8 py-6">
                    {editingDocId === doc.id ? (
                      <div className="flex flex-col gap-2 p-2 bg-slate-50 rounded-2xl border border-blue-100 shadow-inner">
                        <div className="flex flex-wrap gap-1 mb-1">
                          {tempTags.map(tag => (
                            <span key={tag} className="flex items-center gap-1 text-[9px] bg-blue-600 text-white px-2 py-1 rounded-lg uppercase font-black tracking-widest shadow-sm">
                              {tag}
                              <button onClick={() => removeTempTag(tag)} className="hover:text-rose-200 transition-colors">
                                <i className="fas fa-times-circle"></i>
                              </button>
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <input 
                            type="text"
                            value={newTagInput}
                            onChange={(e) => setNewTagInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Add tag..."
                            className="flex-1 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-[10px] font-bold uppercase tracking-widest focus:ring-2 focus:ring-blue-500 outline-none"
                            autoFocus
                          />
                          <button onClick={addTempTag} className="bg-blue-600 text-white w-8 h-8 rounded-lg flex items-center justify-center hover:bg-blue-700 active:scale-90 transition-all">
                            <i className="fas fa-plus"></i>
                          </button>
                        </div>
                        <div className="flex justify-end gap-2 mt-1">
                          <button onClick={cancelEditing} className="text-[8px] font-black uppercase tracking-widest text-slate-400 hover:text-slate-600">Cancel</button>
                          <button onClick={() => saveUpdatedTags(doc)} className="text-[8px] font-black uppercase tracking-widest text-blue-600 hover:text-blue-800">Save Changes</button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-1.5">
                        {doc.tags.map(tag => (
                          <span key={tag} className="text-[9px] bg-white text-blue-600 px-2 py-1 rounded-lg border border-blue-100 uppercase font-black tracking-widest shadow-sm group-hover:bg-blue-50 transition-colors">
                            {tag}
                          </span>
                        ))}
                        <button 
                          onClick={() => startEditingTags(doc)}
                          className="w-6 h-6 rounded-lg text-slate-300 hover:text-blue-500 hover:bg-blue-50 flex items-center justify-center transition-all opacity-0 group-hover:opacity-100"
                          title="Edit Tags"
                        >
                          <i className="fas fa-pencil-alt text-[10px]"></i>
                        </button>
                      </div>
                    )}
                  </td>
                  <td className="px-8 py-6">
                     <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{doc.uploadDate}</span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end items-center gap-2">
                      <button className="w-9 h-9 flex items-center justify-center bg-white text-slate-400 hover:text-blue-600 hover:border-blue-200 rounded-xl border border-slate-100 transition-all shadow-sm active:scale-90">
                        <i className="fas fa-download"></i>
                      </button>
                      <button className="w-9 h-9 flex items-center justify-center bg-white text-slate-400 hover:text-rose-600 hover:border-rose-200 rounded-xl border border-slate-100 transition-all shadow-sm active:scale-90">
                        <i className="fas fa-trash-alt"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredDocs.length === 0 && (
            <div className="p-20 text-center">
              <div className="w-20 h-20 bg-slate-50 text-slate-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-folder-open text-3xl"></i>
              </div>
              <h4 className="font-black text-slate-400 uppercase tracking-widest">Repository Empty</h4>
              <p className="text-slate-300 text-xs font-medium mt-1">No artifacts matching current filters were located.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentRepo;
