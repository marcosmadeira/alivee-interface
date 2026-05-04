# Alivee Interface

## Overview
A modern, scalable SaaS interface for **Alivee**, built with React, Vite, and a custom Vanilla CSS design system.

## Setup & Run

1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Start Development Server**:
    ```bash
    npm run dev
    ```
3.  **Open in Browser**:
    Click the link shown in the terminal (usually `http://localhost:5173`).

## Project Structure
- `src/components/ui`: Core design system components (Button, Card, Badge, etc).
- `src/components/layout`: Application shell (Sidebar, Header).
- `src/pages`: Feature views (Dashboard, Upload, Companies).
- `src/styles/variables.css`: Design tokens (Colors, Typography, Spacing).

## Features
- **Multi-tenant Switcher**: Toggle between companies in the header.
- **Async Upload Simulation**: Go to "Upload", drag files, and click "Iniciar Conversão" to see the simulated status flow.
- **Dashboard**: Real-time mock statistics.
