"""Service-to-service tokens. The work order API calls /auth/token, then sends the token as a Bearer header."""
from datetime import datetime, timedelta, timezone

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
import jwt
from jwt import InvalidTokenError

from app.config import TOKEN_TTL_MINUTES, settings

ALGORITHM = "HS256"
_bearer = HTTPBearer(auto_error=False)


def issue_token(client_id: str, now: datetime | None = None) -> tuple[str, int]:
    if client_id not in settings.allowed_clients:
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Unknown client")
    now = now or datetime.now(timezone.utc)
    expires = now + timedelta(minutes=TOKEN_TTL_MINUTES)
    claims = {"sub": client_id, "iss": settings.issuer, "iat": int(now.timestamp()), "exp": int(expires.timestamp())}
    return jwt.encode(claims, settings.signing_key, algorithm=ALGORITHM), TOKEN_TTL_MINUTES * 60


def decode_token(token: str) -> dict:
    try:
        return jwt.decode(token, settings.signing_key, algorithms=[ALGORITHM], issuer=settings.issuer)
    except InvalidTokenError as exc:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Invalid or expired token") from exc


def require_token(credentials: HTTPAuthorizationCredentials | None = Depends(_bearer)) -> str:
    """Dependency for every protected route. Returns the calling client's id."""
    if credentials is None or credentials.scheme.lower() != "bearer":
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Missing bearer token")
    claims = decode_token(credentials.credentials)
    return claims["sub"]
