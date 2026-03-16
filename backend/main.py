from __future__ import annotations

import time
from collections import Counter
from datetime import datetime
from typing import Dict, List

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

try:
    from .icd_mock import categories_with_counts, score_note, token_count, validate_code
except ImportError:
    from icd_mock import categories_with_counts, score_note, token_count, validate_code


app = FastAPI(title="AutoKodier API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


SESSION_STATE: Dict[str, object] = {
    "coded_today": 0,
    "confidence_samples": [],
    "category_counter": Counter(),
    "time_saved_minutes": 0,
}


class CodeRequest(BaseModel):
    note: str = Field(min_length=1)
    language: str = Field(default="de")


class ValidateRequest(BaseModel):
    code: str = Field(min_length=1)


@app.get("/health")
def health() -> Dict[str, str]:
    return {"status": "ok"}


@app.post("/api/code")
def code_note(payload: CodeRequest) -> Dict[str, object]:
    started = time.perf_counter()
    suggestions = score_note(payload.note, top_k=5)
    elapsed_ms = int((time.perf_counter() - started) * 1000)

    SESSION_STATE["coded_today"] = int(SESSION_STATE["coded_today"]) + 1
    SESSION_STATE["time_saved_minutes"] = int(SESSION_STATE["time_saved_minutes"]) + 7

    confidence_samples: List[float] = SESSION_STATE["confidence_samples"]  # type: ignore[assignment]
    category_counter: Counter = SESSION_STATE["category_counter"]  # type: ignore[assignment]

    for item in suggestions:
        confidence_samples.append(float(item["confidence"]))
        category_counter.update([str(item["category"])])

    return {
        "suggestions": suggestions,
        "processing_time_ms": elapsed_ms,
        "note_language": payload.language,
        "token_count": token_count(payload.note),
    }


@app.post("/api/validate")
def validate(payload: ValidateRequest) -> Dict[str, object]:
    return validate_code(payload.code)


@app.get("/api/stats")
def stats() -> Dict[str, object]:
    confidence_samples: List[float] = SESSION_STATE["confidence_samples"]  # type: ignore[assignment]
    category_counter: Counter = SESSION_STATE["category_counter"]  # type: ignore[assignment]

    avg_confidence = round(
        (sum(confidence_samples) / len(confidence_samples)) if confidence_samples else 0.0,
        2,
    )

    top_categories = [
        {"category": name, "count": count}
        for name, count in category_counter.most_common(5)
    ]

    if not top_categories:
        top_categories = categories_with_counts()[:5]

    return {
        "coded_today": int(SESSION_STATE["coded_today"]),
        "avg_confidence": avg_confidence,
        "top_categories": top_categories,
        "time_saved_minutes": int(SESSION_STATE["time_saved_minutes"]),
        "generated_at": datetime.utcnow().isoformat() + "Z",
    }
