
export const CartStorageManager=(userId)=>{
  const key=`cart_${userId}`;
  const getCart=()=>JSON.parse(localStorage.getItem(key)) || {};
  const saveCart=(cart)=>localStorage.setItem(key,JSON.stringify(cart))
  
  const addProduct=(title,price,image)=>{
    const cart=getCart();
    const item=cart[title] || {count:0,total:0,price};
    item.count += 1;
    item.total =item.count * item.price;
    cart[title]=item;
    saveCart(cart);
  };
  
  const removeProduct = (title) => {
  const cart = getCart();
  const item = cart[title];
  if (!item) return;

  item.count -= 1;
  item.total = item.count * item.price;

  if (item.count <= 0) {
    delete cart[title];
  } else {
    cart[title] = item;
  }

  saveCart(cart);
};
  
  const deleteProduct=(title)=>{
    const cart=getCart();
    delete cart[title];
    saveCart(cart);
  };
  
  const clearCart=()=>saveCart({});
  
  const getTotal=()=>{
    const cart=getCart();
    return Object.values(cart).reduce((acc,item)=>acc + item.total,0);
  };
  
  return {getCart, saveCart, addProduct, removeProduct, deleteProduct, clearCart, getTotal};
}