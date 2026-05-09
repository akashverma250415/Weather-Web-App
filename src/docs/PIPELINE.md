# 🛠 AtmosAI Full-Stack Architecture & Pipeline Design

This document outlines the end-to-end technical architecture and data pipeline of the AtmosAI Weather Intelligence Platform.

## 🏗 System Architecture

```mermaid
graph TD
    subgraph "Client Layer (Next.js 15)"
        UI[React Components]
        Store[Zustand State Store]
        Motion[Framer Motion Animations]
    end

    subgraph "Service Layer (TypeScript)"
        API_S[Weather API Service]
        AQI_S[AQI API Service]
        GEO_S[Geocoding Service]
        AI_S[Local AI Assistant Logic]
    end

    subgraph "External API Layer"
        OM[Open-Meteo Weather API]
        OMAQ[Open-Meteo Air Quality API]
        OMG[Open-Meteo Geocoding API]
    end

    subgraph "Persistence"
        LS[Browser LocalStorage]
    end

    %% Data Flow
    UI --> Store
    Store --> LS
    API_S --> Store
    AI_S --> UI
    
    API_S --> OM
    AQI_S --> OMAQ
    GEO_S --> OMG
```

## 🛰 Data Pipeline Flow

1.  **Trigger**: User searches for a city or the 10-minute auto-refresh timer fires.
2.  **Geocoding**: The system converts the city name to Latitude/Longitude coordinates via the Geocoding service.
3.  **Orchestration**: The `WeatherStore` triggers parallel asynchronous requests to:
    *   **Weather API**: Current conditions, hourly, and 7-day daily data.
    *   **Air Quality API**: PM2.5, PM10, and Ozone levels.
4.  **Normalization**: The `weather-api.ts` service processes the raw WMO codes into human-readable conditions (e.g., code `95` -> "Thunderstorm").
5.  **State Injection**: The processed data is injected into the global `Zustand` store, triggering a reactive UI update across all components.
6.  **AI Analysis**: The `AIAssistant` and `WeatherInsights` components analyze the new data to generate contextual clothing advice and health warnings.
7.  **Persistence**: The current location and saved cities are serialized to `LocalStorage` for session persistence.

## 🚀 DevOps & Deployment Pipeline

1.  **Development**: Local environment using `npm run dev`.
2.  **Containerization**: `Dockerfile` defines the production environment based on `Node.js 20-alpine`.
3.  **Build Phase**: `next build` generates optimized static assets and server-side code.
4.  **Deployment**: 
    *   **Vercel/Netlify**: Edge-optimized deployment for the Next.js frontend.
    *   **Docker**: For self-hosted enterprise environments using the provided `docker-compose.yml`.

## 🧠 AI Agent Workflow (24/7 Live)

The AI Agent operates entirely on the client-side for zero-latency, unlimited usage:
*   **Context Awareness**: It has read-access to the current `WeatherState`.
*   **Heuristic Engine**: Uses a rule-based logic to simulate an LLM's understanding of weather patterns.
*   **Interaction**: Handles user natural language queries about clothing, rain, and safety.
