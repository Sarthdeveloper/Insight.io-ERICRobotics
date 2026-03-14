# Insight.IO Dashboard – FS Insight Mainpage Assignment

This project is an implementation of the **Insight.IO Main Dashboard** as part of the **Level 0 FS Insight Hiring Assignment**.

The goal of this project is to recreate the dashboard UI/UX from the provided demo while implementing functional views for a **camera feed** and a **3D point cloud map**.

---

# Demo Overview

The dashboard includes:

- **Camera View** – Displays a video feed simulating a live camera.
- **3D Map View** – Renders a `.pcd` point cloud map using **Three.js**.
- **Zoom Controls** – Allows zooming in/out of the camera and map views.
- **Top Status Bar** – Displays system status, battery level, signal strength, and operation mode.
- **Sidebar Navigation** – Icon-based navigation panel.
- **Joystick Controller** – Directional controls for robot movement simulation.
- **Emergency Stop Button** – Simulated emergency stop control.

The layout and interactions are designed to closely match the provided **Insight.IO demo dashboard**.

---
## Demo

Dashboard preview based on the provided Insight.IO demo.

![Dashboard interface showing a robotics control panel with a top status bar reading Status On Mission 1234, battery at 43 percent, signal strength Medium, Failsafe Okay and System Okay, plus mode toggles for AUTO and MANUAL and buttons labeled QUICK GOAL and INITIATE. The left sidebar shows navigation icons, the main area shows a simulated camera feed placeholder over a foggy mountain background, and a round joystick control with W A S D labels sits below a red emergency stop button. The tone is technical and operational.](<Demo dashboard.png>)

# Tech Stack

**Frontend**

- React
- JavaScript
- CSS

**3D Visualization**

- Three.js
- PCDLoader (for point cloud files)
- OrbitControls

**Icons**

- Lucide React

**Other**

- HTML5 Video (camera simulation)

---

# Features Implemented

### Camera View

- Uses a video file to simulate a live camera feed
- Supports zoom functionality
- Responsive container

### 3D Map View

- Loads and renders `.pcd` point cloud files
- Implemented using **Three.js**
- Interactive controls with **OrbitControls**
- Zoom support

### Dashboard UI

- Fully structured dashboard layout
- Sidebar navigation
- Top status bar with:
  - Battery indicator
  - Signal strength indicator
  - System status
  - Mode switching (AUTO / MANUAL)

### Controls

- Joystick directional control UI
- Emergency stop button
- Zoom slider and buttons

### Responsive Design

- Layout adapts to:
  - Laptops
  - Tablets
  - Mobile screens

---

# Project Structure

````
src
├── components
│ ├── CameraView
│ ├── MapView
│ ├── SideBar
│ ├── TopBar
│ ├── Joystick
│ ├── EmergencyStop
│ └── ZoomControl
│
├── assets
│ ├── logo.png
│ └── emergency_stop.png
│
├── App.js
├── App.css
└── main.jsx

public
├── videos
│ └── Cameravideo.mp4
└── maps
└── map.pcd ```



---

# Running the Project Locally

Follow these steps to run the dashboard locally.

## 1. Clone the Repository

```bash
git clone <repository-url>
cd client


## 2. Install Dependencies

```bash
npm install


## 3. Start the Development Server

npm run dev


## 4. Open in Browser

After the server starts, open:
http://localhost:5173



---

# Architecture Approach

The project uses a **component-based React architecture** to keep the code modular and maintainable.

Each major UI section is implemented as an independent component:

- `CameraView`
- `MapView`
- `TopBar`
- `SideBar`
- `Joystick`
- `EmergencyStop`
- `ZoomControl`

This approach improves:

- readability
- reusability
- scalability

---

# Design Decisions

### Three.js for 3D Map
Three.js was used to render the `.pcd` point cloud file because it provides:

- efficient 3D rendering
- camera controls
- easy integration with React

### Responsive Layout
The dashboard includes responsive styles so it adapts to different screen sizes such as laptops and tablets.

### Simulated Data
For this assignment:

- Camera feed is simulated using a video file
- Signal strength is simulated programmatically
- Battery level uses the browser battery API

---

# Possible Future Improvements

- ROS integration using **roslibjs**
- Real-time camera streaming
- WebSocket robot control
- Drag-based joystick control
- Map navigation markers
- Live telemetry data

---

# Author

Sarth Pohare
Indian Institute of Technology Kharagpur

Interested in full-stack development.

---
````



