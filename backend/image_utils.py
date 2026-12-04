import uuid
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageOps, UnidentifiedImageError

PROFILE_PICS_DIR = Path("media/profile_pics")
PROFILE_PICS_DIR.mkdir(parents=True, exist_ok=True)

MAX_UPLOAD_BYTES = 5 * 1024 * 1024  # 5 MB
AVATAR_SIZE = (300, 300)


def process_profile_image(content: bytes) -> str:
    """Resize/crop an uploaded image to a 300x300 JPEG and return its filename.

    Raises ValueError if the upload is too large or isn't a valid image.
    """
    if len(content) > MAX_UPLOAD_BYTES:
        raise ValueError("Image is too large (max 5 MB)")

    try:
        with Image.open(BytesIO(content)) as original:
            img = ImageOps.exif_transpose(original)
            img = ImageOps.fit(img, AVATAR_SIZE, method=Image.Resampling.LANCZOS)

            # Flatten transparency onto white instead of letting it turn black
            if img.mode in ("RGBA", "LA", "P"):
                img = img.convert("RGBA")
                background = Image.new("RGB", img.size, (255, 255, 255))
                background.paste(img, mask=img.getchannel("A"))
                img = background
            elif img.mode != "RGB":
                img = img.convert("RGB")

            filename = f"{uuid.uuid4().hex}.jpg"
            filepath = PROFILE_PICS_DIR / filename
            img.save(filepath, "JPEG", quality=85, optimize=True)
            return filename
    except (UnidentifiedImageError, Image.DecompressionBombError, OSError) as e:
        raise ValueError("Invalid image file") from e


def delete_profile_image(filename: str | None) -> None:
    if filename is None:
        return

    base_dir = PROFILE_PICS_DIR.resolve()
    filepath = (PROFILE_PICS_DIR / filename).resolve()

    # Refuse anything that resolves outside the profile pics directory
    if filepath.parent != base_dir:
        return

    filepath.unlink(missing_ok=True)