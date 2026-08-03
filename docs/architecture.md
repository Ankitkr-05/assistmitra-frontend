01::
Frontend

Monorepo

Host

Portal

Admin

Shared Packages

===========================================================

Root (assistmitra-frontend/package.json):::
turbo
eslint
prettier
husky
commitlint
lint-staged
typescript tooling

apps/host-web/package.json:::
react
react-dom
react-router
@mui/*
redux-toolkit
rtk-query
react-hook-form
zod
framer-motion
lucide-react
react-hot-toast

===========================================================

02::
Backend
Single Modular Monolith

↓

Future Microservices (only if needed)
Deployment
Host
↓
Cloudflare CDN

Portal
↓
Cloudflare CDN

Admin
↓
Cloudflare CDN

Backend
↓
Docker → AWS

=====================================================

One Git Repository
│
▼
Monorepo
│
▼
apps/
│
├── host-web
├── portal-web
└── admin-web
│
▼
Module Federation
│
▼
Independent Build
│
▼
Independent Deployment
│
▼
Independent CDN

=============================

1. host-web

Purpose: Public website + Shell application

Responsible for:

Landing pages
Home
About
Services
Pricing
Contact
FAQ
Login
Register
Forgot Password
Shared Layout
Navigation
Theme Provider
Redux Provider
Toast Provider
Authentication bootstrap
Loading remote MFEs
Route protection
Error Boundary

It does not own business features like customer dashboard or helper dashboard.

2. portal-web

Purpose: Customer + Helper portal

Responsible for:

Dashboard
Booking
Profile
Notifications
Payments
Reviews
Support
Availability
Jobs

Everything after login.

3. admin-web

Responsible for:

Admin Dashboard
Users
Helpers
Reports
CMS
Settings
Analytics

============================

assistnow-frontend/

apps/

host-web/
Public Website
Auth
Shell
Providers
Routing
Load MFEs

portal-web/
Customer
Helper
Booking
Payment
Dashboard

admin-web/
Admin Portal

packages/
Shared Libraries

=================================================

✅ Phase 07 — Micro Frontend Foundation

Browser

↓

host-web

↓

Module Federation Runtime

↓

portal-web (Remote)

↓

admin-web (Remote)

↓

Shared Libraries

React
Redux
MUI
Theme
API Client
Utils
Constants

↓

Backend

Note:
Portal and Admin never know each other.
Only Host knows them.

====================================
