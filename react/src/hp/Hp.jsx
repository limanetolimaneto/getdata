import axios from "axios";
import Menu from "../components/Menu";

export default function Hp({valores, setValores, dados, setDados, setPage, restaurarDados, filter, setFilter, handleValorChange}) {
    // Changes the state of the 'page' constant, re-rendering the displayed page 
    // and showing the occurrence editing form.
    function editItem(item) {
        setPage('edit');
        setValores(item);
    }

    // Deletes an item from db.json based on the selected item's ID.
    function deleteItem(id) {
        const novosDados = dados.filter(item => item.id !== id);
        axios.delete(`http://localhost:3000/dados/${id}`)
        .then(response => {
            console.log('Deleted item:', response.data);
        })
        .catch(error => {
            console.error('Error deleting item:', error);
        });
        // Updates the state of the 'dados' constant, triggering a re-render of the HP component.
        setDados(novosDados); 
    }

    return (
        <>
            <Menu 
                setDados={setDados} 
                restaurarDados={restaurarDados} 
                setPage={setPage} 
                filter={filter} 
                setFilter={setFilter} 
                valores={valores} 
                handleValorChange={handleValorChange} 
            />
            <label className="labelTitle">OCCURRENCE LIST</label>
            <br />
            <div className='contentDisplay'>
                {/* 
                    Displays data from db.json that is currently stored in the 'dados' state.
                */}
                <table className="fixed-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Location</th>
                            <th>Incident</th>
                            <th>Category</th>
                            <th>Notes</th>
                            <th>Victims</th>
                            <th>Offenders</th>
                            <th>Injured</th>
                            <th>Deceased</th>
                            <th>Media</th>
                            <th>Emergency</th>
                            <th>Extra Notes</th>
                            <th>Zone</th>
                            <th style={{backgroundColor:"orangered"}}></th>
                        </tr>
                    </thead>
                    <tbody>
                        {dados.map((item, index) => (
                            <tr key={index}>
                                <td>{item.id}</td>
                                <td>{item.date}</td>
                                <td>{item.inc_time}</td>
                                <td>{item.location}</td>
                                <td>{item.incident}</td>
                                <td>{item.category}</td>
                                <td>{item.inc_notes}</td>
                                <td>{item.victms}</td>
                                <td>{item.offenders}</td>
                                <td>{item.injured}</td>
                                <td>{item.deceased}</td>
                                <td>{item.media}</td>
                                <td>{item.emergency}</td>
                                <td>{item.extra_notes}</td>
                                <td>{item.zone}</td>
                                <td className="tablebt">
                                    <button className='btEdit' onClick={() => editItem(item)}>
                                        EDIT
                                    </button>
                                    <br /><br/>

                                    <button className='btDelete' onClick={() => deleteItem(item.id)}>
                                        DELETE
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}
