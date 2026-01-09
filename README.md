# WorkVoice - Your voice, your workplace

## 📋 Project Summary

**WorkVoice** is a modern, anonymous workplace feedback platform that enables employees to express their opinions through two main systems: **Anonymous Voting/Polling** and **Anonymous Review System**. The platform provides a user-friendly interface for creating polls, voting on decisions, and submitting anonymous reviews about workplace topics such as office cleaning, project management, and other organizational matters.

---

## 🏗️ Architecture Highlight

The application follows a **full-stack architecture** using Next.js App Router, which combines frontend React components with backend API routes. Data persistence is handled through MongoDB, ensuring all polls, votes, and reviews are stored securely and can be retrieved across sessions.

**Key Architecture Components:**
- **API Routes Layer** (`app/api/`): Handles all HTTP requests and serves as the communication layer between frontend and backend
- **Business Logic Layer** (`lib/`): Contains core business logic and data operations, abstracting database interactions
- **Data Models** (`models/`): Defines database schemas using Mongoose ODM
- **React Components** (`components/`): User interface components built with React and Tailwind CSS
- **Pages** (`app/`): Next.js page components that serve as entry points for different routes

---

## 📁 File Structure

```
WorkVoice/
├── app/
│   ├── api/
│   │   ├── polls/
│   │   │   ├── route.ts                    # GET all polls, POST create poll
│   │   │   ├── [pollId]/
│   │   │   │   ├── route.ts                # GET poll results
│   │   │   │   └── vote/
│   │   │   │       └── route.ts            # POST vote on poll
│   │   │   └── reviews/
│   │   │       ├── route.ts                # GET all review topics, POST create topic
│   │   │       └── [topicId]/
│   │   │           ├── route.ts            # GET review topic with reviews
│   │   │           └── submit/
│   │   │               └── route.ts        # POST submit review
│   ├── voting/
│   │   └── page.tsx                        # Voting system page (/voting)
│   ├── reviews/
│   │   └── page.tsx                        # Review system page (/reviews)
│   ├── globals.css                         # Global styles with Tailwind
│   ├── layout.tsx                          # Root layout component
│   └── page.tsx                            # Root page (redirects to /voting)
├── components/
│   ├── CreatePoll.tsx                      # Component for creating new polls
│   ├── PollCard.tsx                        # Component for displaying and voting on polls
│   ├── PollList.tsx                        # Component for listing all polls
│   ├── CreateReviewTopic.tsx               # Component for creating review topics
│   ├── ReviewTopicCard.tsx                 # Component for displaying and submitting reviews
│   ├── ReviewTopicList.tsx                 # Component for listing all review topics
│   ├── Header.tsx                          # Navigation header component
│   ├── StatsCard.tsx                       # Statistics card for polls
│   └── ReviewStatsCard.tsx                 # Statistics card for reviews
├── lib/
│   ├── polls.ts                            # Business logic for poll management
│   ├── reviews.ts                          # Business logic for review management
│   └── mongodb.ts                          # MongoDB connection handler
├── models/
│   ├── Poll.ts                             # Mongoose schema for polls
│   └── Review.ts                           # Mongoose schema for reviews
├── types/
│   ├── poll.ts                             # TypeScript interfaces for polls
│   └── review.ts                           # TypeScript interfaces for reviews
├── package.json                            # Dependencies and scripts
├── tsconfig.json                           # TypeScript configuration
└── next.config.ts                          # Next.js configuration
```

---

## 🛠️ Tech Stack

### Core Technologies

- **Next.js 16.0.1** — React framework with App Router
  - Server-side rendering and static generation
  - API routes for backend functionality
  - File-based routing system
  - Built-in optimization features

- **React 19.2.0** — Modern UI library
  - Client components with hooks for state management
  - Component-based architecture
  - Server components for improved performance

- **TypeScript 5** — Strongly typed development
  - Type safety across the entire application
  - Interface definitions for data structures
  - Compile-time error checking

- **Tailwind CSS 4.1.17** — Utility-first CSS framework
  - Responsive design utilities
  - Dark mode support
  - Modern UI components with minimal custom CSS

### Additional Libraries

- **MongoDB** — NoSQL database for persistent storage
- **Mongoose 8.19.3** — MongoDB object modeling for Node.js
- **PostCSS 8.5.6** — CSS processing and transformation
- **ESLint** — Code linting and quality assurance

---

## ✨ Key Features

✅ **Anonymous Voting System**: Create polls with multiple options and vote anonymously at `/voting`  
✅ **Duplicate Prevention**: Cookie-based tracking prevents users from voting multiple times  
✅ **Anonymous Review System**: Submit reviews on workplace topics with rating criteria at `/reviews`  
✅ **Statistics Dashboard**: View key metrics for both voting and review systems  
✅ **Clean Route Structure**: Organized routes (`/voting` and `/reviews`) for better navigation  
✅ **Responsive Design**: Works seamlessly on mobile, tablet, and desktop devices  
✅ **MongoDB Integration**: Persistent data storage for polls, votes, and reviews  
✅ **Modern UI**: Glassmorphism effects, gradients, and smooth animations  
✅ **Dark Mode Support**: Automatic theme switching based on system preferences  
✅ **Real-time Updates**: Statistics and poll results update dynamically  
