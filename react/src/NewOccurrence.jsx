import { useEffect } from 'react';
// Local Components 
import FilterInput from './components/FilterInput';
import SaveButton from './components/SaveButton';
import useSaveButton from './hooks/useSaveButton';

export default function NewOccurrence({ setDados, setPage, valores, setValores, handleValorChange }) {
    const {handleSaveSubmit} = useSaveButton({setDados, setPage, valores, setValores});
    useEffect(() => {
        setValores({
            // Sets the initial values of the form's imputs as empty.
            date: "00/00/0000",
            inc_time: "--:--",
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
          })
    },[])
   
    return (
        <>
            <div className='menu'>
                <ul>
                    {/* 
                    It calls window.location.href = '/' for refreshing the table in Hp component
                    */}
                    <li>
                        <button className='bt' onClick={() => window.location.href = '/'}>List Occurrences</button>
                    </li>
                </ul>
            </div>
            <label className="labelTitle">CREATE A NEW OCCURRENCE</label>
            <br />
            <div className='contentDisplay'>
                <div className='filtersContent'>
                        <div className='gridFilter1'>
                            <label>Date</label>
                            <FilterInput
                                type="date"
                                name="date"
                                value={valores.date}
                                onChange={handleValorChange}
                                id="dateInput"
                                /><br/>
                            <label>Time</label>
                            <FilterInput
                                type="time"
                                step="60"
                                name="inc_time"
                                value={valores.inc_time}
                                onChange={handleValorChange}
                                id="timeInput"
                            /><br/>
                            <label>Location</label>
                            <FilterInput
                                type="text"
                                name="location"
                                value={valores.location}
                                onChange={handleValorChange}
                                placeholder="Enter Location"
                                id="genericWidthInput"
                            />
                        </div>
                        
                        <div className='gridFilter2'>
                            <label>Incident</label>
                            <FilterInput
                                type="text"
                                name="incident"
                                value={valores.incident}
                                onChange={handleValorChange}
                                placeholder="Enter Incident"
                                id="genericWidthInput"
                            /><br/>
                            <label>Categoria</label>
                            <FilterInput
                                type="text"
                                name="category"
                                value={valores.category}
                                onChange={handleValorChange}
                                placeholder="Enter Category"
                                id="genericWidthInput"
                            /><br/>
                            <label>Notes</label>
                            <FilterInput
                                type="text"
                                name="inc_notes"
                                value={valores.inc_notes}
                                onChange={handleValorChange}
                                placeholder="Enter Notes"
                            /><br/>
                        </div>
                        
                        <div className='gridFilter3'>
                            <label>Victms</label>
                            <FilterInput
                                type="text"
                                name="victms"
                                value={valores.victms}
                                onChange={handleValorChange}
                                placeholder="Enter Victms"
                                id="genericWidthInput"
                            /><br/>
                            <label>Offenders</label>
                            <FilterInput
                                type="text"
                                name="offenders"
                                value={valores.offenders}
                                onChange={handleValorChange}
                                placeholder="Enter Offenders"
                                id="genericWidthInput"
                            /><br/>
                            <label>Injured</label>
                            <FilterInput
                                type="text"
                                name="injured"
                                value={valores.injured}
                                onChange={handleValorChange}
                                placeholder="Enter Injured"
                            /><br/>
                            <label>Deceased</label>
                            <FilterInput
                                type="text"
                                name="deceased"
                                value={valores.deceased}
                                onChange={handleValorChange}
                                placeholder="Enter Deceased"
                            />
                        </div>
                        
                        <div className='gridFilter4'>
                            
                            <label>Media</label>
                            <FilterInput
                                type="text"
                                name="media"
                                value={valores.media}
                                onChange={handleValorChange}
                                placeholder="Enter Media"
                                id="genericWidthInput"
                            /><br/>
                            <label>Emergency</label>
                            <FilterInput
                                type="text"
                                name="emergency"
                                value={valores.emergency}
                                onChange={handleValorChange}
                                placeholder="Enter Emergency"
                                id="genericWidthInput"
                            /><br/>
                            <label>Zone</label>
                            <FilterInput
                                type="text"
                                name="zone"
                                value={valores.zone}
                                onChange={handleValorChange}
                                placeholder="Enter Zone"
                                id="genericWidthInput"
                            /><br/>
                            <label>Extra Notes</label>
                            <FilterInput
                                type="text"
                                name="extra_notes"
                                value={valores.extra_notes}
                                onChange={handleValorChange}
                                placeholder="Enter Notes"
                            />
                        </div>
                        {/* Button to save the occurrence */}
                        <div className='gridFilter5'>
                            <SaveButton onClick={handleSaveSubmit}  />
                        </div>
                </div>
            </div>       
        </>  
  );
}
