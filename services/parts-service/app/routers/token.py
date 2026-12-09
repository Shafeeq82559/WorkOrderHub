import hmac
import os

from fastapi import APIRouter, HTTPException

from app.auth import issue_token
from app.schemas import TokenIn, TokenOut

router = APIRouter(prefix="/auth", tags=["auth"])


def _expected_secret(client_id: str) -> str:
    return os.getenv(f"PARTS_CLIENT_SECRET_{client_id.upper().replace('-', '_')}", "")


@router.post("/token", response_model=TokenOut)
def token(body: TokenIn):
    expected = _expected_secret(body.client_id)
    if not expected or not hmac.compare_digest(expected, body.client_secret):
        raise HTTPException(401, "Bad client credentials")
    access, ttl = issue_token(body.client_id)
    return TokenOut(access_token=access, expires_in=ttl)
