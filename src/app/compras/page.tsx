"use client"
import {useState, useEffect} from "react";
import {Button, Box, Typography, TextField, Card, CardContent, CardActions} from "@mui/material"
function Count({nombre,onSuma,onResta,onDelete}){
  const initial={
    name:nombre,
    count:localStorage.getItem(nombre).count || 0,
    price:localStorage.getItem(nombre).price || 0
  }
  const[count,setCount]=useState( initial.count|| 0);
  const[precio,setPrecio]=useState(initial.price);
  
  function handleSuma(){
    setCount(count+1)
    setPrecio(p=>p+1000)
    onSuma()
  }
  function handleResta(){
    if(count < 1){
      setCount(0);
      return
    }
    setCount(Number(count)-1);
    setPrecio(p=>p-1000)
    onResta()
  }
  function handleDelete(){
    setCount(0);
    setPrecio(0);
    onDelete(precio)
  }
  function handleAgregar(){
    localStorage.setItem(nombre,JSON.stringify(initial))
  }
  return(
      <>
        <Card sx={{width:"40%",height:"300px"}}>
          <CardContent sx={{height:"250px",textAlign:"center"}}>
            <Typography variant="h6" color="initial" sx={{textAlign:"center",lineHeight:"150px"}}>
              {nombre}
              {precio}
            </Typography>
            <Button variant="contained" color="error" size="small" onClick={()=>handleDelete(nombre)}>delete</Button>
            <Button variant="contained" color="warning" onClick={handleAgregar}>Agregar</Button>
          </CardContent>
          <CardActions>
            <Button variant="contained" color="success" onClick={handleSuma}>+</Button>
            <Typography variant="h6" color="initial">{count}</Typography>
            <Button variant="contained" color="success" onClick={()=>handleResta()}>-</Button>
          </CardActions>
        </Card>
      </>
    )
}
function Compras(){
  const[total,setTotal]=useState(0);
  function handleSuma(){
    setTotal(t=>t+1000);
  }
  function handleResta(){
    setTotal(t=>t-1000)
  }
  function handleDelete(price){
    setTotal(t=>t-price)
  }
    return(
        <>
         <Box className="flex flex-wrap">
          <Count nombre="Luis" onSuma={handleSuma} onResta={handleResta} onDelete={handleDelete}/>
          <Count nombre="Maru" onSuma={handleSuma} onResta={handleResta} onDelete={handleDelete}/>
          <Count nombre="Mili" onSuma={handleSuma} onResta={handleResta} onDelete={handleDelete}/>
          <Count nombre="León" onSuma={handleSuma} onResta={handleResta} onDelete={handleDelete}/>
          <Count nombre="Cielo" onSuma={handleSuma} onResta={handleResta} onDelete={handleDelete}/>
         </Box>
         <Typography variant="h2" color="initial">{total}</Typography>
        </>
    )
}
export default Compras;

