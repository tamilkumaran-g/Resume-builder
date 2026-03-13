from typing import List

from pydantic import BaseModel, EmailStr, Field


class PersonalInfo(BaseModel):
    fullName: str = Field(..., min_length=1)
    email: EmailStr
    phone: str = Field(..., min_length=1)
    location: str = ''
    linkedin: str = ''
    website: str = ''


class EducationItem(BaseModel):
    id: str
    institution: str = ''
    degree: str = ''
    startYear: str = ''
    endYear: str = ''


class ExperienceItem(BaseModel):
    id: str
    company: str = ''
    position: str = ''
    duration: str = ''
    description: str = ''


class ProjectItem(BaseModel):
    id: str
    title: str = ''
    description: str = ''
    technologies: str = ''


class CertificationItem(BaseModel):
    id: str
    name: str = ''
    issuer: str = ''
    year: str = ''


class LanguageItem(BaseModel):
    id: str
    name: str = ''
    proficiency: str = ''


class ResumePayload(BaseModel):
    personal: PersonalInfo
    summary: str = ''
    education: List[EducationItem] = []
    experience: List[ExperienceItem] = []
    skills: List[str] = []
    projects: List[ProjectItem] = []
    certifications: List[CertificationItem] = []
    languages: List[LanguageItem] = []
    template: str = 'minimal'
    themeColor: str = 'slate'
