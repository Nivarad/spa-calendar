# 📅 Google Calendar Integration & Ofri Spa Management System

A comprehensive Node.js application that integrates with Google Calendar API to fetch events and provides specialized massage appointment management for Ofri Spa.


## Prerequisites

Before you begin, ensure you have:

- Node.js 14.0.0 or higher installed
- MongoDB installed locally (default: localhost:27017)
- A Google Cloud Platform account
- A project with Calendar API enabled
- OAuth2 credentials (client_id and client_secret) OR service account credentials


## Installation

1. **Clone or download this project**
   ```bash
   git clone <repository-url>
   cd "Agent Ofri Development"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and configure your settings with your Google OAuth2 credentials and MongoDB connection.