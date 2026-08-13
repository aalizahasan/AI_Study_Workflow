from pydantic import BaseModel, EmailStr
from typing import List, Optional, Any
from datetime import datetime

# AUTH SCHEMAS
class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    education_level: Optional[str] = 'Undergraduate'
    major: Optional[str] = 'Computer Science'
    learning_style: Optional[str] = 'Visual'

class UserCreate(UserBase):
    password: str

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class RefreshTokenRequest(BaseModel):
    refresh_token: str

class ForgotPasswordRequest(BaseModel):
    email: EmailStr

class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str

class UserProfileResponse(BaseModel):
    education_level: str
    major: str
    study_goals: List[str]
    learning_style: str
    preferred_study_time: str
    daily_study_target: float

class UserResponse(BaseModel):
    id: str
    email: str
    full_name: str
    is_active: bool
    education_level: str
    major: str
    learning_style: str
    created_at: str

    @classmethod
    def from_orm_with_profile(cls, user: Any, profile: Any):
        return cls(
            id=user.id,
            email=user.email,
            full_name=user.full_name,
            is_active=user.is_active,
            education_level=profile.education_level if profile else 'Undergraduate',
            major=profile.major if profile else 'Computer Science',
            learning_style=profile.learning_style if profile else 'Visual',
            created_at=user.created_at.strftime('%Y-%m-%d') if user.created_at else '2026-08-08'
        )

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: UserResponse

# DOCUMENT SCHEMAS
class DocumentCreate(BaseModel):
    filename: str
    file_type: str = 'pdf'
    folder_id: Optional[str] = None
    content: Optional[str] = None
    tags: List[str] = []

class DocumentChunkSchema(BaseModel):
    id: str
    page_number: int
    chunk_text: str

class DocumentResponse(BaseModel):
    id: str
    user_id: str
    filename: str
    file_type: str
    file_size: str
    upload_date: str
    favorite: bool
    processing_status: str
    num_pages: int
    summary_short: Optional[str] = None
    summary_detailed: Optional[str] = None
    tags: List[str] = []

    class Config:
        from_attributes = True

# TUTOR & CHAT SCHEMAS
class ChatRequest(BaseModel):
    message: str
    mode: Optional[str] = "Explain"
    document_id: Optional[str] = None
    conversation_id: Optional[str] = None

class MessageSchema(BaseModel):
    id: str
    role: str
    content: str
    citations: Optional[List[str]] = None
    created_at: str

class ConversationResponse(BaseModel):
    id: str
    title: str
    document_id: Optional[str] = None
    created_at: str
    messages: List[MessageSchema]

# SUMMARY SCHEMAS
class SummaryGenerateRequest(BaseModel):
    document_id: str
    summary_type: str = "Detailed"

class SummaryResponse(BaseModel):
    id: str
    document_id: str
    summary_type: str
    content: str

# QUIZ SCHEMAS
class QuizGenerateRequest(BaseModel):
    document_id: Optional[str] = None
    num_questions: int = 5
    difficulty: str = "medium"
    types: List[str] = ["mcq", "tf"]

class QuestionSchema(BaseModel):
    id: str
    text: str
    type: str
    options: Optional[List[str]] = None
    correct_answer: str
    explanation: str
    topic: str

class QuizResponse(BaseModel):
    id: str
    title: str
    num_questions: int
    difficulty: str
    questions: List[QuestionSchema]

class QuizAttemptRequest(BaseModel):
    score: int
    total_questions: int
    time_taken_seconds: int
    user_answers: dict

class QuizAttemptResponse(BaseModel):
    id: str
    quiz_id: str
    score: int
    percentage: float
    weak_topics: List[str]

# FLASHCARD SCHEMAS
class FlashcardGenerateRequest(BaseModel):
    document_id: Optional[str] = None

class FlashcardSchema(BaseModel):
    id: str
    front_text: str
    back_text: str
    topic: str

class FlashcardDeckResponse(BaseModel):
    id: str
    title: str
    total_cards: int
    cards: List[FlashcardSchema]

class FlashcardReviewRequest(BaseModel):
    card_id: str
    status: str # 'know' or 'practice'

# NOTE SCHEMAS
class NoteCreate(BaseModel):
    title: str
    content: str
    folder_id: Optional[str] = None

class NoteUpdate(BaseModel):
    title: Optional[str] = None
    content: Optional[str] = None
    favorite: Optional[bool] = None

class NoteResponse(BaseModel):
    id: str
    title: str
    content: str
    favorite: bool
    updated_at: str

# PLANNER SCHEMAS
class PlanGenerateRequest(BaseModel):
    exam_title: str
    exam_date: str

class StudyTaskSchema(BaseModel):
    id: str
    week_number: int
    title: str
    topics: List[str]
    status: str

class StudyPlanResponse(BaseModel):
    id: str
    exam_title: str
    exam_date: str
    target_subject: str
    tasks: List[StudyTaskSchema]
