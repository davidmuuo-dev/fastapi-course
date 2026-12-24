import uuid  # noqa: EXE002
from io import BytesIO

import boto3
from botocore.config import Config
from config import settings
from PIL import Image, ImageOps, UnidentifiedImageError
from starlette.concurrency import run_in_threadpool


def process_profile_image(content: bytes) -> tuple[bytes, str]:
    """Resize/crop an uploaded image to a 300x300 JPEG and return its filename.

    Raises ValueError if the upload is too large or isn't a valid image.
    """
    if len(content) > settings.max_upload_size_bytes:
        raise ValueError("Image is too large (max 5 MB)")

    try:
        with Image.open(BytesIO(content)) as original:
            img = ImageOps.exif_transpose(original)
            img = ImageOps.fit(img, (300, 300), method=Image.Resampling.LANCZOS)

            # Flatten transparency onto white instead of letting it turn black
            if img.mode in ("RGBA", "LA", "P"):
                img = img.convert("RGBA")
                background = Image.new("RGB", img.size, (255, 255, 255))
                background.paste(img, mask=img.getchannel("A"))
                img = background
            elif img.mode != "RGB":
                img = img.convert("RGB")

            filename = f"{uuid.uuid4().hex}.jpg"
            output = BytesIO()
            img.save(output, "JPEG", quality=85, optimize=True)
            output.seek(0)
            return output.read(), filename
    except (UnidentifiedImageError, Image.DecompressionBombError, OSError) as e:
        raise ValueError("Invalid image file") from e


def process_post_coverphoto(content: bytes) -> tuple[bytes, str]:
    if len(content) > settings.max_upload_size_bytes:
        raise ValueError("Image is too large (max 5 MB)")
    try:
        with Image.open(BytesIO(content)) as original:
            img = ImageOps.exif_transpose(original)
            img = ImageOps.fit(img, (1200, 630), method=Image.Resampling.LANCZOS)

            # Flatten transparency onto white instead of letting it turn black
            if img.mode in ("RGBA", "LA", "P"):
                img = img.convert("RGBA")
                background = Image.new("RGB", img.size, (255, 255, 255))
                background.paste(img, mask=img.getchannel("A"))
                img = background
            elif img.mode != "RGB":
                img = img.convert("RGB")

            filename = f"{uuid.uuid4().hex}.jpg"
            output = BytesIO()
            img.save(output, "JPEG", quality=85, optimize=True)
            output.seek(0)
            return output.read(), filename
    except (UnidentifiedImageError, Image.DecompressionBombError, OSError) as e:
        raise ValueError("Invalid image file") from e

def _get_s3_client():
    return boto3.client(
        "s3",
        aws_access_key_id=(
            settings.s3_access_key.get_secret_value()
            if settings.s3_access_key
            else None
        ),
        aws_secret_access_key=(
            settings.s3_secret_access_key.get_secret_value()
            if settings.s3_secret_access_key
            else None
        ),
        endpoint_url="https://236f0ec36fac8b413bed88d21567abb2.r2.cloudflarestorage.com",
        config=Config(s3={"addressing_style": "path"}),
    )


def _upload_to_s3(file_bytes: bytes, key: str) -> None:
    s3 = _get_s3_client()
    s3.upload_fileobj(
        BytesIO(file_bytes),
        settings.s3_bucket_name,
        key,
        ExtraArgs={"ContentType": "image/jpeg"},
    )


def _delete_from_s3(key: str) -> None:
    s3 = _get_s3_client()
    s3.delete_object(Bucket=settings.s3_bucket_name, Key=key)


# async wrappers for our synchromous boto3 functions.
async def upload_profile_image(file_bytes: bytes, filename: str) -> None:
    key = f"profile_pics/{filename}"
    await run_in_threadpool(_upload_to_s3, file_bytes, key)

async def upload_photocover(file_bytes: bytes, filename: str) -> None:
    key = f"posts/{filename}"
    await run_in_threadpool(_upload_to_s3, file_bytes, key)


async def delete_profile_image(filename: str | None) -> None:
    if filename is None:  # if filename does not exist we cut the process.
        return
    key = f"profile_pics/{filename}"
    await run_in_threadpool(_delete_from_s3, key)
