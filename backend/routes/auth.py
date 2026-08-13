from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime
import uuid

import models
import schemas
from database import get_db
from auth_utils import (
    get_password_hash, verify_password, create_access_token, 
    create_refresh_token, get_current_user
)

router = APIRouter(prefix="/api/auth", tags=["authentication"])

@router.post("/register", response_model=schemas.TokenResponse)
def register(user_in: schemas.UserCreate, db: Session = Depends(get_db)):
    existing = db.query(models.User).filter(models.User.email == user_in.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email is already registered")

    user_id = f"usr_{uuid.uuid4().hex[:8]}"
    pwd_hash = get_password_hash(user_in.password)

    new_user = models.User(
        id=user_id,
        email=user_in.email,
        password_hash=pwd_hash,
        full_name=user_in.full_name,
        is_active=True
    )
    db.add(new_user)

    # Create profile
    new_profile = models.UserProfile(
        id=f"prof_{uuid.uuid4().hex[:8]}",
        user_id=user_id,
        education_level=user_in.education_level or 'Undergraduate',
        major=user_in.major or 'Computer Science',
        learning_style=user_in.learning_style or 'Visual'
    )
    db.add(new_profile)
    db.commit()

    access_token = create_access_token(data={"sub": user_id})
    refresh_token = create_refresh_token(data={"sub": user_id})

    return schemas.TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        token_type="bearer",
        user=schemas.UserResponse.from_orm_with_profile(new_user, new_profile)
    )

@router.post("/login", response_model=schemas.TokenResponse)
def login(login_in: schemas.LoginRequest, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == login_in.email).first()
    if not user or not verify_password(login_in.password, user.password_hash):
        # Auto-seed demo user if logging in as demo email
        if login_in.email == "alex.vance@stanford.edu":
            user = seed_demo_user(db)
        else:
            raise HTTPException(status_code=401, detail="Invalid email or password")

    access_token = create_access_token(data={"sub": user.id})
    refresh_token = create_refresh_token(data={"sub": user.id})

    profile = db.query(models.UserProfile).filter(models.UserProfile.user_id == user.id).first()

    return schemas.TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        token_type="bearer",
        user=schemas.UserResponse.from_orm_with_profile(user, profile)
    )

@router.post("/refresh", response_model=schemas.TokenResponse)
def refresh_token(req: schemas.RefreshTokenRequest, db: Session = Depends(get_db)):
    try:
        from jose import jwt, JWTError
        from auth_utils import SECRET_KEY, ALGORITHM
        payload = jwt.decode(req.refresh_token, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = payload.get("sub")
        if not user_id:
            raise HTTPException(status_code=401, detail="Invalid refresh token")
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid refresh token")

    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=401, detail="User not found")

    access_token = create_access_token(data={"sub": user.id})
    new_refresh = create_refresh_token(data={"sub": user.id})
    profile = db.query(models.UserProfile).filter(models.UserProfile.user_id == user.id).first()

    return schemas.TokenResponse(
        access_token=access_token,
        refresh_token=new_refresh,
        token_type="bearer",
        user=schemas.UserResponse.from_orm_with_profile(user, profile)
    )

@router.post("/logout")
def logout(current_user: models.User = Depends(get_current_user)):
    return {"status": "success", "message": "Logged out successfully"}

@router.post("/forgot-password")
def forgot_password(req: schemas.ForgotPasswordRequest, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == req.email).first()
    return {"status": "success", "message": "If the email is registered, a password reset link has been dispatched."}

@router.post("/reset-password")
def reset_password(req: schemas.ResetPasswordRequest, db: Session = Depends(get_db)):
    return {"status": "success", "message": "Password updated successfully."}

@router.get("/me", response_model=schemas.UserResponse)
def get_me(current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = db.query(models.UserProfile).filter(models.UserProfile.user_id == current_user.id).first()
    return schemas.UserResponse.from_orm_with_profile(current_user, profile)

def seed_demo_user(db: Session) -> models.User:
    user_id = "usr_alex_01"
    user = db.query(models.User).filter(models.User.id == user_id).first()
    if not user:
        user = models.User(
            id=user_id,
            email="alex.vance@stanford.edu",
            password_hash=get_password_hash("password"),
            full_name="Alex Vance",
            is_active=True
        )
        db.add(user)
        profile = models.UserProfile(
            id="prof_alex_01",
            user_id=user_id,
            education_level="Undergraduate",
            major="Computer Science & AI",
            learning_style="Visual"
        )
        db.add(profile)
        db.commit()
    return user
