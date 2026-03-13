from typing import Any, List

from pydantic import BaseModel


class TemplateSchema(BaseModel):
    id: str
    name: str
    description: str


class GenerateResumeResponse(BaseModel):
    status: str
    message: str
    data: Any


class TemplatesResponse(BaseModel):
    templates: List[TemplateSchema]
