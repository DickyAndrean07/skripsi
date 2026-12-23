# Editing and handoff

## Inspect before editing

For a local checkout, inspect the branch, HEAD, working tree, and relevant diff. For GitHub-only work, read the target branch head and affected paths. Preserve unrelated edits. If the branch advances, review the new changes before updating it.

## Put each change in the right place

| Path | Purpose |
| --- | --- |
| `00-konteks/` | Current research context, terminology, scope, and decisions |
| `01-pedoman/`, `02-referensi/` | Institutional guidance and literature |
| `03-penelitian/`, `04-naskah/` | Research questions, instruments, and thesis drafts |
| `05-bimbingan/` | Dated consultation materials and feedback |
| `06-data/`, `07-pengujian/` | Data documentation, test plans, and results |
| `08-presentasi/`, `09-luaran/` | Presentations and deliverables |
| `inbox/`, `99-arsip/` | Unsorted inputs and historical material |
| `memory/` | Current priorities and concise workspace history |

Preserve original evidence and raw data. Use anonymized working copies. Avoid committing identifiable responses, private chats, or participant contact details. Remove an empty placeholder when its directory gains tracked content.

Apply [session rules](session.md) for automatic progress notes even when the deliverable stays in chat.

## Verify and hand off

- Review the diff for unintended changes. Check relative links from the containing file, including case and heading anchors when present. For numeric changes, reproduce the relevant calculations or state what remains untested.
- When priorities change, update [current status](../memory/status-proyek.md). For a milestone, summarize the outcome in [history](../memory/riwayat.md). Link an existing commit or a stable file. Add the milestone hash in a later edit if useful.
- Keep edits on the intended branch. Respect the user's scope for commits, publication, and merges. Use a fast-forward update for shared branches and verify the resulting revision. A completed stage does not authorize merging into main.
- Report any checks skipped and the next unresolved decision. For discussion-only requests, explain the options without modifying files.
