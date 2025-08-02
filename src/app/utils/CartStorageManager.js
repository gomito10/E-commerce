
export const CartStorageManager=(userId)=>{
  const key=`cart_${userId}`;
  const getCart=()=>JSON.parse(localStorage.getItem(key)) || {};
  const saveCart=(cart)=>localStorage.setItem(key,JSON.stringify(cart))
  
  const addProduct=(title,price)=>{
    const cart=getCart();
    const item=cart[title] || {count:0,total:0};
    item.count += 1;
    item.total += price;
    cart[title]=item;
    saveCart(cart);
  };
  
  const removeProduct=(title,price)=>{
    const cart=getCart();
    if(!csrt[title]) return;
    cart[title].count=Math.max(cart[title].count -1, 1);
    cart[title].price=Math.max(cart[title].total - price, price);
    saveCart(cart);
  }
  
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