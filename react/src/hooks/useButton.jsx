import axios from 'axios';

// Receives the current state values of the 'valores' constant and filters items using query parameters
const useButton = ({ valores, setDados, sortOrder, setSortOrder }) => {
  const filtrar = async () => {
    const { location, incident, category, victms, offenders, deceased, startDate, endDate } = valores;
    const queryParams = new URLSearchParams();
    
    // Append parameters to the query if they have values
    if (location) queryParams.append('location', location);
    if (incident) queryParams.append('incident', incident);
    if (category) queryParams.append('category', category);
    if (victms) queryParams.append('victms', victms);
    if (offenders) queryParams.append('offenders', offenders);
    if (deceased) queryParams.append('deceased', deceased);
    
    try {
      const response = await axios.get('http://localhost:3000/dados', { params: Object.fromEntries(queryParams) });
      
      // Filters and sorts the retrieved data
      const filteredData = filterData(response.data, startDate, endDate, sortOrder);
      setDados(filteredData); // Updates 'setDados' state with the filtered data
    } catch (error) {
      console.error('Error filtering data:', error);
    }
  };

  // Function to filter and sort data based on date range and order
  const filterData = (dados, startDate, endDate, sortOrder) => {
    const filteredData = dados.filter(item => {
      let date = new Date(item.date);
      
      // If startDate is provided, check if the item's date is greater than or equal to startDate
      if (startDate && date.getTime() < new Date(startDate).getTime()) return false;
      
      // If endDate is provided, check if the item's date is less than or equal to endDate
      if (endDate && date.getTime() > new Date(endDate).getTime()) return false;
      
      return true;
    });

    // Sorts data based on 'sortOrder' (ascending or descending)
    return filteredData.sort((a, b) => {
      let dateA = new Date(a.date);
      let dateB = new Date(b.date);
      return sortOrder === 'asc' ? dateA - dateB : dateB - dateA;
    });
  };

  return { filtrar, sortOrder, setSortOrder };
};

export default useButton;
