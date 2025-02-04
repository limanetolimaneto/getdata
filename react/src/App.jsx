// React Core and External Libraries 
import { useState, useEffect } from 'react';
import axios from 'axios';

// Local Components 
import NewOccurrence from './NewOccurrence';
import Hp from './hp/Hp';
import Edit from './hp/Edit';
import Header from './components/Header';

// Styles 
import './App.css';

export default function App() {  
  const [page, setPage] = useState("home");
  const [dados, setDados] = useState([]);
  const [filter, setFilter] = useState(false);
  const [valores, setValores] = useState({
    date: new Date().toISOString().split("T")[0],
    startDate: "00/00/0000", // Placeholder for start date
    endDate: "00/00/0000", // Placeholder for end date
    inc_time: "--:--", // Placeholder for time (formatted as HH:mm)
    location: '',
    incident: '',
    category: '',
    inc_notes: '',
    victms: '',
    offenders: '',
    injured: '',
    deceased: '',
    media: '',
    emergency: '',
    zone: '',
    extra_notes: '',
    id: '1'
  });

  // Handles changes in form inputs
  // Used in FilterInput, HP, Edit, and NewOccurrence components
  const handleValorChange = (e) => {
    const { name, value, type } = e.target;
    let novoValor = value;

    if (type === 'time') {
      novoValor = value.slice(0, 5); // Ensures the time is formatted as HH:mm
    }

    setValores((prevDates) => ({
      ...prevDates,
      [name]: novoValor,
    }));
  };

  // Fetches JSON data when the system initializes
  useEffect(() => {
    axios.get("http://localhost:3000/dados")
      .then((response) => {
        if (Array.isArray(response.data)) {
          setDados(response.data);
        } else {
          console.error("Response is not an array:", response.data);
        }
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  // Reloads the JSON data when returning to the home page
  // Ensures that the list of incidents is updated
  const restaurarDados = async () => {
    try {
      const response = await axios.get("http://localhost:3000/dados");
      if (Array.isArray(response.data)) {
        setDados(response.data);
      } else {
        console.error("The retrieved data is not an array");
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // Determines which component to render based on the current page state
  const renderPage = () => {
    switch(page) {
      case 'edit':
        return <Edit dados={dados} setDados={setDados} valores={valores} setValores={setValores} handleValorChange={handleValorChange}/>;
      
      case 'cadastro':
        return <NewOccurrence setDados={setDados} setPage={setPage} valores={valores} setValores={setValores} handleValorChange={handleValorChange} />;
      
      // Default: renders the home page (Hp component)
      default:
        return (
          <Hp setValores={setValores} setPage={setPage} dados={dados} setDados={setDados} restaurarDados={restaurarDados} filter={filter} setFilter={setFilter} valores={valores} handleValorChange={handleValorChange}/>
        );
    }
  };

  return (
    <div className='generic'>
      <Header />
      <div>{renderPage()}</div>
    </div>
  );
}
