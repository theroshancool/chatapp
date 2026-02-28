# 🚀 Real-Time Chat & Video Platform

Live Demo: https://chatapp-lac-rho.vercel.app/

A modern full-stack real-time messaging and HD video calling application built using Next.js 15, Convex, Clerk, and Stream.

This project demonstrates real-time data synchronization, secure authentication, group messaging, and WebRTC-powered video calls using a production-grade architecture.
 
---

## 🏗️ Tech Stack

### Frontend
- Next.js 15 (App Router)
- React + TypeScript
- TailwindCSS

### Backend / Infrastructure
- Convex (Real-time database with reactive queries)
- Clerk (Authentication & session management)
- Stream Chat (Messaging infrastructure)
- Stream Video (WebRTC video calls)

---

## ✨ Features

- 🔐 User Authentication (Sign up / Sign in / Profile)
- 💬 Real-time 1:1 Messaging
- 👥 Group Chats
- 📹 HD Video Calling
- 🖥️ Screen Sharing Support
- 🔎 User Search
- ⚡ Instant UI Updates (Reactive Queries)
- 📱 Fully Responsive Design

---

## 🧠 Architecture Overview

### High-Level Flow

User → Next.js Client → Server Actions → Convex → Stream → Real-Time Sync

### Core Layers

1. Client Layer (Next.js App Router)
2. Authentication Layer (Clerk)
3. Application Layer (Server Actions)
4. Real-Time Database (Convex)
5. Communication Infrastructure (Stream Chat & Video)

---

## 🔄 Real-Time Messaging Flow

1. User sends message
2. Convex mutation writes to DB
3. Reactive query detects change
4. UI updates instantly via subscription

No polling. No refresh.

---

## 📹 Video Call Flow

1. User clicks "Start Call"
2. Server Action generates Stream token
3. Stream validates token
4. WebRTC connection established
5. Encrypted audio/video stream begins

---

## 🗄️ Database Schema (Convex)

### Collections

- users
- conversations
- messages
- groupMembers
- videoCalls

### Relationships

- User → Many Conversations
- Conversation → Many Messages
- Conversation → Many Members

---

## 🔐 Security

- Clerk-based session authentication
- Route protection via middleware
- Token-based video call authorization
- Server-side validation using Server Actions

---

## 📂 Folder Structure

---

## ⚙️ Environment Variables

Create a `.env.local` file:


---

## 🚀 Getting Started

### 1️⃣ Install dependencies


### 2️⃣ Run Convex


### 3️⃣ Run Next.js


App will run at:3000


                        ┌─────────────────────────────┐
                        │        Client Layer          │
                        │-----------------------------│
                        │  Next.js 15 (App Router)     │
                        │  React + TypeScript          │
                        │  TailwindCSS UI              │
                        └───────────────┬─────────────┘
                                        │
                                        ▼
                        ┌─────────────────────────────┐
                        │     Authentication Layer     │
                        │-----------------------------│
                        │  Clerk                       │
                        │  - User Management           │
                        │  - Session Handling          │
                        │  - JWT Validation            │
                        └───────────────┬─────────────┘
                                        │
                                        ▼
        ┌────────────────────────────────────────────────────┐
        │              Application Layer                      │
        │----------------------------------------------------│
        │  Server Actions                                    │
        │  API Logic                                         │
        │  Stream Token Generation                           │
        └───────────────┬─────────────────────┬──────────────┘
                        │                     │
                        ▼                     ▼
        ┌────────────────────────┐   ┌─────────────────────────┐
        │   Convex Backend        │   │  Stream Infrastructure   │
        │------------------------│   │-------------------------│
        │  Real-time Database     │   │  Stream Chat SDK        │
        │  Reactive Queries       │   │  Stream Video SDK       │
        │  Mutations              │   │  WebRTC Signaling       │
        └───────────────┬────────┘   └───────────────┬─────────┘
                        │                            │
                        ▼                            ▼
               Database Collections           Media Layer
               - users                        - Audio
               - conversations                - Video
               - messages                     - Screen Share
               - groupMembers
