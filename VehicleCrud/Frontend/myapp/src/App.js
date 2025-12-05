
import './App.css';
import React,{useState,useEffect} from "react"
import axios from "axios"



function App() {
  //add ke liye
  const [form,setForm]=useState({name:"",price:"",model:"",regdate:""})//initial value kuch bhi nhi h

  const[vehicles,setVehicles]=useState([])

  //delete ke liye
  const[deleteId,setDeleteId]=useState("")

  //search ke liye
  const[search,setSearch]=useState("")

  //update ke liye
  const[updateId,setUpdateId]=useState("")

  function changeKaro(e){
    setForm({...form,[e.target.name]:e.target.value})//yha name me kuch bhi aa skata h like agar model aaya to uski value update ho jayegi ya price ya name ya regdate isiliye usko arr ki form me le rhe
  }

  function handleDelete(e){
    setDeleteId(e.target.value)//ye id ki value set kardega aur backend ko isase id mil jayega delete karne ke liye
  }

  function handleSearch(e){
    setSearch(e.target.value)
  }

  function handleUpdate(e){
    setUpdateId(e.target.value)
  }

  //ADD VEHICLE
  function addVehicle(){
    axios.post("http://localhost:9090/addvehicle",form)
    .then((res)=>{
      alert(res.data.message)
      getAllVehicle() //refresh list with latest records
      setForm({name:"",price:"",model:"",regdate:""}) //clear form
    })
    .catch((err)=>console.log(err))
  }
  

  //GET ALL VEHICLE
  function getAllVehicle(){
    axios.get("http://localhost:9090/getallvehicle")
    .then((res)=>{
      setVehicles(res.data)//data milne ke baad state update ho rha
    })
    .catch((err)=>console.log(err))
  }

  //Delete Vehicle
  function deleteVehicle(){
  axios.delete("http://localhost:9090/deletevehicle/"+deleteId)//yha deleteId hamne useState me define kiya h
  .then((res)=>{
    alert(res.data.message)
   getAllVehicle()
  })
  .catch((err)=>console.log(err))
  }

  //Search By name
  function SearchByName(){
    axios.get("http://localhost:9090/searchvehicle/"+search).then((res)=>{
      setVehicles(res.data)
    })
    .catch((err)=>console.log(err))
  }

  //Update Vehicle 
  function updateVehicle(){
    axios.put("http://localhost:9090/vehicleupdate/"+updateId,form).then((res)=>{
      alert(res.data.message)
        getAllVehicle() //refresh list after update
      
    })
    .catch((err)=>console.log(err))
  }

  useEffect(()=>{
    console.log("useEffect Called")
    getAllVehicle()
  },[])//page load hote hi bas ek bar chale aur getVehicles aa jay


  return (
    <div style={{ padding:20}}>
      
      
      <h2>Add Karo Vehicle</h2>

      <input name="name" placeholder="Name" value={form.name} onChange={changeKaro} />
      <br/><br/>

      <input name="price" placeholder="Price" value={form.price} onChange={changeKaro} />
      <br/><br/>

      <input name="model" placeholder="Model" value={form.model} onChange={changeKaro} />
      <br/><br/>

      <input name="regdate" placeholder="RegDate" value={form.regdate} onChange={changeKaro} />
      <br/><br/>

      <button onClick={addVehicle}>Add Vehicle</button>
     


      <h2>Get all Vehicle</h2>
      {vehicles.map((v)=>(
         <div key={v.id }>
          {v.id} | {v.name} | {v.price} | {v.model} | {v.regdate}
          </div>
      ))}



      <input placeholder="Id to delete" value={deleteId} onChange={handleDelete}/>
      <button onClick={deleteVehicle}>Delete By Id</button>


      <h2>Search Vehicle By name</h2>
      <input placeholder="Enter name to search" value={search} onChange={handleSearch}/>
      <button onClick={SearchByName}>Search By Name</button>


      <h3>Update Vehicle By Id</h3>
      <input placeholder="Enter id to update" value={updateId} onChange={handleUpdate}/>
      <br/><br/>

      <input name="name" placeholder="Name" value={form.name} onChange={changeKaro} />
      <br/><br/>

      <input name="price" placeholder="Price" value={form.price} onChange={changeKaro} />
      <br/><br/>

      <input name="model" placeholder="Model" value={form.model} onChange={changeKaro} />
      <br/><br/>

      <input name="regdate" placeholder="RegDate" value={form.regdate} onChange={changeKaro} />
      <br/><br/>

      <button onClick={updateVehicle}>Update Vehicle</button>






    
    </div>
  );
}

export default App;
