import React, { createContext, useContext, useState } from 'react';
import { 
  DocumentItem, Folder, Note, Quiz, QuizAttempt, FlashcardDeck, 
  StudyPlan, StudySessionItem, Conversation, GlobalSearchResult 
} from '../types';
import { 
  initialDocuments, initialFolders, initialNotes, initialQuizzes, 
  initialQuizAttempts, initialFlashcardDecks, initialStudyPlan, 
  initialStudySessions, initialConversations 
} from '../data/demoData';
import { useToast } from './ToastContext';
import { apiService } from '../services/apiService';

interface WorkspaceContextType {
  documents: DocumentItem[];
  folders: Folder[];
  notes: Note[];
  quizzes: Quiz[];
  quizAttempts: QuizAttempt[];
  flashcardDecks: FlashcardDeck[];
  conversations: Conversation[];
  studyPlan: StudyPlan;
  studySessions: StudySessionItem[];
  activeDocument: DocumentItem | null;
  isSearchOpen: boolean;
  isFloatingAIOpen: boolean;

  setActiveDocument: (doc: DocumentItem | null) => void;
  setIsSearchOpen: (open: boolean) => void;
  setIsFloatingAIOpen: (open: boolean) => void;

  addDocument: (doc: DocumentItem) => void;
  updateDocument: (id: string, updated: Partial<DocumentItem>) => void;
  deleteDocument: (id: string) => void;
  toggleFavoriteDoc: (id: string) => void;

  addFolder: (name: string, color?: string) => void;

  addNote: (note: Note) => void;
  updateNote: (id: string, updated: Partial<Note>) => void;
  deleteNote: (id: string) => void;

  addQuiz: (quiz: Quiz) => void;
  addQuizAttempt: (attempt: QuizAttempt) => void;

  addFlashcardDeck: (deck: FlashcardDeck) => void;
  updateCardStatus: (deckId: string, cardId: string, status: 'know' | 'practice') => void;

  addConversationMessage: (convId: string, text: string, sender: 'user' | 'ai', pageRef?: string) => void;
  createConversation: (title: string, docId?: string) => string;

  searchAll: (query: string) => GlobalSearchResult[];
}

const WorkspaceContext = createContext<WorkspaceContextType | undefined>(undefined);

export const WorkspaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { addToast } = useToast();

  const [documents, setDocuments] = useState<DocumentItem[]>(initialDocuments);
  const [folders, setFolders] = useState<Folder[]>(initialFolders);
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [quizzes, setQuizzes] = useState<Quiz[]>(initialQuizzes);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>(initialQuizAttempts);
  const [flashcardDecks, setFlashcardDecks] = useState<FlashcardDeck[]>(initialFlashcardDecks);
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [studyPlan] = useState<StudyPlan>(initialStudyPlan);
  const [studySessions] = useState<StudySessionItem[]>(initialStudySessions);

  const [activeDocument, setActiveDocument] = useState<DocumentItem | null>(initialDocuments[0]);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isFloatingAIOpen, setIsFloatingAIOpen] = useState<boolean>(false);

  // Document Operations
  const addDocument = (doc: DocumentItem) => {
    setDocuments(prev => [doc, ...prev]);
    setActiveDocument(doc);
    addToast('Document Processed', 'success', `"${doc.title}" indexed into RAG vector embeddings.`);
  };

  const updateDocument = (id: string, updated: Partial<DocumentItem>) => {
    setDocuments(prev => prev.map(d => d.id === id ? { ...d, ...updated } : d));
    if (activeDocument && activeDocument.id === id) {
      setActiveDocument(prev => prev ? { ...prev, ...updated } : null);
    }
    addToast('Document Updated', 'success');
  };

  const deleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
    if (activeDocument && activeDocument.id === id) {
      setActiveDocument(documents.find(d => d.id !== id) || null);
    }
    addToast('Document Deleted', 'info');
  };

  const toggleFavoriteDoc = (id: string) => {
    setDocuments(prev => prev.map(d => d.id === id ? { ...d, isFavorite: !d.isFavorite } : d));
  };

  const addFolder = (name: string, color?: string) => {
    const newFld: Folder = { id: `fld_${Date.now()}`, name, color: color || '#6366F1' };
    setFolders(prev => [...prev, newFld]);
    addToast('Folder Created', 'success', `Folder "${name}" created.`);
  };

  // Note Operations
  const addNote = (note: Note) => {
    setNotes(prev => [note, ...prev]);
    addToast('Note Created', 'success');
  };

  const updateNote = (id: string, updated: Partial<Note>) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, ...updated } : n));
    addToast('Note Saved', 'success');
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
    addToast('Note Deleted', 'info');
  };

  // Quiz Operations
  const addQuiz = (quiz: Quiz) => {
    setQuizzes(prev => [quiz, ...prev]);
    addToast('Quiz Generated', 'success', `"${quiz.title}" is ready.`);
  };

  const addQuizAttempt = (attempt: QuizAttempt) => {
    setQuizAttempts(prev => [attempt, ...prev]);
    const pct = Math.round((attempt.score / attempt.totalQuestions) * 100);
    addToast('Quiz Submitted', 'success', `Score: ${attempt.score}/${attempt.totalQuestions} (${pct}%)`);
  };

  // Flashcards
  const addFlashcardDeck = (deck: FlashcardDeck) => {
    setFlashcardDecks(prev => [deck, ...prev]);
    addToast('Flashcards Created', 'success', `${deck.totalCards} cards generated.`);
  };

  const updateCardStatus = (deckId: string, cardId: string, status: 'know' | 'practice') => {
    setFlashcardDecks(prev => prev.map(deck => {
      if (deck.id !== deckId) return deck;
      const updatedCards = deck.cards.map(c => c.id === cardId ? { ...c, status } : c);
      const knownCount = updatedCards.filter(c => c.status === 'know').length;
      const practiceCount = updatedCards.filter(c => c.status === 'practice').length;
      return {
        ...deck,
        cards: updatedCards,
        knownCards: knownCount,
        needPracticeCards: practiceCount
      };
    }));
    addToast(`Card Marked: ${status === 'know' ? 'Know It' : 'Need Practice'}`, 'info');
  };

  // Conversations
  const createConversation = (title: string, docId?: string): string => {
    const newId = `conv_${Date.now()}`;
    const newConv: Conversation = {
      id: newId,
      title,
      documentId: docId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: []
    };
    setConversations(prev => [newConv, ...prev]);
    return newId;
  };

  const addConversationMessage = (convId: string, text: string, sender: 'user' | 'ai', pageRef?: string) => {
    setConversations(prev => prev.map(c => {
      if (c.id !== convId) return c;
      const newMsg = {
        id: `msg_${Date.now()}`,
        sender,
        text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        pageReference: pageRef
      };
      return {
        ...c,
        updatedAt: new Date().toISOString(),
        messages: [...c.messages, newMsg]
      };
    }));
  };

  // Global Search
  const searchAll = (query: string): GlobalSearchResult[] => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    const results: GlobalSearchResult[] = [];

    documents.forEach(d => {
      if (d.title.toLowerCase().includes(q) || d.tags.some(t => t.toLowerCase().includes(q))) {
        results.push({
          id: d.id,
          title: d.title,
          category: 'document',
          subtitle: `${d.type.toUpperCase()} • ${d.numPages} pages`,
          link: `/app/documents/${d.id}`
        });
      }
    });

    notes.forEach(n => {
      if (n.title.toLowerCase().includes(q) || n.content.toLowerCase().includes(q)) {
        results.push({
          id: n.id,
          title: n.title,
          category: 'note',
          subtitle: `Note • Updated ${n.updatedAt}`,
          link: `/app/notes`
        });
      }
    });

    flashcardDecks.forEach(f => {
      if (f.title.toLowerCase().includes(q)) {
        results.push({
          id: f.id,
          title: f.title,
          category: 'flashcard',
          subtitle: `Flashcards • ${f.totalCards} cards`,
          link: `/app/flashcards`
        });
      }
    });

    quizzes.forEach(qz => {
      if (qz.title.toLowerCase().includes(q)) {
        results.push({
          id: qz.id,
          title: qz.title,
          category: 'quiz',
          subtitle: `Quiz • ${qz.numQuestions} questions`,
          link: `/app/quizzes`
        });
      }
    });

    return results;
  };

  return (
    <WorkspaceContext.Provider
      value={{
        documents,
        folders,
        notes,
        quizzes,
        quizAttempts,
        flashcardDecks,
        conversations,
        studyPlan,
        studySessions,
        activeDocument,
        isSearchOpen,
        isFloatingAIOpen,
        setActiveDocument,
        setIsSearchOpen,
        setIsFloatingAIOpen,
        addDocument,
        updateDocument,
        deleteDocument,
        toggleFavoriteDoc,
        addFolder,
        addNote,
        updateNote,
        deleteNote,
        addQuiz,
        addQuizAttempt,
        addFlashcardDeck,
        updateCardStatus,
        createConversation,
        addConversationMessage,
        searchAll
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
};

export const useWorkspace = () => {
  const context = useContext(WorkspaceContext);
  if (!context) throw new Error('useWorkspace must be used within a WorkspaceProvider');
  return context;
};
