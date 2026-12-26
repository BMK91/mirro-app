# Mirro App

Prebuilt Next.js frontend for **Mirro** collaborative whiteboard.

## Architecture

```mermaid
flowchart LR
    subgraph Client["Frontend (apps/web - Next.js)"]
        UI["Canvas UI & Toolbar<br/>(Konva + Tailwind CSS)"]
        State["TanStack Query +<br/>React Hook Form"]
        YClient["Yjs Client +<br/>Socket.IO Client"]
        Export["Export Utility<br/>(Canvas 2D / SVG / PDF)"]
    end

    subgraph Shared["packages/shared"]
        Schemas["Zod Schemas, Enums<br/>& Role Constants"]
    end

    subgraph Server["Backend (apps/server - Express)"]
        API["REST API (/api/v1)<br/>Auth / Workspaces / Boards /<br/>Objects / Comments / Notifications"]
        WS["Socket.IO Server<br/>(Board & User Rooms)"]
        DocMgr["Yjs DocManager<br/>(RBAC-checked CRDT)"]
    end

    DB[("MongoDB<br/>(Mongoose)")]

    UI --> State
    UI --> YClient
    UI --> Export
    State -- "HTTPS + HttpOnly Cookie" --> API
    YClient -- "WebSocket (Yjs Sync & Awareness)" --> WS
    API --> DocMgr
    WS --> DocMgr
    API --> DB
    DocMgr --> DB
    Schemas -.-> Client
    Schemas -.-> Server
```

## Run Locally

1. **Install runtime dependencies**

   ```bash
   npm install
   ```

2. **Start the app**
   ```bash
   npm start
   ```
   Opens at `http://localhost:3000`.

## Notes

- This prebuilt bundle is compiled with the default local API URL (`http://localhost:4000`).
- Make sure `mirro-api` is running on port `4000` before signing in.
