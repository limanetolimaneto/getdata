import { useState } from "react";
// Local Components 
import ButtonFilter from "./ButtonFilter";
import FilterInput from "./FilterInput";
// Custom hook that filters and sorts data based on dates
import useButton from "../hooks/useButton";

const Menu = ({setDados, restaurarDados, setPage, filter, setFilter, valores, handleValorChange}) =>{   
    // Constant used to sort items by date => asc=ascending / desc=descending
    const [sortOrder, setSortOrder] = useState('asc');
    // Const sends the input properties within the state of the 'valores' const to the useButton hook
    const { filtrar } = useButton({ valores, setDados, sortOrder, setSortOrder });
    return (
        <div className='menu'>
            <ul>
                <li>
                    {/* 
                       Button calls the restauraDados function to update the list without re-rendering 
                       the form filter fields, allowing the user to sort: 
                        1. By date - when clicking Search; 
                        2. By ID - when clicking List Occurrences
                        
                    */}
                    <button className='bt' onClick={() => restaurarDados()}>List Occurrences</button>
                </li>
                <li>
                    {/* 
                        Button changes the state of the 'page' constant, re-rendering the initial page to 
                        display the occurrence registration form.
                    */}
                    <button className='bt' onClick={() => setPage('cadastro')}>Create a New Occurrence</button>
                </li>
                <li>
                    {/* 
                       Button hides/shows the inputs for item filtering. 
                       The input properties are maintained in the state of the 'valores' constant.
                    */}
                    <button className="bt" onClick={() => setFilter(!filter)}>
                    {filter ? "Hide Filters" : "Filter Occurrences"}
                    </button>
                    <div className={`filters ${filter ? "show" : "hide"}`}>
                    <div className='filtersContent'>
                        <div className='gridFilter1'>
                            <FilterInput
                                type="date"
                                name="startDate"  
                                id="dateInput"
                                label="Start Date"
                                value={valores.startDate}  
                                onChange={handleValorChange} 
                            />
                            <FilterInput
                                type="date"
                                name="endDate"  
                                id="dateInput"
                                label="End Date"
                                value={valores.endDate}  
                                onChange={handleValorChange} 
                            />
                        </div>
                        <div className='gridFilter2'>
                            <FilterInput 
                                type="text"
                                name="location"
                                id="genericWidthInput" 
                                label="Location"
                                value={valores.location}
                                onChange={handleValorChange} 
                                placeholder='Enter Street'
                            />
                            <FilterInput 
                                type="text"
                                name="incident"
                                id="genericWidthInput" 
                                label="Incident"
                                value={valores.incident}
                                onChange={handleValorChange}
                                placeholder='Enter Incident' 
                            />
                            
                            
                        </div>
                        <div className='gridFilter3'>
                            <FilterInput 
                                type="text"
                                name="category"
                                id="genericWidthInput"
                                label="Category"
                                value={valores.category}
                                onChange={handleValorChange}
                                placeholder='Enter Category' 
                            />
                            <FilterInput 
                                type="text"
                                name="victms"
                                id="genericWidthInput"
                                label="Victms"
                                value={valores.victms}
                                onChange={handleValorChange} 
                                placeholder='Enter Victm'
                            />
                        </div>
                        <div className="gridFilter4">
                            <FilterInput 
                                type="text"
                                name="offenders"
                                id="genericWidthInput"
                                label="Offenders"
                                value={valores.offenders}
                                onChange={handleValorChange}
                                placeholder='Enter Offenders' 
                            />
                            <FilterInput 
                                type="text"
                                name="deceased"
                                id="genericWidthInput"
                                label="Deceased"
                                value={valores.deceased}
                                onChange={handleValorChange}
                                placeholder='Enter Deceased' 
                            />
                        </div>
                        <div className="gridFilter5">
                            {/* 
                                When calling the 'filtrar' constant, the properties of the 'valores' 
                                constant will still be empty. 
                                This allows the user to use the asc/desc functionality and, with the 
                                inputs still empty, list the items sorted by date.
                            */}
                            <ButtonFilter onClick={filtrar} btlabel={"Search"}/>
                            <div>
                                <input
                                    type="radio"
                                    name="sortOrder"
                                    value="desc"
                                    checked={sortOrder == 'desc'}
                                    onChange={() => setSortOrder('desc')}
                                />Desc
                                <input
                                    type="radio"
                                    name="sortOrder"
                                    value="asc"
                                    checked={sortOrder == 'asc'}
                                    onChange={() => setSortOrder('asc')}
                                /> Asc
                            </div>
                        </div>
                    </div>
                    </div>
                </li>
            </ul>
        </div>
    )
};
export default Menu;
