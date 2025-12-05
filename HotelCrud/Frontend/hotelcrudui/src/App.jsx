import { useState, useEffect } from 'react'
import './App.css'
import axios from 'axios';

function App() {
  const [hotel, setHotel] = useState([]);
  const [form, setForm] = useState({
    name: "", city: "", rating: 0.0
  });
    const [form1, setForm1] = useState({
    name: "", city: "", rating: 0.0
  });
  const [updateId, setUpdateId] = useState("");
  const [deleteId, setDeleteId] = useState("");

  function getHotels() {
    axios.get("http://localhost:8085/hotel")
      .then(function (res) {
        setHotel(res.data);
      }).catch(function (err) {
        console.log(err);
      });
  };

   function addHotel() {
    axios.post("http://localhost:8085/hotel",form)
      .then(function (res) {
        alert(JSON.stringify(res.data));
        getHotels();
        setForm({name: "", city: "", rating: 0.0});
      }).catch(function (err) {
        console.log(err);
      });
  };

   function updateHotel() {
    axios.put("http://localhost:8085/hotel/"+updateId,form1)
      .then(function (res) {
        alert(JSON.stringify(res.data));
        getHotels();
        setForm1({name: "", city: "", rating: 0.0});
        setUpdateId("");
      }).catch(function (err) {
        console.log(err);
      });
  };

  function deleteHotel() {
    axios.delete("http://localhost:8085/hotel/"+deleteId)
      .then(function (res) {
        alert(JSON.stringify(res.data));
        getHotels();
        setDeleteId("");
      }).catch(function (err) {
        console.log(err);
      });
  };

  function handlerChange(e){
    setForm({...form, [e.target.name]:e.target.value});
  }

    function handlerChange1(e){
    setForm1({...form1, [e.target.name]:e.target.value});
  }

  useEffect(function () {
    getHotels();
  }, []);

  return (
    <div>
      <h3>Display Hotels</h3>
      {
        hotel.map(function (h) {
          return (
            <div key={h.id}>
                | {h.id} | {h.name} | {h.city} | {h.rating} |
            </div>
          );
        })
      }


      <div>
          <h3>Add Hotel</h3>
          <input name='name' placeholder='Enter Name' value={form.name} onChange={handlerChange}/><br/>
          <input name='city' placeholder='Enter City' value={form.city} onChange={handlerChange}/><br/>
          <input name='rating' placeholder='Enter Rating' value={form.rating} onChange={handlerChange}/><br/>
          <button onClick={addHotel} style={{backgroundColor:"#63ee40ff", margin:"5px", padding:"5px 35px"}}>Add Hotel</button>
      </div>


       <div>
          <h3>Update Hotel</h3>
          <input placeholder='Enter Id' value={updateId} onChange={(e)=>setUpdateId(e.target.value)}/><br/>
          <input name='name' placeholder='Enter Name' value={form1.name} onChange={handlerChange1}/><br/>
          <input name='city' placeholder='Enter City' value={form1.city} onChange={handlerChange1}/><br/>
          <input name='rating' placeholder='Enter Rating' value={form1.rating} onChange={handlerChange1}/><br/>
          <button onClick={updateHotel} style={{backgroundColor:"#408beeff", margin:"5px", padding:"5px 35px"}}>Update Hotel</button>
      </div>


       <div>
          <h3>Delete Hotel</h3>
          <input placeholder='Enter Id' value={deleteId} onChange={(e)=>setDeleteId(e.target.value)}/><br/>
          <button onClick={deleteHotel} style={{backgroundColor:"#f1463aff", margin:"5px", padding:"5px 35px"}}>Delete Hotel</button>
      </div>


    </div>
  )
}

export default App
