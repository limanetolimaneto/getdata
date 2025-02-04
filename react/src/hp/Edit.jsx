import axios from 'axios';
// Local Components 
import FilterInput from '../components/FilterInput';

export default function Edit({ valores, handleValorChange }) {
  // The customized PUT method in server.js updates the selected item using the object ID as a key
  const updateItem = (id, valores) => {
    axios.put(`http://localhost:3000/dados/${id}`, valores)
      .then(response => {
        console.log('Updated item', response.data);
        // Redirects to the main page after updating the item
        window.location.href = '/';
      })
      .catch(error => {
        console.error('Error updating item:', error);
      });
  };

  return (
    <>
      <div className='menu'>
        <ul>
          <li>
            <button className='bt' onClick={() => window.location.href = '/'}>
              List Occurrences
            </button>
          </li>
        </ul>
      </div>
      <label className="labelTitle">EDIT OCCURRENCE</label>
      <br />
      <div className='contentDisplay'>
        <div className='filtersContent'>
          <div className='gridFilter1'>
            {/* Hidden input to store the item's ID */}
            <FilterInput
              type="hidden"
              name="id"
              value={valores.id}
              onChange={handleValorChange}
            />
            <label>Date</label>
            <FilterInput
              type="date"
              name="date"
              value={valores.date}
              onChange={handleValorChange}
              id="dateInput"
            /><br />
            <label>Time</label>
            <FilterInput
              type="time"
              name="inc_time"
              value={valores.inc_time}
              onChange={handleValorChange}
              id="timeInput"
            /><br />
          </div>
          <div className='gridFilter2'>
            <label>Location</label>
            <FilterInput
              type="text"
              name="location"
              value={valores.location}
              onChange={handleValorChange}
              id="genericWidthInput"
            /><br />
            <label>Incident</label>
            <FilterInput
              type="text"
              name="incident"
              value={valores.incident}
              onChange={handleValorChange}
              id="genericWidthInput"
            /><br />
          </div>
          <div className='gridFilter3'>
            <label>Category</label>
            <FilterInput
              type="text"
              name="category"
              value={valores.category}
              onChange={handleValorChange}
              id="genericWidthInput"
            /><br />
            <label>Notes</label>
            <FilterInput
              type="text"
              name="inc_notes"
              value={valores.inc_notes}
              onChange={handleValorChange}
            /><br />
          </div>
          <div className='gridFilter4'>
            <label>Victims</label>
            <FilterInput
              type="text"
              name="victms"
              value={valores.victms}
              onChange={handleValorChange}
            /><br />
            <label>Offenders</label>
            <FilterInput
              type="text"
              name="offenders"
              value={valores.offenders}
              onChange={handleValorChange}
            /><br />
          </div>
          <div className='gridFilter5'>
            {/* Calls updateItem function when the Confirm button is clicked */}
            <button className='bt_all' onClick={() => updateItem(valores.id, valores)} id='pro'>
              Confirm
            </button>
          </div>
        </div>
        <div className='filtersContent'>
          <div className='gridFilter1'>
            <label>Injured</label>
            <FilterInput
              type="text"
              name="injured"
              value={valores.injured}
              onChange={handleValorChange}
            /><br />
            <label>Deceased</label>
            <FilterInput
              type="text"
              name="deceased"
              value={valores.deceased}
              onChange={handleValorChange}
            /><br />
          </div>
          <div className='gridFilter2'>
            <label>Media</label>
            <FilterInput
              type="text"
              name="media"
              value={valores.media}
              onChange={handleValorChange}
            /><br />
            <label>Emergency</label>
            <FilterInput
              type="text"
              name="emergency"
              value={valores.emergency}
              onChange={handleValorChange}
            /><br />
          </div>
          <div className='gridFilter3'>
            <label>Zone</label>
            <FilterInput
              type="text"
              name="zone"
              value={valores.zone}
              onChange={handleValorChange}
            /><br />
            <label>Extra Notes</label>
            <FilterInput
              type="text"
              name="extra_notes"
              value={valores.extra_notes}
              onChange={handleValorChange}
            /><br />
          </div>
          <div className='gridFilter4'></div>
          <div className='gridFilter5'></div>
        </div>
      </div>
    </>
  );
}
