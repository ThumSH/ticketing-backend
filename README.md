# 🎟️ Event Ticketing Backend API

### NestJS Backend for a Real-Time Event Ticketing Platform

This repository contains the backend service for a full-stack event ticketing platform.

The backend is built with **NestJS, TypeScript, PostgreSQL, TypeORM, Clerk Authentication, Socket.IO, BullMQ, and Docker**.

It is responsible for:

- authentication integration
- event management
- ticket management
- order processing
- real-time communication
- relational data persistence
- background job processing
- backend business logic

---

## 🎯 Purpose

The backend is designed as a modular API that separates core business domains such as:

- Authentication
- Events
- Tickets
- Orders

This structure makes the codebase easier to maintain, extend, and scale as the application grows.

---

# 🛠️ Tech Stack

- NestJS
- TypeScript
- PostgreSQL
- TypeORM
- Clerk Authentication
- Socket.IO
- WebSockets
- BullMQ
- Docker
- Docker Compose
- Jest

---

# 🏗️ Backend Architecture

The backend follows a modular NestJS architecture.

```text
Client Application
        │
        ▼
┌──────────────────────────────┐
│        NestJS API            │
│                              │
│  Auth                        │
│  Events                      │
│  Tickets                     │
│  Orders                      │
│  WebSocket Gateway           │
│  Background Jobs             │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│          TypeORM             │
└──────────────┬───────────────┘
               │
               ▼
┌──────────────────────────────┐
│         PostgreSQL           │
└──────────────────────────────┘
