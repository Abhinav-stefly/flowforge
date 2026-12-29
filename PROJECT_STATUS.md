# FlowForge status
Done: Phase 1 (setup). Next: Phase 2 (auth, workflows), needs approval.
Architecture: React (Vite, :5173) -> FastAPI (:8000) -> PostgreSQL.
Decisions: sync SQLAlchemy + plain `def` routes; Alembic owns the schema;
AppMeta is a temporary demo table.
Remaining: phases 2-8. Known bugs: none found.
Run commands: see below.