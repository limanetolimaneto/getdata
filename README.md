GETDATA ANALYSIS

Getdata Analysis is a system for storing and analyzing recorded incidents in communities with high crime rates. The collected data is analyzed and presented to security authorities as a support tool for advocating improvements in public safety.


=> Technologies Used (Version 1.2.25)
    1. React.js
    2. Axios (HTTP requests)
    3. Express.js (Backend management)
    4. npm (Frontend and backend package management)

=> Prerequisites
    Make sure you have Node.js and npm installed

=> Installation
    1. Clone this repository: git clone https://gitlab.com/seu-usuario/seu-projeto.git
    2. Access the project directory: cd projectname
    3. Install frontend dependencies: 
        cd /getdataanalysis/react 
            npm install
            npm install cors
    4. Install backend dependencies: 
        cd /getdataanalysis/react/data
        npm install
    5. The JSON file must be located at:
        ../getdataanalysis/data/

=> Running the Project:
    Frontend:
        cd /getdataanalysis/react 
        npm run dev
    Backend: 
        cd /getdataanalysis/react/data
        node server.js
    The project will be available at: http://localhost:3000.

=> Project Structure
                /getdataanalysis
                ├── data/                       JSON file : db.json
                ├── node_modules/               Node package
                ├── react/public/               Vite.svg
                ├── react/                      React.js
                |                               .gitignore
                |                               index.html
                |                               vite.config
                ├── react/src/                  App.css
                |                               App.jsx
                |                               Main.jsx            
                |                               NewOccurrences.jsx            
                ├── react/src/components/       ButtonFilter.jsx
                |                               FilterInput.jsx
                |                               Header.jsx
                |                               Menu.jsx
                |                               SaveButton.jsx
                ├── react/src/hooks/            useButton.jsx
                |                               useSaveButton.jsx
                ├── react/src/hp/               Edit.jsx
                |                               Hp.jsx
                ├── README.md                   # Project Documentation
                └── package.json                # Frontend dependencies

=> Licença
    This project is under the MIT License.
