import React from 'react';
import { ShoppingCart, Minus, Plus, Trash2, ArrowRight, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
export default function Cart() {
  const { lines, count, total, notice, setQuantity, remove, clear } = useCart();
  return <div className="shop-page"><span className="eyebrow">EZTECHMOVIE · COURSE PROTOTYPE</span>
    <h1>Your cart</h1><p className="shop-intro">Review purchases, update quantities, or remove items. All changes save automatically in this browser.</p>
    {notice && <div className="shop-notice" role="alert">{notice}</div>}
    {!lines.length ? <div className="cart-empty"><ShoppingCart size={42}/><h2>Your cart is empty</h2><p>Browse plans and merchandise to get started.</p><Link to="/subscriptions" className="shop-action">Browse products <ArrowRight size={17}/></Link></div> :
    <div className="cart-layout"><section className="cart-list" aria-label="Items in your cart">
      {lines.map(item => <article className="cart-row" key={item.id}><div className="cart-main"><span className="cart-type">{item.type}</span><h2>{item.name}</h2><p>${item.price.toFixed(2)} each</p></div>
        <div className="quantity-control" aria-label={`Quantity of ${item.name}`}>
        <button aria-label={`Decrease ${item.name} quantity`} onClick={()=>setQuantity(item.id,item.quantity-1)}><Minus size={15}/></button>
        <span aria-live="polite">{item.quantity}</span>
        <button disabled={item.type==='subscription' || item.quantity>=99} aria-label={`Increase ${item.name} quantity`} onClick={()=>setQuantity(item.id,item.quantity+1)}><Plus size={15}/></button></div>
        <strong className="line-total">${(item.price*item.quantity).toFixed(2)}</strong>
        <button className="remove-item" title={`Remove ${item.name}`} aria-label={`Remove ${item.name}`} onClick={()=>remove(item.id)}><Trash2 size={18}/></button></article>)}
      <button className="clear-cart" onClick={clear}><XCircle size={17}/> Clear cart</button></section>
      <aside className="cart-summary"><h2>Order summary</h2><div><span>Items ({count})</span><strong>${total.toFixed(2)}</strong></div><div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
      <p>Educational checkout: no actual payment is processed.</p><Link className="shop-action" to="/checkout">Proceed to checkout <ArrowRight size={17}/></Link></aside></div>}
  </div>;
}
