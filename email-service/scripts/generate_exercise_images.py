#!/usr/bin/env python3
"""
Generate images for exercises using Seedream 4.5 via OpenRouter,
upload to Supabase storage, and update the exercises table.
"""

import os
import csv
import requests
import base64
import time
import io
import logging
from pathlib import Path
from typing import Optional

from dotenv import load_dotenv
from supabase import create_client, Client

# Suppress verbose logging from requests/urllib3
logging.getLogger("requests").setLevel(logging.WARNING)
logging.getLogger("urllib3").setLevel(logging.WARNING)

# Load .env.local from parent directory (email-service root)
script_dir = Path(__file__).parent
env_path = script_dir.parent / ".env.local"
load_dotenv(env_path)

# ============== CONFIGURATION ==============
# Environment variables
OPENROUTER_API_KEY = os.environ.get("OPENROUTER_API_KEY")
SUPABASE_URL = os.environ.get("SUPABASE_URL")
SUPABASE_SERVICE_KEY = os.environ.get("SUPABASE_SERVICE_KEY")
SUPABASE_BUCKET = "exercises"

# OpenRouter API
OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1"
IMAGE_MODEL = "bytedance-seed/seedream-4.5"

# ============== PROMPT TEMPLATES ==============
CATEGORY_PROMPTS = {
    "morning_stretch": (
        "Professional fitness photography of a middle-aged woman demonstrating '{name}' exercise. "
        "Clean white background, bright studio lighting, fitness magazine style. "
        "Woman is performing {description}. "
        "No text, watermarks, or logos. High quality, professional pose."
    ),
    "core_strength": (
        "Professional fitness photography of a middle-aged woman demonstrating '{name}' exercise. "
        "Clean white background, bright studio lighting, fitness magazine style. "
        "Woman is performing {description}. "
        "No text, watermarks, or logos. High quality, professional pose."
    ),
    "evening_relaxation": (
        "Professional wellness photography of a middle-aged woman demonstrating '{name}' exercise. "
        "Clean white background, soft calming lighting, yoga magazine style. "
        "Woman is performing {description}. "
        "No text, watermarks, or logos. High quality, peaceful pose."
    ),
    "face_yoga": (
        "Professional beauty photography of a middle-aged woman demonstrating '{name}' facial exercise. "
        "Clean white background, soft flattering lighting, beauty magazine style. "
        "Woman is performing {description}. Close-up on face. "
        "No text, watermarks, or logos. High quality, professional portrait."
    ),
}


# ============== CLIENT SETUP ==============
def get_openrouter_client() -> Optional[str]:
    if not OPENROUTER_API_KEY:
        print("ERROR: OPENROUTER_API_KEY not set in .env.local")
        return None
    return OPENROUTER_API_KEY


def get_supabase_client() -> Optional[Client]:
    if not SUPABASE_URL or not SUPABASE_SERVICE_KEY:
        print("ERROR: SUPABASE_URL and SUPABASE_SERVICE_KEY must be set in .env.local")
        return None
    return create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)


# ============== IMAGE GENERATION ==============
def generate_exercise_image(name: str, description: str, category: str) -> Optional[str]:
    api_key = get_openrouter_client()
    if not api_key:
        return None

    prompt_template = CATEGORY_PROMPTS.get(category, CATEGORY_PROMPTS["morning_stretch"])
    prompt = prompt_template.format(name=name, description=description)

    try:
        response = requests.post(
            f"{OPENROUTER_BASE_URL}/chat/completions",
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json",
            },
            json={
                "model": IMAGE_MODEL,
                "messages": [{"role": "user", "content": prompt}],
                "modalities": ["image"],
            },
            timeout=120,
        )
        response.raise_for_status()
        data = response.json()

        images = data.get("choices", [{}])[0].get("message", {}).get("images", [])
        if images and len(images) > 0:
            image_url = images[0].get("image_url", {}).get("url")
            return image_url

        return None

    except requests.exceptions.RequestException:
        return None


# ============== SUPABASE STORAGE ==============
def get_image_data(image_url: str) -> Optional[bytes]:
    """
    Get image data from URL or base64 data URL.
    OpenRouter returns base64 data URLs like: data:image/png;base64,...
    """
    if image_url.startswith("data:"):
        # Base64 data URL - decode it directly
        try:
            # Extract the base64 part after "data:image/png;base64,"
            _, base64_data = image_url.split(",", 1)
            return base64.b64decode(base64_data)
        except (ValueError, base64.binascii.Error):
            return None
    else:
        # HTTP URL - download it
        try:
            response = requests.get(image_url, timeout=60)
            response.raise_for_status()
            return response.content
        except requests.exceptions.RequestException:
            return None


def upload_to_supabase(supabase: Client, exercise_id: str, image_data: bytes, filename: str) -> Optional[str]:
    try:
        # Try to remove existing file first (ignore if it doesn't exist)
        try:
            supabase.storage.from_(SUPABASE_BUCKET).remove(filename)
        except:
            pass

        # Upload new file
        supabase.storage.from_(SUPABASE_BUCKET).upload(
            path=filename,
            file=image_data,
            file_options={"content-type": "image/png"}
        )
        return supabase.storage.from_(SUPABASE_BUCKET).get_public_url(filename)
    except Exception as e:
        print(f"ERROR: {e}")
        return None


# ============== DATABASE UPDATE ==============
def update_exercise_image_url(supabase: Client, exercise_id: str, image_url: str) -> bool:
    try:
        supabase.table("exercises").update({"image_url": image_url}).eq("id", exercise_id).execute()
        return True
    except Exception:
        return False


# ============== MAIN SCRIPT ==============
def load_exercises_from_csv(csv_path: str) -> list[dict]:
    exercises = []
    with open(csv_path, "r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            exercises.append(row)
    return exercises


def process_exercises(csv_path: str, skip_existing: bool = True, limit: Optional[int] = None, exercise_ids: Optional[list[str]] = None) -> dict:
    supabase = get_supabase_client()
    if not supabase:
        return {"error": "Failed to initialize Supabase client"}

    exercises = load_exercises_from_csv(csv_path)

    # Filter by specific IDs if provided
    if exercise_ids:
        exercises = [e for e in exercises if e["id"] in exercise_ids]
        # Always regenerate when specific IDs are provided
        skip_existing = False

    if limit:
        exercises = exercises[:limit]

    stats = {"total": len(exercises), "skipped": 0, "success": 0, "failed": 0}

    for i, exercise in enumerate(exercises, 1):
        exercise_id = exercise["id"]
        name = exercise["name"]
        description = exercise["description"]
        category = exercise["category"]
        existing_url = exercise.get("image_url", "")

        # Progress indicator
        print(f"[{i}/{stats['total']}] {name}...", end=" ")

        if skip_existing and existing_url and existing_url.strip():
            print("SKIP (existing)")
            stats["skipped"] += 1
            continue

        image_url = generate_exercise_image(name, description, category)
        if not image_url:
            print("FAIL (generate)")
            stats["failed"] += 1
            continue

        time.sleep(1)

        image_data = get_image_data(image_url)
        if not image_data:
            print("FAIL (decode/download)")
            stats["failed"] += 1
            continue

        filename = f"{exercise_id}.png"
        public_url = upload_to_supabase(supabase, exercise_id, image_data, filename)
        if not public_url:
            print("FAIL (upload)")
            stats["failed"] += 1
            continue

        if update_exercise_image_url(supabase, exercise_id, public_url):
            print("OK")
            stats["success"] += 1
        else:
            print("FAIL (db update)")
            stats["failed"] += 1

        time.sleep(0.5)

    # Summary
    print("\n" + "=" * 40)
    print(f"Total: {stats['total']} | Success: {stats['success']} | Failed: {stats['failed']} | Skipped: {stats['skipped']}")
    print("=" * 40)

    return stats


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(
        description="Generate exercise images using Seedream 4.5 and upload to Supabase"
    )
    parser.add_argument("--csv", default="public/exercises_rows.csv", help="Path to exercises CSV")
    parser.add_argument("--force", action="store_true", help="Regenerate even if image_url exists")
    parser.add_argument("--limit", type=int, help="Limit to N exercises")
    parser.add_argument("--ids", help="Comma-separated list of exercise IDs to regenerate (e.g., uuid1,uuid2)")

    args = parser.parse_args()

    if not OPENROUTER_API_KEY:
        print("ERROR: OPENROUTER_API_KEY not set in .env.local")
        exit(1)

    if not SUPABASE_URL or not SUPABASE_SERVICE_KEY:
        print("ERROR: SUPABASE_URL and SUPABASE_SERVICE_KEY must be set in .env.local")
        exit(1)

    # Parse exercise IDs if provided
    exercise_ids = None
    if args.ids:
        exercise_ids = [id.strip() for id in args.ids.split(",")]

    process_exercises(
        csv_path=args.csv,
        skip_existing=not args.force,
        limit=args.limit,
        exercise_ids=exercise_ids
    )
