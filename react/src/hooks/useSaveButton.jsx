import axios from "axios";

// Custom Hook that receives the 'valores' state containing the new item
// and sends a POST request to server.js to save it in db.json
const useSaveButton = ({ valores }) => {
  const handleSaveSubmit = () => {
    axios.post("http://localhost:3000/dados", valores, {
      headers: { "Content-Type": "application/json" }
    })
      .then(response => {
        console.log("Item created:", response.data);
        // Redirects to the main page after successfully adding the item
        window.location.href = '/';
      })
      .catch(error => 
        console.error("Error adding item:", error.response?.data || error.message)
      );
  };

  return { handleSaveSubmit };
};

export default useSaveButton;
