# 📊 GETDATA ANALYSIS

_A system for storing and analyzing recorded incidents in communities with high crime rates._

![MIT License](https://img.shields.io/badge/license-MIT-green)
![React](https://img.shields.io/badge/frontend-React-blue)
![Express](https://img.shields.io/badge/backend-Express.js-yellow)
![Node.js](https://img.shields.io/badge/runtime-Node.js-green)

---

## 🧭 Overview

**Getdata Analysis** is a system designed to store and analyze incidents recorded in communities affected by high crime rates.  
The data collected is processed and presented to security authorities as a support tool for advocating improvements in public safety.

---

## 🚀 Technologies Used (Version 1.2.25)

- ⚛️ React.js  
- 🔗 Axios (HTTP requests)  
- 🖥️ Express.js (Backend management)  
- 📦 npm (Package management for frontend and backend)  

---

## ⚙️ Prerequisites

Make sure you have **Node.js** and **npm** installed on your machine.

---

## 💻 Installation

1. Clone this repository:  
   git clone https://gitlab.com/seu-usuario/seu-projeto.git
2. Access the project directory:
   cd projectname
3. Install frontend dependencies:
    cd getdataanalysis/react
    npm install
    npm install cors
4. Install backend dependencies:
   cd ../react/data
    npm install
6. Ensure the JSON file is located at:
   ../getdataanalysis/data/

## ▶️ Running the Project
Frontend:
    cd getdataanalysis/react 
    npm run dev
Backend:
    cd getdataanalysis/react/data
    node server.js
    http://localhost:3000/
## 🗂️ Project Structure
/getdataanalysis
├── data/                       # JSON file: db.json
├── node_modules/               # Node packages
├── react/public/               # Vite.svg and static assets
├── react/                      # React.js frontend
│   ├── .gitignore
│   ├── index.html
│   ├── vite.config.js
│   ├── src/
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── Main.jsx
│   │   ├── NewOccurrences.jsx
│   │   ├── components/
│   │   │   ├── ButtonFilter.jsx
│   │   │   ├── FilterInput.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── Menu.jsx
│   │   │   └── SaveButton.jsx
│   │   ├── hooks/
│   │   │   ├── useButton.jsx
│   │   │   └── useSaveButton.jsx
│   │   └── hp/
│   │       ├── Edit.jsx
│   │       └── Hp.jsx
├── README.md                   # Project documentation
└── package.json                # Frontend dependencies

📄 License

This project is licensed under the MIT License, allowing free use, modification, and distribution with proper attribution.
