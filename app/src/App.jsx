import { useEffect, useState } from "react";
import styled from "styled-components";
import SearchBar from "./component/SearchBar";
export const BASE_URL="http://localhost:9000";

const App = () => {
   
const[data,setdata]=useState([])
const[error,seterror]=useState(null)
const[filterdata,setfilterdata]=useState(null)

useEffect(()=>{
  
  fetch(BASE_URL).then(res=>res.json())
  .then(json=>{
    setdata(json)
    setfilterdata(json)})
  .catch(error=>{
    console.log("Error frtching data",error)
    seterror('data fetching')});
  

},[])
//console.log(data)
const filtervalue=(e)=>{
  const searchvalue= e.target.value.toLowerCase()

  if(searchvalue===""){
  setfilterdata(data)
  return;
}

const filtered=data.filter((item)=>item.name.toLowerCase().includes(searchvalue));
setfilterdata(filtered)

}

const breakfast=()=>{
  const filterbreakfast=data.filter((item)=>item.type.toLowerCase().includes("breakfast".toLowerCase()))
  setfilterdata(filterbreakfast)
}

const lunch=()=>{
  const filterlunch=data.filter((item)=>item.type.toLowerCase().includes("lunch".toLowerCase()))
  setfilterdata(filterlunch)
}

const dinner=()=>{
  const filterdinner=data.filter((item)=>item.type.toLowerCase().includes("dinner".toLowerCase()))
  setfilterdata(filterdinner)
}

const All=()=>{
  
  setfilterdata(data)
}




  return (
    <>
    <MainContainer>
      <TopContainer>
        <div className="logo">
          <img src="./public/Foody Zone.png" alt="food logo" />
        </div>
        <div className="search">
          <input type="text" placeholder="Search Food" onChange={filtervalue}/>
        </div>
      </TopContainer>
      <FilterContainer>
        <Button onClick={All}>All</Button>
        <Button onClick={breakfast}>Breakfast</Button>
        <Button onClick={lunch}>Lunch</Button>
        <Button onClick={dinner}>Dinner</Button>
      </FilterContainer>
      
     <SearchBar data={filterdata}/>
    </MainContainer>
    </>
  )

};

export default App;

const MainContainer=styled.div`
display:flex;
flex-direction:column;
height:100vh;
max-width:1200px;
margin:0 auto;

`
const TopContainer=styled.section`
min-height:140px;
display:flex;
justify-content:space-between;
padding:16px;
align-items:center;

.search{
input{
background-color:transparent;
border:1px solid red;
color:white;
border-radius:5px;
height:40px;
font-size:16px;
padding:0 10px;
}}
`
const FilterContainer=styled.section`
display:flex;
justify-content:center;
align-items:center;
gap:12px;
padding-bottom:20px;

`
 export const Button=styled.button`
background:#ff4343;
border-radius:5px;
padding:6px 12px;
border:none;
color:white;`



