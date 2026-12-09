from app.services import documents, store


def test_transfer_note_renders(session, filter_part):
    note = store.save_transfer_note(session, reference="TR-1", source="MAIN", target="NTH", raised_by="stores@x.test")
    store.save_transfer_line(session, transfer_id=note.id, part_id=filter_part.id, quantity=4)
    text = documents.render_transfer_note(session, note.id)
    assert "TRANSFER NOTE" in text
    assert "FLT-G4-592" in text
    assert "Units: 4" in text


def test_transfer_csv(session, filter_part):
    note = store.save_transfer_note(session, reference="TR-2", source="MAIN", target="STH")
    store.save_transfer_line(session, transfer_id=note.id, part_id=filter_part.id, quantity=2, received_quantity=2)
    assert documents.transfer_note_csv(session, note.id).splitlines()[1].startswith("FLT-G4-592,")
