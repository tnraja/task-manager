# Task Manager API Documentation

## Overview
This document describes the internal API structure of the Task Manager application.

## Task Object Structure

```javascript
{
    id: String,           // Unique identifier (e.g., "task_abc123_1639123456789")
    text: String,         // Task description
    completed: Boolean,   // Completion status
    createdAt: String,    // ISO date string when task was created
    completedAt: String   // ISO date string when task was completed (null if not completed)
}