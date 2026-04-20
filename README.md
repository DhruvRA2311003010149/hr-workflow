# HR Workflow Designer

A visual drag-and-drop workflow designer for HR admins built with React and React Flow.

## How to Run

npm install
npm run dev

Open http://localhost:5173 in your browser.

## Features

- Drag and drop 5 node types onto a canvas
- Connect nodes with edges to build workflows
- Click any node to edit its properties in a side panel
- Run a simulated step-by-step execution of the workflow
- Delete nodes or edges with the Delete key

## Project Structure

src/nodes          - Custom React Flow node components (Start, Task, Approval, Automated, End)
src/components     - Sidebar, NodeEditPanel, SandboxPanel
src/api            - Mock API for automations and simulate endpoint
src/types          - TypeScript interfaces for all node data types
src/App.tsx        - Main canvas, state management, drag and drop logic

## Architecture Decisions

- Used @xyflow/react for the drag and drop canvas
- Mock API uses local Promise functions, no JSON server needed
- Each node type has its own TypeScript interface for full type safety
- NodeEditPanel dynamically renders different fields based on the selected node type
- SandboxPanel serializes the graph and simulates step by step execution

## What I Would Add With More Time

- JSON export and import of workflows
- Undo and redo support
- Visual validation errors shown directly on nodes
- Real FastAPI backend with PostgreSQL persistence
- Authentication with OAuth and JWT