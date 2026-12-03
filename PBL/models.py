from typing import Optional
from pydantic import BaseModel, Field


class StudentBase(BaseModel):
    sap_id: str = Field(..., min_length=4, max_length=20, examples=["590012345"])
    roll_number: str = Field(..., min_length=3, max_length=20, examples=["R214223001"])
    full_name: str = Field(..., min_length=2, max_length=120, examples=["Aarav Sharma"])
    email: str = Field(..., pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$", examples=["aarav@stu.upes.ac.in"])
    program: str = Field(..., min_length=2, max_length=80, examples=["B.Tech Full Stack"])
    semester: int = Field(..., ge=1, le=8, examples=[5])
    cgpa: float = Field(..., ge=0.0, le=10.0, examples=[8.85])


class StudentCreate(StudentBase):
    pass


class StudentUpdate(BaseModel):
    full_name: Optional[str] = Field(default=None, min_length=2, max_length=120)
    email: Optional[str] = Field(default=None, pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
    program: Optional[str] = Field(default=None, min_length=2, max_length=80)
    semester: Optional[int] = Field(default=None, ge=1, le=8)
    cgpa: Optional[float] = Field(default=None, ge=0.0, le=10.0)


class StudentOut(StudentBase):
    id: int
    created_at: str
    updated_at: str


class HealthOut(BaseModel):
    status: str
    service: str
    database: str
    student_count: int
    timestamp: str
