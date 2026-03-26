import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

export function Edu({ed,allset}){
    const tex={
        display:"inlineblock",
        width:"70%",
        marginLeft:"100px",
        marginTop:"20px"}

        
    return(
        <Paper sx={{width:"70%","margin":"auto" ,marginTop:"100px",padding:"20px"}}>
            <Typography variant="h3" gutterBottom>Education</Typography>
                              <TextField onChange={(e)=>ed.universty=e.target.value} style={{...tex}} id="outlined-basic" label="universty" variant="outlined" />
                              <TextField onChange={(e)=>ed.faculty=e.target.value} style={tex} id="outlined-basic" label="faculty" variant="outlined" />
                              <TextField onChange={(e)=>ed.department=e.target.value} style={tex} id="outlined-basic" label="Department" variant="outlined" />
                              <TextField onChange={(e)=>ed.start=e.target.value} style={{...tex,width:"30%"}} id="outlined-basic" label="begaining " variant="outlined" />
                              <TextField onChange={(e)=>ed.end=e.target.value} style={{...tex,width:"30%",marginBottom:"20px"}} id="outlined-basic" label="finish" variant="outlined" />
                            <Button onClick={()=>allset((prev)=>({...prev,education:ed}))}style={{display:"block",margin:"auto"}} variant="contained">save</Button>

        </Paper>

    )
}