import { 
  User, DocumentItem, Folder, Conversation, Note, Quiz, QuizAttempt, 
  FlashcardDeck, StudyPlan, StudySessionItem, AIRecommendation 
} from '../types';

export const initialUser: User = {
  id: 'usr_alex_01',
  name: 'Alex Vance',
  email: 'alex.vance@stanford.edu',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
  educationLevel: 'Undergraduate',
  major: 'Computer Science & AI',
  studyGoals: ['Master Database Transactions & ACID', 'Ace Midterm Exams', 'Build RAG Architecture Project'],
  learningStyle: 'Visual',
  streak: 12,
  totalHours: 42.5,
  docsCount: 6,
  quizzesCompleted: 14,
  avgQuizScore: 88,
  isOnboarded: true,
};

export const initialFolders: Folder[] = [
  { id: 'fld_db', name: 'Database Systems (CS145)', color: '#6366F1' },
  { id: 'fld_ml', name: 'Machine Learning (CS229)', color: '#8B5CF6' },
  { id: 'fld_bio', name: 'Cellular Biochemistry', color: '#10B981' },
];

export const initialDocuments: DocumentItem[] = [
  {
    id: 'doc_db_tx',
    title: 'Database Systems: Concurrency & Transaction Management',
    type: 'pdf',
    uploadDate: '2026-08-01',
    numPages: 28,
    fileSize: '4.2 MB',
    processingStatus: 'ready',
    lastOpened: '10 minutes ago',
    tags: ['Databases', 'ACID', 'SQL', 'Transactions'],
    isFavorite: true,
    folderId: 'fld_db',
    summaryShort: 'Comprehensive analysis of database transactions, focusing on ACID guarantees, strict 2-Phase Locking (2PL), deadlock resolution strategies, and isolation levels (Read Committed, Repeatable Read, Serializable).',
    summaryDetailed: `### Transaction Processing Overview
A database transaction is a sequence of read and write operations executed as a single logical unit of work.

#### Core ACID Properties
1. **Atomicity**: All operations succeed or none are committed (All-or-Nothing). Guaranteed via Write-Ahead Logging (WAL).
2. **Consistency**: Data moves from one valid state to another, maintaining all schema constraints and invariants.
3. **Isolation**: Concurrent transactions execute without mutual interference. Achieved via locking or Multi-Version Concurrency Control (MVCC).
4. **Durability**: Once committed, transaction results survive system failures. Guaranteed by flushing logs to persistent disk before acknowledge.

#### Lock-Based Protocols
- **Shared (S) Lock**: Acquired for read operations. Multiple S locks can coexist.
- **Exclusive (X) Lock**: Acquired for write operations. No other transaction can hold any lock on the item.
- **Two-Phase Locking (2PL)**:
  - *Growing Phase*: Locks are acquired; no locks released.
  - *Shrinking Phase*: Locks are released; no locks acquired.
- **Strict 2PL**: Releases all exclusive locks only at transaction commit/rollback to prevent dirty reads and cascading rollbacks.`,
    keyPoints: [
      'ACID properties guarantee reliability during concurrent execution and system crashes.',
      'Write-Ahead Logging (WAL) ensures Atomicity and Durability by logging updates before changing data pages.',
      'Strict 2-Phase Locking prevents cascading aborts by holding write locks until transaction completion.',
      'Phantom Reads occur when new rows inserted by T1 match a search predicate executed by T2.'
    ],
    definitions: [
      { term: 'ACID', definition: 'Set of properties (Atomicity, Consistency, Isolation, Durability) ensuring reliable database transactions.' },
      { term: 'Dirty Read', definition: 'Occurs when transaction T1 reads uncommitted modifications made by transaction T2.' },
      { term: 'Write-Ahead Log (WAL)', definition: 'Append-only logging mechanism where changes are logged to disk prior to modifying actual database pages.' }
    ],
    formulas: [
      { name: 'Throughput (TPS)', formula: 'TPS = Total Transactions / Elapsed Time (s)', explanation: 'Measures system processing capability under concurrent workload.' },
      { name: 'Lock Waiting Ratio', formula: 'LWR = Wait Time / Total Execution Time', explanation: 'High ratio indicates severe contention requiring index optimization or finer lock granularity.' }
    ],
    content: `Chapter 14: Transaction Processing Systems

14.1 Introduction to Transactions
A transaction is a unit of program execution that accesses and possibly updates various data items. The transaction is the unit of concurrency control and recovery in a database management system (DBMS).

14.2 ACID Properties
To preserve integrity, the DBMS must ensure four key properties:
- Atomicity: Either all operations of the transaction are reflected in the database, or none are.
- Consistency: Execution of a transaction in isolation preserves the consistency of the database.
- Isolation: Even though multiple transactions may execute concurrently, each transaction must be unaware of other concurrently executing transactions.
- Durability: After a transaction completes successfully, the changes it has made to the database persist, even if there are system failures.

14.3 Concurrency Control Protocols
Concurrently executing transactions can introduce anomalies such as Dirty Reads, Non-repeatable Reads, and Phantom Reads.
To prevent these anomalies, systems implement locking protocols.

Strict Two-Phase Locking (Strict 2PL) Protocol:
1. If a transaction T wants to read an object, it requests a Shared (S) lock.
2. If T wants to modify an object, it requests an Exclusive (X) lock.
3. Multiple transactions can hold S-locks concurrently.
4. If a transaction holds an X-lock, no other transaction can hold any lock on that item.
5. All locks held by a transaction are released ONLY when the transaction completes (commits or aborts).`,
    chunks: [
      { id: 'c1', pageNumber: 1, content: 'Chapter 14: Transaction Processing Systems. A transaction is a unit of program execution that accesses and possibly updates various data items.' },
      { id: 'c2', pageNumber: 5, content: '14.2 ACID Properties. Atomicity, Consistency, Isolation, Durability. Guaranteed by Write-Ahead Logging (WAL) and Concurrency Control.' },
      { id: 'c3', pageNumber: 12, content: '14.3 Concurrency Control Protocols. Strict 2PL requires holding exclusive locks until transaction commit to avoid dirty reads and cascading rollbacks.' }
    ]
  },
  {
    id: 'doc_ml_rag',
    title: 'Attention Is All You Need & RAG Architectures',
    type: 'pdf',
    uploadDate: '2026-08-03',
    numPages: 16,
    fileSize: '2.8 MB',
    processingStatus: 'ready',
    lastOpened: 'Yesterday',
    tags: ['Machine Learning', 'Transformers', 'RAG', 'LLM'],
    isFavorite: true,
    folderId: 'fld_ml',
    summaryShort: 'Explores the Transformer self-attention architecture (Query, Key, Value vectors) and Retrieval-Augmented Generation (RAG) vector embeddings for grounding LLM outputs.',
    summaryDetailed: `### Transformer & RAG Technical Summary

#### Scaled Dot-Product Attention
Attention is computed using Query (Q), Key (K), and Value (V) matrices:
$$\\text{Attention}(Q, K, V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V$$

#### Retrieval-Augmented Generation (RAG)
1. **Document Ingestion**: Parsing PDFs/TXT, chunking text into overlapping windows (e.g. 512 tokens with 50 token overlap).
2. **Embedding Generation**: Vectorizing chunks using Dense Retrieval models (e.g. text-embedding-3-small).
3. **Vector Indexing**: Storing embeddings in HNSW / FAISS indices.
4. **Prompt Grounding**: Retrieving Top-K nearest neighbor chunks and appending context into prompt payload.`,
    keyPoints: [
      'Self-attention calculates pairwise relevance scores across all sequence tokens simultaneously.',
      'Multi-Head Attention projects Q, K, V into multiple representation sub-spaces.',
      'RAG mitigates LLM hallucinations by retrieving factual chunks from domain documents.'
    ],
    definitions: [
      { term: 'Cosine Similarity', definition: 'Dot product of two normalized vectors measuring orientation similarity.' },
      { term: 'HNSW Index', definition: 'Hierarchical Navigable Small World graph algorithm for approximate nearest neighbor search.' }
    ],
    formulas: [
      { name: 'Scaled Dot-Product Attention', formula: 'Attention(Q,K,V) = softmax(Q K^T / sqrt(d_k)) V', explanation: 'Computes contextual weighting over input tokens.' }
    ],
    content: `Attention Is All You Need - Technical Notes

Section 3: Attention Mechanism
An attention function can be described as mapping a query and a set of key-value pairs to an output, where the query, keys, values, and output are all vectors. The output is computed as a weighted sum of the values, where the weight assigned to each value is computed by a compatibility function of the query with the corresponding key.

RAG Integration Architecture:
When building domain workspace apps, documents are chunked and vectorized. During generation, top k vector matches are supplied as context to the LLM system prompt.`,
    chunks: [
      { id: 'c101', pageNumber: 1, content: 'Attention Mechanism: Q, K, V matrices mapped via softmax scaling by sqrt(d_k).' },
      { id: 'c102', pageNumber: 7, content: 'RAG grounding uses vector similarity search (cosine distance) to select top factual context.' }
    ]
  },
  {
    id: 'doc_bio_dna',
    title: 'Molecular Mechanisms of DNA Replication & Repair',
    type: 'docx',
    uploadDate: '2026-07-28',
    numPages: 22,
    fileSize: '3.1 MB',
    processingStatus: 'ready',
    lastOpened: '3 days ago',
    tags: ['Biochemistry', 'Genetics', 'DNA', 'Enzymes'],
    isFavorite: false,
    folderId: 'fld_bio',
    summaryShort: 'Detailing DNA Helicase, DNA Polymerase III proofreading, Okazaki fragments on lagging strand, and mismatch repair mechanisms.',
    summaryDetailed: 'Covers semi-conservative replication, origin of replication (oriC), leading strand synthesis, and DNA Repair pathways (BER, NER).',
    keyPoints: ['DNA Polymerase III synthesizes 5 to 3.', 'Lagging strand forms Okazaki fragments connected by DNA Ligase.'],
    content: 'DNA Replication Mechanisms in Prokaryotes and Eukaryotes...',
    chunks: [
      { id: 'c201', pageNumber: 3, content: 'DNA Polymerase III requires an RNA primer generated by Primase.' }
    ]
  }
];

export const initialConversations: Conversation[] = [
  {
    id: 'conv_01',
    title: 'Strict 2PL vs MVCC Deep Dive',
    documentId: 'doc_db_tx',
    createdAt: '2026-08-07T14:30:00Z',
    updatedAt: '2026-08-08T10:15:00Z',
    messages: [
      {
        id: 'm1',
        sender: 'user',
        text: 'Can you explain why Strict 2PL prevents cascading rollbacks?',
        timestamp: '10:14 AM'
      },
      {
        id: 'm2',
        sender: 'ai',
        text: 'Great question! Under **Strict 2-Phase Locking (Strict 2PL)**, a transaction $T_1$ holds all its exclusive (write) locks until it completely finishes (either commits or aborts).\n\nBecause no other transaction $T_2$ is allowed to read $T_1$\'s uncommitted modifications (which would cause a *Dirty Read*), if $T_1$ aborts, no other active transaction has read its invalid state. Thus, no secondary transactions need to be rolled back—eliminating **cascading rollbacks** completely.\n\n*Source: Page 12, Chapter 14 Concurrency Control*',
        pageReference: 'Page 12',
        timestamp: '10:15 AM',
        mode: 'Explain'
      }
    ]
  },
  {
    id: 'conv_02',
    title: 'Transformer Attention Scaled Factor',
    documentId: 'doc_ml_rag',
    createdAt: '2026-08-06T16:00:00Z',
    updatedAt: '2026-08-06T16:20:00Z',
    messages: [
      {
        id: 'm3',
        sender: 'user',
        text: 'Why do we divide by sqrt(d_k) in dot product attention?',
        timestamp: '4:18 PM'
      },
      {
        id: 'm4',
        sender: 'ai',
        text: 'We scale by $\\sqrt{d_k}$ because for large values of vector dimension $d_k$, the dot products grow large in magnitude. This pushes the softmax function into regions that have extremely small gradients (vanishing gradient problem).\n\nDividing by $\\sqrt{d_k}$ normalizes the variance back to 1, ensuring stable backpropagation gradients.\n\n*Source: Page 4, Attention Is All You Need*',
        pageReference: 'Page 4',
        timestamp: '4:20 AM',
        mode: 'Deep Dive'
      }
    ]
  }
];

export const initialNotes: Note[] = [
  {
    id: 'note_01',
    title: 'Database Transactions & Isolation Levels Cheatsheet',
    content: `## Quick Reference: Isolation Levels

1. **Read Uncommitted**: Suffers from Dirty Reads, Non-repeatable Reads, Phantom Reads.
2. **Read Committed**: Prevents Dirty Reads using short S-locks.
3. **Repeatable Read**: Holds S-locks until commit. Prevents Dirty & Non-repeatable reads.
4. **Serializable**: Prevents Phantom Reads using predicate locking or index range locks.

### key Takeaway for Exam:
Strict 2PL guarantees serializability AND freedom from cascading aborts!`,
    folderId: 'fld_db',
    tags: ['Databases', 'Cheatsheet', 'Exam Prep'],
    createdAt: '2026-08-05',
    updatedAt: '2026-08-07',
    isFavorite: true
  },
  {
    id: 'note_02',
    title: 'RAG Pipeline Step-by-Step Architecture',
    content: `## RAG Component Pipeline

1. **Document Loader**: PyPDF2 / pdfplumber parser
2. **Recursive Text Splitter**: 512 token chunk size, 50 token overlap
3. **Vector Embeddings**: OpenAI text-embedding-3-small
4. **Vector Store**: Pinecone / FAISS / PostgreSQL pgvector
5. **Context Augmentation**: Formulate system prompt with top-k cosine matches`,
    folderId: 'fld_ml',
    tags: ['AI', 'RAG', 'Architecture'],
    createdAt: '2026-08-04',
    updatedAt: '2026-08-06',
    isFavorite: false
  }
];

export const initialQuizzes: Quiz[] = [
  {
    id: 'quiz_db_01',
    title: 'Transaction Management & ACID Mastery Quiz',
    documentId: 'doc_db_tx',
    numQuestions: 5,
    difficulty: 'medium',
    questionTypes: ['mcq', 'tf'],
    createdAt: '2026-08-06',
    questions: [
      {
        id: 'q1',
        text: 'Which property of ACID guarantees that all operations of a transaction execute successfully or none are committed?',
        type: 'mcq',
        options: ['Consistency', 'Atomicity', 'Isolation', 'Durability'],
        correctAnswer: 'Atomicity',
        explanation: 'Atomicity ensures an all-or-nothing execution unit, rollback performed via Write-Ahead Logs (WAL).',
        topic: 'ACID Properties'
      },
      {
        id: 'q2',
        text: 'Strict Two-Phase Locking (Strict 2PL) releases exclusive write locks as soon as the write operation finishes.',
        type: 'tf',
        options: ['True', 'False'],
        correctAnswer: 'False',
        explanation: 'Strict 2PL holds exclusive locks until the transaction completes (commits or rollbacks).',
        topic: '2PL Protocols'
      },
      {
        id: 'q3',
        text: 'What anomaly occurs when transaction T2 reads uncommitted modifications made by T1?',
        type: 'mcq',
        options: ['Phantom Read', 'Dirty Read', 'Non-repeatable Read', 'Lost Update'],
        correctAnswer: 'Dirty Read',
        explanation: 'A Dirty Read happens when reading uncommitted data that may later be rolled back.',
        topic: 'Concurrency Anomalies'
      },
      {
        id: 'q4',
        text: 'Write-Ahead Logging (WAL) requires flushing log records to disk AFTER modifying database memory pages.',
        type: 'tf',
        options: ['True', 'False'],
        correctAnswer: 'False',
        explanation: 'WAL requires logging to persistent storage BEFORE dirty pages are flushed to disk.',
        topic: 'Logging & Recovery'
      },
      {
        id: 'q5',
        text: 'Which isolation level completely eliminates Phantom Reads?',
        type: 'mcq',
        options: ['Read Committed', 'Repeatable Read', 'Serializable', 'Read Uncommitted'],
        correctAnswer: 'Serializable',
        explanation: 'Serializable isolation prevents phantoms using range locks or validation locks.',
        topic: 'Isolation Levels'
      }
    ]
  }
];

export const initialQuizAttempts: QuizAttempt[] = [
  {
    id: 'att_01',
    quizId: 'quiz_db_01',
    quizTitle: 'Transaction Management & ACID Mastery Quiz',
    score: 4,
    totalQuestions: 5,
    date: '2026-08-07',
    timeSpentMinutes: 3.5,
    userAnswers: {
      q1: 'Atomicity',
      q2: 'False',
      q3: 'Dirty Read',
      q4: 'True', // wrong answer demo
      q5: 'Serializable'
    },
    weakTopics: ['Logging & Recovery (WAL protocols)'],
    recommendations: [
      'Review Write-Ahead Logging sequence rules (WAL Rule #1)',
      'Practice 2PL Lock compatibility matrix exercises'
    ]
  }
];

export const initialFlashcardDecks: FlashcardDeck[] = [
  {
    id: 'deck_db_01',
    title: 'Database Transactions Key Terms',
    documentId: 'doc_db_tx',
    totalCards: 6,
    knownCards: 4,
    needPracticeCards: 2,
    cards: [
      {
        id: 'fc1',
        front: 'What is Atomicity in DBMS?',
        back: 'Guarantees that all operations inside a transaction complete successfully, or all changes are aborted (all-or-nothing).',
        topic: 'ACID',
        status: 'know'
      },
      {
        id: 'fc2',
        front: 'What is the growing phase in 2-Phase Locking (2PL)?',
        back: 'The phase where a transaction can acquire new locks but CANNOT release any locks.',
        topic: '2PL',
        status: 'know'
      },
      {
        id: 'fc3',
        front: 'Define Phantom Read anomaly.',
        back: 'Occurs when T1 reads a set of rows matching a search condition, and T2 inserts new rows matching that condition before T1 finishes.',
        topic: 'Anomalies',
        status: 'practice'
      },
      {
        id: 'fc4',
        front: 'What is Write-Ahead Logging (WAL)?',
        back: 'A protocol mandating that log records describing data changes must be written to stable storage before the data pages themselves are written to disk.',
        topic: 'Logging',
        status: 'practice'
      },
      {
        id: 'fc5',
        front: 'What is an Exclusive (X) Lock?',
        back: 'A lock required for write operations. No other transaction can hold any lock (S or X) on the locked item.',
        topic: 'Locking',
        status: 'know'
      },
      {
        id: 'fc6',
        front: 'Why does Strict 2PL prevent cascading rollbacks?',
        back: 'Because write locks are held until commit, preventing other transactions from reading uncommitted modifications.',
        topic: '2PL',
        status: 'know'
      }
    ]
  }
];

export const initialStudyPlan: StudyPlan = {
  id: 'plan_db_midterm',
  examTitle: 'CS145 Database Systems Midterm Exam',
  examDate: '2026-08-28',
  targetSubject: 'Database Systems',
  weeks: [
    {
      weekNumber: 1,
      title: 'Week 1: Transactions & ACID',
      topics: ['Transaction concepts', 'ACID guarantees', 'Write-Ahead Logging'],
      status: 'done'
    },
    {
      weekNumber: 2,
      title: 'Week 2: Concurrency & Lock Protocols',
      topics: ['2PL & Strict 2PL', 'Lock granules', 'Deadlock detection & prevention'],
      status: 'current'
    },
    {
      weekNumber: 3,
      title: 'Week 3: Indexing & Query Processing',
      topics: ['B+ Trees', 'Hash Indexing', 'Cost-based Query Optimization'],
      status: 'pending'
    },
    {
      weekNumber: 4,
      title: 'Week 4: Final Revision & Mock Exams',
      topics: ['Timed Mock Quizzes', 'Flashcard Mastery', 'Weak topic drill down'],
      status: 'pending'
    }
  ]
};

export const initialStudySessions: StudySessionItem[] = [
  {
    id: 'ses_01',
    title: 'Review Strict 2PL Lock Graphs',
    subject: 'Database Systems',
    type: 'session',
    date: 'Today, 4:00 PM',
    durationMinutes: 45,
    status: 'upcoming'
  },
  {
    id: 'ses_02',
    title: 'CS229 RAG Vector Math Assignment',
    subject: 'Machine Learning',
    type: 'assignment',
    date: 'Tomorrow, 11:59 PM',
    durationMinutes: 120,
    status: 'upcoming'
  },
  {
    id: 'ses_03',
    title: 'CS145 Database Systems Midterm',
    subject: 'Database Systems',
    type: 'exam',
    date: 'Aug 28, 2026',
    durationMinutes: 120,
    status: 'upcoming'
  }
];

export const initialRecommendations: AIRecommendation[] = [
  {
    id: 'rec_1',
    text: 'You missed 1 question on Write-Ahead Logging (WAL) in your last quiz.',
    actionText: 'Review WAL Summary',
    link: '/app/documents/doc_db_tx',
    type: 'warning'
  },
  {
    id: 'rec_2',
    text: 'Your flashcard accuracy in CS229 Machine Learning is 94%! Keep it up.',
    actionText: 'Start Quiz',
    link: '/app/quizzes',
    type: 'tip'
  },
  {
    id: 'rec_3',
    text: 'Database Systems Midterm is in 20 days. Week 2 study plan is active.',
    actionText: 'Open Study Plan',
    link: '/app/planner',
    type: 'reminder'
  }
];
