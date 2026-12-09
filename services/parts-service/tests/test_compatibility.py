from app.services.compatibility import makes, models_for, spares_for


def test_lookup():
    assert "Daikin" in makes()
    assert "FTXM25" in models_for("Daikin")
    assert spares_for("Daikin", "FTXM25")


def test_unknown_make_is_empty():
    assert spares_for("Nobody", "Nothing") == []
