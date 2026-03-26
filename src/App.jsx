
import {Infio} from "./component/Personal"
import Paper from '@mui/material/Paper';
import {Edu} from"./component/Education"
import { useState } from "react";


function App() {
  const ed={
    universty:"",
    faculty:""
    ,department:""
    ,start:"",
    end:""
  }
  const per={
    name:"",
    age:"",
    country:"",
    mail:"",
  }
  const[all,allset]=useState({personal:{},
  education:{}
  })


  return (
    <Paper>
    <h1 style={{textAlign:"center"}}>Your OWN CV creator</h1>
    <Infio per={per} allset={allset}/>
    <Edu ed={ed} allset={allset}/>  
     <Paper sx={{ width: "70%", margin: "auto", marginTop: "50px", padding: "20px" }}>
        <h2>CV Preview</h2>
        
        {/* Personal Information */}
        <div>
          <h3>Personal Information:</h3>
          <p><strong>Name:</strong> {all.personal.name}</p>
          <p><strong>Age:</strong> {all.personal.age}</p>
          <p><strong>Country:</strong> {all.personal.country}</p>
          <p><strong>Email:</strong> {all.personal.mail}</p>
        </div>

        {/* Education */}
        <div style={{ marginTop: "20px" }}>
          <h3>Education:</h3>
          <p><strong>University:</strong> {all.education.universty}</p>
          <p><strong>Faculty:</strong> {all.education.faculty}</p>
          <p><strong>Department:</strong> {all.education.department}</p>
          <p><strong>Period:</strong> {all.education.start} - {all.education.end}</p>
        </div>
      </Paper>
    </Paper>
  )
}

export default App
