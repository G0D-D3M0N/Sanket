# SafeHer - Women's Safety Application

SafeHer is a production-ready women's safety web application built with React, Vite, and Tailwind CSS. It features a tiered SOS system, safety heatmaps, and community-powered protection.

## 🚀 Key Features

1.  **Tiered SOS System**:
    *   **Killer Switch**: Max emergency response (Siren, Flash, Alerts, Evidence).
    *   **Silent SOS**: Stealth mode with hidden tracking.
    *   **Noisy SOS**: Attracts public attention.
    *   **Uneasy Mode**: Precautionary monitoring.

2.  **Safety Heat Map**:
    *   Visualizes safe routes (Green/Yellow/Red).
    *   Time-sensitive safety ratings.
    *   Nearby verified volunteers.

3.  **Multi-Language Support**:
    *   English and Hindi (India-first).
    *   Auto-detection and persistent preference.

## 🛠️ Setup Instructions

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Run Development Server**:
    ```bash
    npm run dev
    ```

3.  **Build for Production**:
    ```bash
    npm run build
    ```

## 📂 Project Structure

*   `src/components/sos/SOSSystem.jsx`: Core SOS logic (Button, Panel, Emergency Modes).
*   `src/components/map/MapSystem.jsx`: Interactive map with routes and volunteers.
*   `src/contexts/LanguageSystem.jsx`: Language context and translations.
*   `src/utils/index.js`: Mock backend (Geolocation, Emergency simulation).
*   `src/data/mockData.js`: Mock volunteers and route data.

## 📱 Mobile-First Design

The application is fully responsive and optimized for mobile devices, simulating a native app experience.

---

**SafeHer - 3 Seconds to Safety**
