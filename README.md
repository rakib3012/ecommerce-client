# Frontend Agentic Setup

This archive contains the connected agent/rule/skill/workflow system for the Fashion & Apparel E-Commerce Platform PRD v3.0.

## Install
Extract this archive into the frontend repository root. It is intended to merge with an existing project, not overwrite established app code. Review `AGENTS.md` first, then verify the `src/app/globals.css` integration against the installed Tailwind/shadcn versions.

## Important
- Backend contract is FastAPI + PostgreSQL + Redis.
- API inventory is PRD-derived and must be confirmed against FastAPI OpenAPI.
- Auth transport must be explicitly agreed with backend; the examples do not endorse JavaScript-readable auth cookies.
- No git commands are run by this setup.
