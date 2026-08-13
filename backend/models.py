from sqlalchemy import Column, Integer, String, Text, Boolean, Float, ForeignKey, Table, DateTime
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

# Association table for Document Tags
document_tag_association = Table(
    'document_tag_association',
    Base.metadata,
    Column('document_id', String(36), ForeignKey('documents.id'), primary_key=True),
    Column('tag_id', String(36), ForeignKey('document_tags.id'), primary_key=True)
)

class User(Base):
    __tablename__ = 'users'

    id = Column(String(36), primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=False)
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    profile = relationship("UserProfile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    documents = relationship("Document", back_populates="user", cascade="all, delete-orphan")
    folders = relationship("DocumentFolder", back_populates="user", cascade="all, delete-orphan")
    conversations = relationship("Conversation", back_populates="user", cascade="all, delete-orphan")
    notes = relationship("Note", back_populates="user", cascade="all, delete-orphan")
    quizzes = relationship("Quiz", back_populates="user", cascade="all, delete-orphan")
    quiz_attempts = relationship("QuizAttempt", back_populates="user", cascade="all, delete-orphan")
    flashcard_decks = relationship("FlashcardDeck", back_populates="user", cascade="all, delete-orphan")
    study_plans = relationship("StudyPlan", back_populates="user", cascade="all, delete-orphan")
    subjects = relationship("Subject", back_populates="user", cascade="all, delete-orphan")
    exams = relationship("Exam", back_populates="user", cascade="all, delete-orphan")
    assignments = relationship("Assignment", back_populates="user", cascade="all, delete-orphan")
    study_sessions = relationship("StudySession", back_populates="user", cascade="all, delete-orphan")

class UserProfile(Base):
    __tablename__ = 'user_profiles'

    id = Column(String(36), primary_key=True, index=True)
    user_id = Column(String(36), ForeignKey('users.id'), unique=True, nullable=False)
    education_level = Column(String(100), default='Undergraduate')
    major = Column(String(255), default='Computer Science')
    study_goals_json = Column(Text, default='["Ace Midterms", "Master RAG Architecture"]')
    learning_style = Column(String(100), default='Visual')
    preferred_study_time = Column(String(100), default='Evening')
    daily_study_target = Column(Float, default=2.5)

    user = relationship("User", back_populates="profile")

class DocumentFolder(Base):
    __tablename__ = 'document_folders'

    id = Column(String(36), primary_key=True, index=True)
    user_id = Column(String(36), ForeignKey('users.id'), nullable=False)
    name = Column(String(255), nullable=False)
    color = Column(String(50), default='#6366F1')
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="folders")
    documents = relationship("Document", back_populates="folder")

class DocumentTag(Base):
    __tablename__ = 'document_tags'

    id = Column(String(36), primary_key=True, index=True)
    user_id = Column(String(36), ForeignKey('users.id'), nullable=False)
    name = Column(String(100), nullable=False)

class Document(Base):
    __tablename__ = 'documents'

    id = Column(String(36), primary_key=True, index=True)
    user_id = Column(String(36), ForeignKey('users.id'), nullable=False)
    folder_id = Column(String(36), ForeignKey('document_folders.id'), nullable=True)
    filename = Column(String(255), nullable=False, index=True)
    file_type = Column(String(50), default='pdf')
    file_size = Column(String(50), default='2.5 MB')
    upload_date = Column(DateTime, default=datetime.utcnow)
    favorite = Column(Boolean, default=False)
    processing_status = Column(String(50), default='ready') # uploaded, processing, ready, failed
    num_pages = Column(Integer, default=10)
    raw_content = Column(Text, nullable=True)

    user = relationship("User", back_populates="documents")
    folder = relationship("DocumentFolder", back_populates="documents")
    chunks = relationship("DocumentChunk", back_populates="document", cascade="all, delete-orphan")
    summaries = relationship("Summary", back_populates="document", cascade="all, delete-orphan")
    tags = relationship("DocumentTag", secondary=document_tag_association)

class DocumentChunk(Base):
    __tablename__ = 'document_chunks'

    id = Column(String(36), primary_key=True, index=True)
    document_id = Column(String(36), ForeignKey('documents.id'), nullable=False)
    chunk_text = Column(Text, nullable=False)
    page_number = Column(Integer, nullable=False)
    chunk_index = Column(Integer, nullable=False)
    vector_json = Column(Text, nullable=True) # Serialized embedding vector
    chunk_metadata = Column(Text, nullable=True)

    document = relationship("Document", back_populates="chunks")

class Conversation(Base):
    __tablename__ = 'conversations'

    id = Column(String(36), primary_key=True, index=True)
    user_id = Column(String(36), ForeignKey('users.id'), nullable=False)
    document_id = Column(String(36), ForeignKey('documents.id'), nullable=True)
    title = Column(String(255), nullable=False)
    context_type = Column(String(100), default='general')
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    user = relationship("User", back_populates="conversations")
    messages = relationship("Message", back_populates="conversation", cascade="all, delete-orphan")

class Message(Base):
    __tablename__ = 'messages'

    id = Column(String(36), primary_key=True, index=True)
    conversation_id = Column(String(36), ForeignKey('conversations.id'), nullable=False)
    role = Column(String(50), nullable=False) # 'user' or 'assistant'
    content = Column(Text, nullable=False)
    citations_json = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    conversation = relationship("Conversation", back_populates="messages")

class Summary(Base):
    __tablename__ = 'summaries'

    id = Column(String(36), primary_key=True, index=True)
    user_id = Column(String(36), ForeignKey('users.id'), nullable=False)
    document_id = Column(String(36), ForeignKey('documents.id'), nullable=False)
    summary_type = Column(String(50), default='Detailed')
    content = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    document = relationship("Document", back_populates="summaries")

class Quiz(Base):
    __tablename__ = 'quizzes'

    id = Column(String(36), primary_key=True, index=True)
    user_id = Column(String(36), ForeignKey('users.id'), nullable=False)
    document_id = Column(String(36), ForeignKey('documents.id'), nullable=True)
    title = Column(String(255), nullable=False)
    configuration_json = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="quizzes")
    questions = relationship("QuizQuestion", back_populates="quiz", cascade="all, delete-orphan")
    attempts = relationship("QuizAttempt", back_populates="quiz", cascade="all, delete-orphan")

class QuizQuestion(Base):
    __tablename__ = 'quiz_questions'

    id = Column(String(36), primary_key=True, index=True)
    quiz_id = Column(String(36), ForeignKey('quizzes.id'), nullable=False)
    question_text = Column(Text, nullable=False)
    question_type = Column(String(50), default='mcq')
    options_json = Column(Text, nullable=True)
    correct_answer = Column(Text, nullable=False)
    explanation = Column(Text, nullable=False)
    topic = Column(String(100), default='General')

    quiz = relationship("Quiz", back_populates="questions")

class QuizAttempt(Base):
    __tablename__ = 'quiz_attempts'

    id = Column(String(36), primary_key=True, index=True)
    quiz_id = Column(String(36), ForeignKey('quizzes.id'), nullable=False)
    user_id = Column(String(36), ForeignKey('users.id'), nullable=False)
    score = Column(Integer, nullable=False)
    percentage = Column(Float, nullable=False)
    time_taken_seconds = Column(Integer, default=180)
    weak_topics_json = Column(Text, nullable=True)
    completed_at = Column(DateTime, default=datetime.utcnow)

    quiz = relationship("Quiz", back_populates="attempts")
    user = relationship("User", back_populates="quiz_attempts")

class FlashcardDeck(Base):
    __tablename__ = 'flashcard_decks'

    id = Column(String(36), primary_key=True, index=True)
    user_id = Column(String(36), ForeignKey('users.id'), nullable=False)
    document_id = Column(String(36), ForeignKey('documents.id'), nullable=True)
    title = Column(String(255), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="flashcard_decks")
    cards = relationship("Flashcard", back_populates="deck", cascade="all, delete-orphan")

class Flashcard(Base):
    __tablename__ = 'flashcards'

    id = Column(String(36), primary_key=True, index=True)
    deck_id = Column(String(36), ForeignKey('flashcard_decks.id'), nullable=False)
    front_text = Column(Text, nullable=False)
    back_text = Column(Text, nullable=False)
    topic = Column(String(100), default='General')

    deck = relationship("FlashcardDeck", back_populates="cards")
    reviews = relationship("FlashcardReview", back_populates="card", cascade="all, delete-orphan")

class FlashcardReview(Base):
    __tablename__ = 'flashcard_reviews'

    id = Column(String(36), primary_key=True, index=True)
    card_id = Column(String(36), ForeignKey('flashcards.id'), nullable=False)
    user_id = Column(String(36), ForeignKey('users.id'), nullable=False)
    status = Column(String(50), nullable=False) # 'know' or 'practice'
    reviewed_at = Column(DateTime, default=datetime.utcnow)

    card = relationship("Flashcard", back_populates="reviews")

class Note(Base):
    __tablename__ = 'notes'

    id = Column(String(36), primary_key=True, index=True)
    user_id = Column(String(36), ForeignKey('users.id'), nullable=False)
    folder_id = Column(String(36), ForeignKey('document_folders.id'), nullable=True)
    title = Column(String(255), nullable=False)
    content = Column(Text, nullable=False)
    favorite = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    user = relationship("User", back_populates="notes")

class StudyPlan(Base):
    __tablename__ = 'study_plans'

    id = Column(String(36), primary_key=True, index=True)
    user_id = Column(String(36), ForeignKey('users.id'), nullable=False)
    exam_title = Column(String(255), nullable=False)
    exam_date = Column(String(50), nullable=False)
    target_subject = Column(String(100), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="study_plans")
    tasks = relationship("StudyTask", back_populates="study_plan", cascade="all, delete-orphan")

class StudyTask(Base):
    __tablename__ = 'study_tasks'

    id = Column(String(36), primary_key=True, index=True)
    study_plan_id = Column(String(36), ForeignKey('study_plans.id'), nullable=False)
    week_number = Column(Integer, nullable=False)
    title = Column(String(255), nullable=False)
    topics_json = Column(Text, nullable=True)
    status = Column(String(50), default='pending') # done, current, pending

    study_plan = relationship("StudyPlan", back_populates="tasks")

class Subject(Base):
    __tablename__ = 'subjects'

    id = Column(String(36), primary_key=True, index=True)
    user_id = Column(String(36), ForeignKey('users.id'), nullable=False)
    name = Column(String(100), nullable=False)
    color = Column(String(50), default='#6366F1')

    user = relationship("User", back_populates="subjects")

class Exam(Base):
    __tablename__ = 'exams'

    id = Column(String(36), primary_key=True, index=True)
    user_id = Column(String(36), ForeignKey('users.id'), nullable=False)
    subject = Column(String(100), nullable=False)
    title = Column(String(255), nullable=False)
    exam_date = Column(DateTime, nullable=False)

    user = relationship("User", back_populates="exams")

class Assignment(Base):
    __tablename__ = 'assignments'

    id = Column(String(36), primary_key=True, index=True)
    user_id = Column(String(36), ForeignKey('users.id'), nullable=False)
    subject = Column(String(100), nullable=False)
    title = Column(String(255), nullable=False)
    due_date = Column(DateTime, nullable=False)
    completed = Column(Boolean, default=False)

    user = relationship("User", back_populates="assignments")

class StudySession(Base):
    __tablename__ = 'study_sessions'

    id = Column(String(36), primary_key=True, index=True)
    user_id = Column(String(36), ForeignKey('users.id'), nullable=False)
    subject = Column(String(100), nullable=False)
    activity_type = Column(String(100), default='session')
    start_time = Column(DateTime, default=datetime.utcnow)
    end_time = Column(DateTime, nullable=True)
    duration_minutes = Column(Integer, default=45)

    user = relationship("User", back_populates="study_sessions")
