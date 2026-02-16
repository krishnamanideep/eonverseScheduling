# EONVERSE AI Features Guide

The EONVERSE Scheduling System now includes AI-powered features to assist with production planning. Here is how to access and use them.

## Prerequisites
1. **Start the Backend**: The AI features run on the NestJS server.
   ```bash
   cd server
   npm run dev
   ```
2. **Start the Frontend**:
   ```bash
   cd client
   npm run dev
   ```

## 1. Scene Analysis
**What it does**: Analyzes script complexity, estimates setup time, and identifies risk factors.

**Where to find it**:
1. Go to **Scenes** page.
2. Click on any scene to view the **Scene Detail** page.
3. Click the **"✨ AI Analyze"** button in the top right header.
4. View results in the "AI Analysis" card at the top of the page.

## 2. Schedule Optimization
**What it does**: Reorders scenes within a shoot day to minimize company moves and optimize flow.

**Where to find it**:
1. Go to **Schedule** or **Shoot Days** page.
2. Click on a specific Shoot Day (e.g., "Day 1").
3. Click the **"✨ Optimize"** button in the top right header.
4. The scenes will be reordered automatically.

## 3. Call Sheet Summary
**What it does**: Generates a professional daily summary and safety notes for the call sheet.

**Where to find it**:
1. Go to **Call Sheets** page.
2. Click on a Call Sheet.
3. Click the **"✨ AI Summary"** button in the top right header.
4. The summary will be saved to the call sheet notes.

## 4. Script Breakdown (New Scene)
**What it does**: Auto-fills scene details (INT/EXT, Day/Night, Description, Props) from raw script text.

**Where to find it**:
1. Go to **Scenes** page.
2. Click **"New Scene"**.
3. In the modal, click the small **"✨ AI Breakdown"** button in the header (top right).
4. Paste your script text when prompted.
