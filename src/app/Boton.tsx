"use client"
import { Button, Snackbar } from '@mui/material';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
const Boton = ({ nombre, producto, precio, userId }) => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const router=useRouter()
  const handleClick = () => {
    /*if (!userId) {
      setMessage('Usuario no identificado');
      setOpen(true);
      //router.push("/login")
      return;
    }*/

    const key = `cart-${userId}`;
    const existingCart = JSON.parse(localStorage.getItem(key)) || [];

    const alreadyExists = existingCart.some(item => item.id === producto.id);

    if (alreadyExists) {
      setMessage('Este producto ya está en el carrito');
    } else {
      const newItem = {
        id: producto.id,
        title: producto.title,
        price: precio,
        image: producto.image,
        quantity: 1
      };

      localStorage.setItem(key, JSON.stringify([...existingCart, newItem]));
      setMessage('Producto agregado al carrito');
    }

    setOpen(true);
  };

  return (
    <>
      <Button variant="contained" color="primary" onClick={handleClick} fullWidth>
        Agregar {JSON.parse(localStorage.getItem(localStorage.key(0))).title}
      </Button>
      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
        message={message}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </>
  );
};

export default Boton;