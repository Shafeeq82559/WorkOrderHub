import pytest
from fastapi import HTTPException

from app.auth import decode_token, issue_token


def test_token_round_trip():
    token, ttl = issue_token("workorder-service")
    assert decode_token(token)["sub"] == "workorder-service"
    assert ttl > 0


def test_unknown_client_refused():
    with pytest.raises(HTTPException):
        issue_token("someone-else")


def test_garbage_token_refused():
    with pytest.raises(HTTPException):
        decode_token("not.a.token")
