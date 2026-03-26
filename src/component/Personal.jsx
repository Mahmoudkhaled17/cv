import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

export function Infio({per,allset}){
    const tex={
        display:"inlineblock",
        width:"70%",
        marginLeft:"100px",
        marginTop:"20px"
    }
    return(
        <Paper sx={{width:"70%","margin":"auto" ,marginTop:"100px",padding:"20px"}}>
            
            <Typography variant="h3" gutterBottom>Personal</Typography>
                  <TextField onChange={(e)=>per.name=e.target.value} style={{...tex}} id="outlined-basic" label="name" variant="outlined" />
                  <TextField onChange={(e)=>per.age=e.target.value} style={tex} id="outlined-basic" label="age" variant="outlined" />
                  <TextField onChange={(e)=>per.phone=e.target.value} style={tex} id="outlined-basic" label="phone" variant="outlined" />
                  <TextField onChange={(e)=>per.mail=e.target.value} style={tex} id="outlined-basic" label="mail" variant="outlined" />
                  <TextField onChange={(e)=>per.country=e.target.value} style={{...tex,marginBottom:"20px"}} id="outlined-basic" label="country" variant="outlined" />
                            <Button onClick={()=>allset((prev)=>({...prev,personal:per}))}style={{display:"block",margin:"auto"}} variant="contained">save</Button>


        </Paper>
    )
}