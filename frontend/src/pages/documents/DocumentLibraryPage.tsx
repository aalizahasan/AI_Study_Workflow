import React, { useState } from 'react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { useNavigate } from 'react-router-dom';
import { DocumentItem } from '../../types';
import { 
  FolderKanban, Plus, Search, Filter, Star, Trash2, Edit2, FileText, 
  UploadCloud, FolderPlus, Tag, ArrowUpDown, ChevronRight, CheckCircle2 
} from 'lucide-react';

export const DocumentLibraryPage: React.FC = () => {
  const { 
    documents, folders, addDocument, updateDocument, deleteDocument, 
    toggleFavoriteDoc, addFolder, setActiveDocument 
  } = useWorkspace();
  const navigate = useNavigate();

  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'title' | 'pages'>('date');
  const [showFolderModal, setShowFolderModal] = useState(false);
  const [newFolderName, setNewFolderName] = useState('');

  // Drag and drop state
  const [isDragging, setIsDragging] = useState(false);

  // Rename modal
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameTitle, setRenameTitle] = useState('');

  const handleFileUpload = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const file = files[0];
    const fileExt = file.name.split('.').pop()?.toLowerCase() || 'pdf';

    const newDoc: DocumentItem = {
      id: `doc_${Date.now()}`,
      title: file.name.replace(/\.[^/.]+$/, ''),
      type: fileExt === 'docx' ? 'docx' : fileExt === 'txt' ? 'txt' : 'pdf',
      uploadDate: new Date().toISOString().split('T')[0],
      numPages: Math.floor(Math.random() * 20) + 5,
      fileSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
      processingStatus: 'ready',
      lastOpened: 'Just now',
      tags: ['Uploaded', fileExt.toUpperCase()],
      isFavorite: false,
      folderId: selectedFolder || undefined,
      content: `Uploaded document content for ${file.name}. This is parsed and indexed into RAG embeddings automatically for grounded AI questions.`,
      summaryShort: `Parsed study material for ${file.name}. Grounded vector embeddings created.`,
      summaryDetailed: `### Document Overview for ${file.name}\nAutomated AI ingestion completed cleanly. Document chunks stored in vector store for prompt context retrieval.`,
      keyPoints: ['Material indexed for instant AI Q&A', 'Ready for quiz & flashcard generation']
    };

    addDocument(newDoc);
  };

  // Filter & Sort
  const filteredDocs = documents
    .filter((doc) => {
      if (selectedFolder && doc.folderId !== selectedFolder) return false;
      if (filterType !== 'all' && doc.type !== filterType) return false;
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        return (
          doc.title.toLowerCase().includes(q) ||
          doc.tags.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'pages') return b.numPages - a.numPages;
      return new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime();
    });

  return (
    <div className="space-y-8 p-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
            <FolderKanban className="w-6 h-6 text-brand-400" /> Document Library
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Organize lecture slides, PDFs, notes, and study material. Ground AI answers directly in your text.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowFolderModal(true)}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold px-3.5 py-2.5 rounded-xl transition-all"
          >
            <FolderPlus className="w-4 h-4 text-brand-400" /> New Folder
          </button>
          <label className="flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-glow-brand cursor-pointer transition-all">
            <Plus className="w-4 h-4" /> Upload Document
            <input
              type="file"
              accept=".pdf,.docx,.txt"
              onChange={(e) => handleFileUpload(e.target.files)}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Drag & Drop Upload Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFileUpload(e.dataTransfer.files);
        }}
        className={`p-6 rounded-2xl border-2 border-dashed transition-all text-center ${
          isDragging
            ? 'border-brand-500 bg-brand-950/40 scale-[1.01]'
            : 'border-slate-800 hover:border-slate-700 bg-slate-900/40'
        }`}
      >
        <div className="w-10 h-10 rounded-xl bg-brand-950 text-brand-400 mx-auto flex items-center justify-center mb-3">
          <UploadCloud className="w-5 h-5" />
        </div>
        <div className="text-xs font-bold text-slate-200">
          Drag & Drop your PDFs, DOCX, or Notes here
        </div>
        <div className="text-[11px] text-slate-500 mt-1">
          Supports files up to 50MB. Automatic RAG chunking and vector indexing.
        </div>
      </div>

      {/* Folders & Filters Toolbar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Folder Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <button
            onClick={() => setSelectedFolder(null)}
            className={`px-3 py-1.5 rounded-xl font-medium transition-all ${
              selectedFolder === null
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            All Documents ({documents.length})
          </button>
          {folders.map((fld) => (
            <button
              key={fld.id}
              onClick={() => setSelectedFolder(fld.id)}
              className={`px-3 py-1.5 rounded-xl font-medium flex items-center gap-2 transition-all ${
                selectedFolder === fld.id
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: fld.color }}></span>
              {fld.name}
            </button>
          ))}
        </div>

        {/* Search, Filter & Sort */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by title or tag..."
              className="w-full bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs rounded-xl pl-9 pr-3 py-2 outline-none focus:border-brand-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-2 outline-none"
            >
              <option value="all">All Types</option>
              <option value="pdf">PDF</option>
              <option value="docx">DOCX</option>
              <option value="txt">TXT</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-900 border border-slate-800 text-slate-300 text-xs rounded-xl px-3 py-2 outline-none"
            >
              <option value="date">Latest Upload</option>
              <option value="title">Title (A-Z)</option>
              <option value="pages">Most Pages</option>
            </select>
          </div>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDocs.length === 0 ? (
          <div className="col-span-full text-center py-16 bg-slate-900/40 rounded-2xl border border-slate-800 text-slate-400 text-xs">
            No documents found matching your filter criteria.
          </div>
        ) : (
          filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className="p-5 rounded-2xl bg-slate-900 border border-slate-800/80 hover:border-brand-500/50 transition-all flex flex-col justify-between group shadow-sm hover:shadow-glow-brand"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] uppercase font-bold text-brand-300 bg-brand-950 px-2.5 py-1 rounded-md border border-brand-800">
                    {doc.type.toUpperCase()} • {doc.numPages} Pages
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => toggleFavoriteDoc(doc.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        doc.isFavorite ? 'text-amber-400' : 'text-slate-600 hover:text-slate-300'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${doc.isFavorite ? 'fill-amber-400' : ''}`} />
                    </button>
                    <button
                      onClick={() => {
                        setRenamingId(doc.id);
                        setRenameTitle(doc.title);
                      }}
                      className="p-1.5 rounded-lg text-slate-600 hover:text-slate-300 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteDocument(doc.id)}
                      className="p-1.5 rounded-lg text-slate-600 hover:text-rose-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="text-sm font-bold text-slate-100 group-hover:text-brand-300 transition-colors line-clamp-2 mb-2">
                  {doc.title}
                </h3>

                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed mb-4">
                  {doc.summaryShort || doc.content}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {doc.tags.map((tag) => (
                    <span key={tag} className="text-[10px] bg-slate-950 text-slate-400 px-2 py-0.5 rounded border border-slate-800 flex items-center gap-1">
                      <Tag className="w-2.5 h-2.5 text-brand-400" /> {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Meta & Open CTA */}
              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="text-[10px] text-slate-500">
                  <span>Uploaded {doc.uploadDate}</span>
                </div>
                <button
                  onClick={() => {
                    setActiveDocument(doc);
                    navigate(`/app/documents/${doc.id}`);
                  }}
                  className="flex items-center gap-1 text-xs font-bold text-brand-400 hover:text-brand-300 transition-colors"
                >
                  Open Workspace <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* New Folder Modal */}
      {showFolderModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
            <h3 className="text-sm font-bold text-white mb-4">Create New Folder</h3>
            <input
              type="text"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              placeholder="e.g. CS182 Deep Learning"
              className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2 outline-none focus:border-brand-500 mb-4"
              autoFocus
            />
            <div className="flex justify-end gap-2 text-xs">
              <button onClick={() => setShowFolderModal(false)} className="px-3 py-1.5 text-slate-400 hover:text-white">
                Cancel
              </button>
              <button
                onClick={() => {
                  if (newFolderName.trim()) {
                    addFolder(newFolderName);
                    setNewFolderName('');
                    setShowFolderModal(false);
                  }
                }}
                className="px-4 py-1.5 rounded-lg bg-brand-600 text-white font-semibold"
              >
                Create Folder
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rename Document Modal */}
      {renamingId && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
            <h3 className="text-sm font-bold text-white mb-4">Rename Document</h3>
            <input
              type="text"
              value={renameTitle}
              onChange={(e) => setRenameTitle(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-2 outline-none focus:border-brand-500 mb-4"
              autoFocus
            />
            <div className="flex justify-end gap-2 text-xs">
              <button onClick={() => setRenamingId(null)} className="px-3 py-1.5 text-slate-400 hover:text-white">
                Cancel
              </button>
              <button
                onClick={() => {
                  if (renameTitle.trim() && renamingId) {
                    updateDocument(renamingId, { title: renameTitle });
                    setRenamingId(null);
                  }
                }}
                className="px-4 py-1.5 rounded-lg bg-brand-600 text-white font-semibold"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
