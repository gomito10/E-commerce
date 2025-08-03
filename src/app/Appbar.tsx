'use client'
import {CartStorageManager} from "./utils/CartStorageManager";
import {useState,useEffect,useContext} from 'react'
import {AppBar,Toolbar,Typography,IconButton,TextField,Box,Drawer,ListSubheader,List,ListItem,ListItemButton,ListItemText,ListItemSecondaryAction,Badge,Card,CardMedia,CardContent,CardActions,Button,Divider,Stack} from '@mui/material';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import MenuOutlinedIcon from '@mui/icons-material/MenuOutlined';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import Link from 'next/link'
import {useRouter} from 'next/navigation';
import {crearContexto} from './crearContexto';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import CloseIcon from '@mui/icons-material/Close';
function Aagregar({onSuma,onResta,miTotal,miProducto,userId}){
  const cartManager=CartStorageManager(userId);
  const stored=cartManager.getCart()[miProducto] || {count: 1,total: miTotal};
  const{precioTotal,setPrecioTotal}=useContext(crearContexto);
  const[count,setCount]=useState(stored.count)
  const[totales,setTotales]=useState(stored.total)
  function handleSuma(){
    setCount(c => c+1);
    setTotales(t => t + miTotal);
    cartManager.addProduct(miProducto,miTotal);
    onSuma();
  }
  function handleResta(){
    if(count > 1){
      setCount(c => c - 1);
      setTotales(t => t - miTotal);
      cartManager.removeProduct(miProducto);
      onResta();
    }
  }
  useEffect(()=>{
    cartManager.saveCart({
      ...cartManager.getCart(),
      [miProducto]: {count, total: totales}
    })
    
  },[count,totales])

  return(
      <>
        <Box className="flex gap-2">
        <Button variant="outlined" size="small" color="secondary" onClick={()=>handleSuma()}>+</Button>
         <Typography>{count}</Typography>
        <Button variant="outlined" color="success" onClick={()=>handleResta()} size="small">-</Button>
        <Typography variant="h5" className="font-extrabold">${Number(totales || 0).toFixed(2)}</Typography>
        </Box>
      </>
    )
}
function Appbar(){
  const {userId}=useContext(crearContexto);
  const cartManager= CartStorageManager(userId || "guest");
  const[search,setSearch]=useState("");
  //const[cart,setCart]=useState(0);
  //const{countCart,setCountCart,precioTotal,setPrecioTotal}=useContext(crearContexto)
  const[items,setItems]=useState({})
  const[open,setOpen]=useState(false);
  const router=useRouter();
  const categorias=["electronics","jewelery","men's clothing","women's clothing","Todos los productos"];
const[show,setShow]=useState(false);
const[total,setTotal]=useState(0);
function handleShow(){
  
  setShow(!show);
  
}
function handleCategory(cat){
  setOpen(!open);
  router.push(cat === "Todos los productos" ? "/" : `/categorias/${cat}`);
};
function handleSuma(title, price){
  cartManager.addProduct(title, price);
  setItems({...cartManager.getCart()});
}
function handleResta(title, price){
  cartManager.removeProduct(title, price);
  setItems({...cartManager.getCart()});
}

function handleClearCart(){
  cartManager.clearCart();
  setItems({});
  setOpen(false);
}
function handleDelete(title){
  cartManager.deleteProduct(title);
  setItems({...cartManager.getCart()});
}

function handleSearch(e){
  const q=e.target.value.toLowerCase();
  setSearch(q);
  const cat=categorias.find(c => c.startsWith(q));
  if(cat) router.push(`/categorias/${cat}`);
}

useEffect(()=>{
  const cart=cartManager.getCart();
  setItems(cart);
  setTotal(cartManager.getTotal());
},[userId]);

useEffect(()=>{
  setTotal(cartManager.getTotal())
},[items]);
  return(
    <>
      <AppBar position="fixed" sx={{backgroundColor:"white"}}>
        <Toolbar>
        <Box sx={{display:"flex",flexDirection:"column",width:"100%",m:1}}>
        <Box sx={{display:"flex",alignItems:"center",width:"100%"}}>
          <IconButton onClick={()=>setOpen(!open)}>
            <MenuOutlinedIcon/>
          </IconButton>
          <IconButton sx={{marginLeft:"auto"}} onClick={()=>router.push("/cuenta")}>
            <AccountCircleOutlinedIcon/>
          </IconButton>
          <Typography variant="body1" color="initial">Mi Cuenta</Typography>
          <IconButton>
            <Badge badgeContent={Object.keys(items).length} onClick={handleShow}>
            <ShoppingCartOutlinedIcon/>
            </Badge>
          </IconButton>
          </Box>
          <TextField variant="outlined" color="success" fullWidth onChange={handleSearch} value={search}/>
          </Box>
        </Toolbar>
      </AppBar>
      <Toolbar/>
      <Toolbar sx={{mt:2}}/>
            <Drawer open={open} onClose={()=>setOpen(!open)}
            PaperProps={{
              sx:{
                width:"75%"
              }
            }}
            >
        <List>
          <ListSubheader>Categorias</ListSubheader>
          {
          categorias.map((item,index)=>(
            <ListItem key={index}>
            <ListItemButton onClick={()=>handleCategory(item)}>
              <ListItemText secondary={item}/>
              <ListItemSecondaryAction>
                <IconButton>
                  <NavigateNextIcon/>
                </IconButton>
              </ListItemSecondaryAction>
            </ListItemButton>
            </ListItem>
            ))
            }
        </List>
      </Drawer>
      <Drawer open={show} onClose={()=>setShow(!show)}
      PaperProps={{
        sx:{
          width:"75%",
        }
      }}
      >
        <Box sx={{overflowY:"auto"}}>
          <Stack spacing={1} direction="row" justifyContent="space-between">
          <IconButton onClick={handleClearCart}>
            <DeleteOutlineIcon/>
            <Typography variant="body1" color="primary">Vaciar carrito</Typography>
          </IconButton>
          <IconButton edge="start" onClick={()=>setShow(!show)}>
            <CloseIcon/>
          </IconButton>
          </Stack>
          <Divider/>
        {
        Object.entries(items).length === 0 ? <Typography variant="h5" color="initial">No hay productos seleccionados</Typography> : Object.entries(items).map(([title, data])=>(
          <Card elevation={0} key={title} sx={{width:"100%",height:"250px"}}>
            <CardMedia 
            component="img"
            height="150px"
            image={data.image}
            sx={{
              width:"50%",
              height:"50%",
              objectFit:"contain",
              margin:"0 auto",
              float:"left"
            }}
            />
            <CardContent className="text-center">
              <Typography variant="body2" color="initial">{title}</Typography>
              <Typography variant="body1" sx={{fontWeight:"bold"}}>${data.price}</Typography>
              <DeleteOutlineIcon color="primary" onClick={()=>handleDelete(title)}/>
            </CardContent>
            <CardActions sx={{clear:"both"}}>
              <Aagregar onResta={()=>handleResta(title, data.price)} miTotal={data.price} miProducto={title} onSuma={()=>handleSuma(title, data.price)}
              userId={userId}
              />
            </CardActions>
            <Divider/>
          </Card>
        ))
        }
        <Typography variant="h5" className="text-white bg-violet-700 w-full">Total: {total.toFixed(2)}</Typography>
        </Box>
      </Drawer>

    </>
    )
}

export default Appbar;