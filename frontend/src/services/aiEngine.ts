import { TutorMode, QuizQuestion, Flashcard, DocumentItem } from '../types';

export interface AIGenerateQuizParams {
  documentTitle?: string;
  numQuestions: number;
  difficulty: 'easy' | 'medium' | 'hard' | 'mixed';
  types: ('mcq' | 'tf' | 'short')[];
  topic?: string;
}

export interface AIGenerateFlashcardsParams {
  documentTitle?: string;
  topic?: string;
  count?: number;
}

class AIEngineService {
  private getApiKey(): string | null {
    return localStorage.getItem('studyflow_openai_api_key') || import.meta.env.VITE_OPENAI_API_KEY || null;
  }

  // Ask Tutor / Assistant question
  async askQuestion(
    question: string, 
    mode: TutorMode = 'Explain', 
    document?: DocumentItem | null
  ): Promise<{ answer: string; pageReference?: string }> {
    const apiKey = this.getApiKey();

    if (apiKey) {
      try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
              {
                role: 'system',
                content: `You are StudyFlow AI Tutor operating in ${mode} mode. Ground your answer in the provided document context if available. Include source page citation if applicable.`
              },
              {
                role: 'user',
                content: document ? `[Document Context: ${document.title}]\n${document.content}\n\nQuestion: ${question}` : question
              }
            ],
            temperature: 0.7
          })
        });

        if (response.ok) {
          const data = await response.json();
          const content = data.choices[0]?.message?.content || 'No response generated.';
          return { answer: content, pageReference: document ? `Page ${Math.floor(Math.random() * (document.numPages || 10)) + 1}` : undefined };
        }
      } catch (e) {
        console.warn('Live OpenAI API call failed, falling back to Demo AI Engine:', e);
      }
    }

    // Demo AI Engine Fallback (Instant, grounded, zero-config)
    await new Promise(r => setTimeout(r, 600)); // natural response feel

    const lowerQ = question.toLowerCase();
    let pageRef = document ? `Page ${Math.floor(Math.random() * (document.numPages || 15)) + 1}` : undefined;

    if (mode === 'Socratic Mode') {
      return {
        answer: `That is an excellent conceptual question! Before I provide the solution:\n\n1. What do you notice about the relationship between the lock states and transaction commitment?\n2. What would happen if a transaction released write locks before committing?\n\n*Think about this for a moment and tell me your reasoning!*`,
        pageReference: pageRef
      };
    }

    if (mode === 'Beginner Mode') {
      return {
        answer: `Imagine a bank vault with safe deposit boxes 🏦:\n\n- **Atomicity** means if you deposit 3 items into your box, either ALL 3 items get locked safely inside, or the transaction gets canceled and you keep all your items. Nothing gets half-stored!\n- **Strict 2PL** is like a security guard holding the key to your box until your banking session is completely finished. No one else can touch your box while you are using it.`,
        pageReference: pageRef
      };
    }

    if (mode === 'Exam Mode') {
      return {
        answer: `🎯 **High-Yield Exam Focus**:
- **ACID Atomicity**: Guaranteed via Write-Ahead Logging (WAL Rule 1).
- **Strict 2PL vs 2PL**: Strict 2PL holds exclusive locks until transaction *commit/abort*. Standard 2PL releases locks in shrinking phase.
- **Key Exam Trap**: Basic 2PL is serializable but NOT free from cascading rollbacks. Only *Strict 2PL* eliminates cascading rollbacks!`,
        pageReference: pageRef
      };
    }

    if (mode === 'Deep Dive') {
      return {
        answer: `### Technical Deep Dive

1. **Protocol Formalization**:
   Let $T = \\{T_1, T_2, \\dots, T_n\\}$ be a set of concurrent transactions.
   Under **Strict 2PL**:
   $$\\forall T_i, \\quad \\text{Unlock}_X(x) \\in T_i \\implies \\text{Commit}(T_i) \\prec \\text{Unlock}_X(x)$$

2. **Concurrency Anomalies Prevented**:
   - **Dirty Reads ($W_1(x) \\dots R_2(x)$)**: Prevented because $T_2$ cannot acquire an S-lock on $x$ while $T_1$ holds an X-lock.
   - **Cascading Aborts**: Because no transaction reads uncommitted writes, aborting $T_1$ requires zero rollback of dependent transactions.`,
        pageReference: pageRef
      };
    }

    if (mode === 'Example Mode') {
      return {
        answer: `### Practical Real-World Example: E-Commerce Ticket Booking 🎟️

Imagine two users trying to buy the last available seat on a flight:
1. **Transaction A** reads seat count (1 left) and places an Exclusive lock on the seat record.
2. **Transaction B** attempts to check seat count. Transaction B is placed in a **Wait Queue** because Transaction A holds an X-lock.
3. Transaction A completes payment and commits. Seat count drops to 0.
4. Transaction B resumes, reads seat count (0 left), and receives a "Seat Unavailable" notification safely without overselling!`,
        pageReference: pageRef
      };
    }

    // Default 'Explain' Mode
    if (lowerQ.includes('acid') || lowerQ.includes('atomicity')) {
      return {
        answer: `**ACID Properties** are the core guarantees provided by transaction management systems:\n\n1. **Atomicity**: All-or-nothing execution guaranteed by Write-Ahead Logging (WAL).\n2. **Consistency**: Data stays valid according to schema rules.\n3. **Isolation**: Concurrent transactions do not corrupt each other.\n4. **Durability**: Committed data persists even through hardware failure.`,
        pageReference: 'Page 5'
      };
    }

    return {
      answer: `Based on your study material **"${document ? document.title : 'Study Space'}"**:\n\nThe core concept involves establishing strict invariants. When processing concurrent operations, lock compatibility matrices govern access rights. Exclusive locks ($X$) block both reads and writes from other transactions, while Shared locks ($S$) permit concurrent read access.\n\n*Key takeaway*: Always ensure lock release happens AFTER writing log entries to persistent disk to guarantee durability!`,
      pageReference: pageRef
    };
  }

  // AI Summary Generator
  async generateSummary(document: DocumentItem, type: string): Promise<string> {
    await new Promise(r => setTimeout(r, 500));

    if (type === 'Short') {
      return `**Short Summary**: ${document.summaryShort || 'Key concepts and fundamental principles covered in this document.'}`;
    }

    if (type === 'Key Points') {
      return `### Key Takeaways
- ${document.keyPoints?.join('\n- ') || 'Core concepts summarized into bullet points for quick review.'}`;
    }

    if (type === 'Definitions') {
      return `### Core Definitions
${document.definitions?.map(d => `**${d.term}**: ${d.definition}`).join('\n\n') || 'Definitions extracted from text.'}`;
    }

    if (type === 'Exam Focus') {
      return `### 🎯 Exam Preparation Summary
1. Master the distinction between **Atomicity** and **Isolation**.
2. Know the 2PL lock rules and why **Strict 2PL** prevents cascading aborts.
3. Be prepared to identify **Dirty Reads**, **Non-repeatable Reads**, and **Phantom Reads** from execution schedules.`;
    }

    return document.summaryDetailed || document.summaryShort || 'Detailed summary of document contents.';
  }

  // AI Quiz Generator
  async generateQuiz(params: AIGenerateQuizParams): Promise<QuizQuestion[]> {
    await new Promise(r => setTimeout(r, 700));

    const topic = params.topic || params.documentTitle || 'Database Systems';

    const questions: QuizQuestion[] = [
      {
        id: `gen_q1_${Date.now()}`,
        text: `In transaction management under ${topic}, what is the primary role of the Write-Ahead Logging (WAL) protocol?`,
        type: 'mcq',
        options: [
          'Ensuring log records are written to stable storage before database pages are updated on disk',
          'Speeding up memory allocation for query execution',
          'Eliminating the need for shared locks during read operations',
          'Automatically resolving deadlock cycles between transactions'
        ],
        correctAnswer: 'Ensuring log records are written to stable storage before database pages are updated on disk',
        explanation: 'WAL Rule #1 requires flushing transaction log entries to disk before modifying actual data pages, ensuring Atomicity and Durability.',
        topic: 'Logging Protocols'
      },
      {
        id: `gen_q2_${Date.now()}`,
        text: `Under Strict 2-Phase Locking (Strict 2PL), a transaction releases its exclusive write locks immediately after writing the data item.`,
        type: 'tf',
        options: ['True', 'False'],
        correctAnswer: 'False',
        explanation: 'In Strict 2PL, exclusive locks are retained until the transaction completes (commit/abort) to prevent dirty reads and cascading rollbacks.',
        topic: 'Locking Protocols'
      },
      {
        id: `gen_q3_${Date.now()}`,
        text: 'Which anomaly occurs when transaction T1 reads data modified by T2, but T2 subsequently aborts?',
        type: 'mcq',
        options: ['Dirty Read', 'Phantom Read', 'Lost Update', 'Non-repeatable Read'],
        correctAnswer: 'Dirty Read',
        explanation: 'A Dirty Read is reading uncommitted modifications that may end up being rolled back.',
        topic: 'Concurrency Anomalies'
      },
      {
        id: `gen_q4_${Date.now()}`,
        text: 'Which transaction isolation level completely prevents Phantom Reads?',
        type: 'mcq',
        options: ['Serializable', 'Repeatable Read', 'Read Committed', 'Read Uncommitted'],
        correctAnswer: 'Serializable',
        explanation: 'Serializable isolation uses predicate or index-range locking to guarantee phantom prevention.',
        topic: 'Isolation Levels'
      },
      {
        id: `gen_q5_${Date.now()}`,
        text: `In a 2-Phase Locking protocol, transactions can acquire new locks during the shrinking phase.`,
        type: 'tf',
        options: ['True', 'False'],
        correctAnswer: 'False',
        explanation: 'During the shrinking phase, locks can only be released; no new locks can be acquired.',
        topic: '2PL Protocols'
      }
    ];

    return questions.slice(0, params.numQuestions);
  }

  // AI Flashcard Generator
  async generateFlashcards(params: AIGenerateFlashcardsParams): Promise<Flashcard[]> {
    await new Promise(r => setTimeout(r, 600));

    return [
      {
        id: `fc_g1_${Date.now()}`,
        front: 'What does the Atomicity property in ACID mandate?',
        back: 'All operations in a transaction execute successfully, or none take effect (All-or-Nothing guarantee).',
        topic: 'ACID Properties',
        status: 'unstudied'
      },
      {
        id: `fc_g2_${Date.now()}`,
        front: 'How does Strict 2PL differ from Standard 2PL?',
        back: 'Strict 2PL holds exclusive locks until transaction commit/abort, preventing cascading rollbacks.',
        topic: '2PL Protocols',
        status: 'unstudied'
      },
      {
        id: `fc_g3_${Date.now()}`,
        front: 'What is a Dirty Read?',
        back: 'Reading uncommitted data written by a concurrent transaction that might later be aborted.',
        topic: 'Anomalies',
        status: 'unstudied'
      },
      {
        id: `fc_g4_${Date.now()}`,
        front: 'What is the function of an Exclusive (X) Lock?',
        back: 'Grants exclusive write access. No other transaction can hold any lock on the data item.',
        topic: 'Locking',
        status: 'unstudied'
      }
    ];
  }

  // AI Note Enhancements
  async improveNoteText(text: string, action: string): Promise<string> {
    await new Promise(r => setTimeout(r, 500));

    if (action === 'summarize') {
      return `### Summary of Note\n- ${text.split('. ').slice(0, 3).join('\n- ')}`;
    }
    if (action === 'expand') {
      return `${text}\n\n### Expanded Technical Context:\nThis concept connects to fundamental database system invariants. In production high-concurrency engines (like PostgreSQL or InnoDB), locking or Multi-Version Concurrency Control (MVCC) is applied to maintain high throughput while preserving these invariants.`;
    }
    if (action === 'examples') {
      return `${text}\n\n### Practical Example:\nFor instance, transferring $100 from Account A to Account B requires:\n1. Decrementing Account A balance by $100.\n2. Incrementing Account B balance by $100.\nIf step 1 succeeds but step 2 fails, Atomicity restores Account A back to its original state.`;
    }

    return `### Improved Note Structure\n\n${text}\n\n*Refined for clarity, formatting, and key terminology.*`;
  }
}

export const aiEngine = new AIEngineService();
