# 🌦️ AtmosAI — Weather Intelligence Platform

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-State_Management-yellow?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

AtmosAI is a production-grade, premium weather intelligence dashboard designed with modern glassmorphism aesthetics, fluid animations, and real-time weather forecasting. Built to feel like a high-end SaaS product rather than a simple weather app.

## ✨ Features

- **Real-Time Data**: Live current weather, feels like, humidity, pressure, and visibility.
- **Advanced Forecasting**: 12-hour hourly forecasts with interactive area charts (Recharts) and 7-day outlooks.
- **Air Quality Index**: Detailed AQI monitoring including PM2.5, PM10, NO2, and Ozone levels.
- **Global Search**: Search for any city globally with autocomplete and debounced API requests.
- **Saved Locations**: Save your favorite locations for quick access and seamless switching.
- **Premium UI/UX**: Custom glassmorphism, dynamic background gradients based on time of day, and micro-interactions powered by Framer Motion.
- **Dark/Light Mode**: Full theme support with system preference detection.

## 🏗️ Architecture & Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + Shadcn UI
- **Animations**: Framer Motion
- **State Management**: Zustand (with local storage persistence)
- **Data Visualization**: Recharts
- **Icons**: Lucide React
- **API**: Open-Meteo (No API Key Required)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Local Development

1. Clone the repository
```bash
git clone https://github.com/yourusername/weather-intelligence-platform.git
cd weather-intelligence-platform
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

### 🐳 Docker Support

Run the application instantly using Docker:

```bash
docker-compose up --build -d
```

## 🌐 Deployment Pipeline (Vercel)

The application is heavily optimized for Vercel deployment.

1. Push your code to GitHub.
2. Go to [Vercel](https://vercel.com/) and create a new project.
3. Import the GitHub repository.
4. Framework Preset: Next.js.
5. Click **Deploy**.

## 👨‍💻 Developer

**Akash Verma**
- Full Stack Developer & AI Automation Engineer
- Specializing in scalable frontend architectures and premium UI/UX.

---
*Inspired by top-tier Dribbble SaaS dashboards.*
