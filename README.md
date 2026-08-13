# StudyFlow AI - Intelligent Study Workspace 🎓

**StudyFlow AI** is a production-quality, premium AI-powered study workspace designed for higher education students. Students upload PDFs, lecture slides, assignments, and notes to understand, organize, revise, generate quizzes, flip 3D flashcards, track study velocity, and interact with a grounded AI study assistant.

---

## 🌟 Key Features

1. **Split Document Reader & Grounded RAG Assistant**:
   - Split-screen workspace with document reader on left and AI assistant on right.
   - Grounded citations referencing exact page numbers (e.g. `Source: Page 12`).

2. **Personalized AI Tutor (6 Modes)**:
   - *Explain*: Straightforward conceptual breakdowns.
   - *Deep Dive*: Math derivations and granular technical details.
   - *Beginner Mode*: Simple analogies.
   - *Exam Mode*: High-yield exam traps & key definitions.
   - *Socratic Mode*: Guiding questions that build reasoning.
   - *Example Mode*: Real-world code & system examples.

3. **Smart Quiz Generator & Interactive Runner**:
   - Custom quizzes (5 to 30 questions) with difficulty selection and question types (MCQ, True/False, Short Answer).
   - Interactive runner with countdown timer, immediate answer explanations, weak topic identification, and revision recommendations.

4. **3D Interactive Flashcards**:
   - Concept decks extracted from documents with 3D flip card animations.
   - Performance tracking with *Know It* vs *Need Practice* buckets.

5. **AI Smart Notes & Transformations**:
   - Rich note editor with instant AI transformations (*Improve Writing*, *Summarize*, *Expand*, *Convert to Flashcards*, *Convert to Quiz*).

6. **Automated Study Planner**:
   - Weekly milestone roadmap generator based on target exam dates.

7. **Analytics Dashboard**:
   - Recharts graphs tracking study hours velocity, subject proficiency matrix, flashcard accuracy, and AI study insights.

8. **Portfolio Showcase Route (`/showcase`)**:
   - Public presentation page showcasing tech stack, database schemas, and architectural highlights.

---

## 🛠️ Technology Stack

- **Frontend**: React, Vite, TypeScript, Tailwind CSS, Recharts, Lucide Icons, React Router.
- **Backend**: FastAPI, Python 3.11, SQLAlchemy ORM, Pydantic V2, PostgreSQL / SQLite.
- **AI Architecture**: OpenAI API RAG embeddings architecture with intelligent zero-config **Demo AI Engine** fallback.

---

## 🚀 Running Locally

### 1. Frontend
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Backend (Optional for live API endpoints)
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
Open [http://localhost:8000/docs](http://localhost:8000/docs) for OpenAPI Swagger documentation.

---

## 🌐 Netlify Deployment

This repository is pre-configured for instant Netlify deployment using `netlify.toml` and SPA `_redirects`.
