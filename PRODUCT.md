# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Primary (Public Portal):** JGEC alumni, current students (scholarship applicants), and general visitors browsing institutional history, events, notices, and archives.
- **Primary (Admin Console):** JGEC Alumni Association governing council members and authorized admins/receipt managers.

## Product Purpose
Serves as the official digital hub for the **Jalpaiguri Government Engineering College (JGEC) Alumni Association** (Estd. 1961):
- **Public Portal (`Jgec-Alumni-Frontend`):** Institutional introduction, governing body directory, member registration/login, scholarship listings & applications, event & notice boards, photo gallery, and official document archives (AGM MOM, Audit Reports, Giving Back, Kanchenjunga, Scholarship Guidelines, Remembrance).
- **Admin Console (`Jgec-alumni-admin`):** Role-based management of members, scholarship programs & applicants, receipts, events, gallery albums, notices, and PDF document repositories.

## Positioning
Official institutional portal combining verified alumni membership, transparent trust/audit & scholarship workflows, and multi-decade campus memory archives under one unified platform.

## Operating Context
- **Public Portal:** Desktop and mobile web browsers (`https://jgecalumni.in`).
- **Admin Console:** Desktop-first web browsers (`https://admin.jgecalumni.in`) with role-based access (`SUPER_ADMIN`, `ADMIN`, `MONEY`).
- **Backend:** Express + Prisma (MySQL) + Redis + Cloudinary media/PDF storage (`Jgec_Alumni_Backend`).

## Capabilities and Constraints
- **Monorepo Scope:** Covers both `Jgec-Alumni-Frontend` and `Jgec-alumni-admin`.
- **Security:** RSA-OAEP encrypted login payloads, JWT + refresh-token cookie auth, and role-based route guards.
- **Media & Documents:** Images and PDFs stored on Cloudinary (with dedicated folders such as `remembrance/`), and scholarship application PDFs handled via Multer.

## Brand Commitments
- Preserve official **JGEC Alumni Association** identity, institutional crest/logos (`/assets/Logo.webp`, `/assets/college_logo.png`), and established institutional terminology.

## Evidence on Hand
- Live codebase routes, Prisma schema, and Cloudinary-backed archives across `Jgec-Alumni-Frontend`, `Jgec-alumni-admin`, and `Jgec_Alumni_Backend`.

## Product Principles
1. **Institutional Trust:** Keep official documents, audit reports, and scholarship workflows clear, verifiable, and easy to access.
2. **Community Memory:** Preserve reunions, campus galleries, and remembrance tributes with dignified, readable presentation.
3. **Operational Clarity:** Give council admins fast, role-scoped tools for publishing and reviewing records without clutter.
