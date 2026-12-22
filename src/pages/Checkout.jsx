import React,{useState} from 'react';
import {Link,Navigate} from 'react-router-dom';
import {CreditCard,LockKeyhole,ArrowLeft,CheckCircle2} from 'lucide-react';
import {useCart} from '../context/CartContext.jsx';
const STORAGE='eztechmovie-demo-card-v1';
// Course exercise: only accept documented dummy card numbers; save masked descriptor, never PAN or CVV.
const DUMMY_PANS=new Set(['4242424242424242','4111111111111111','5555555555554444']);
function formatNumber(input){return input.replace(/\D/g,'').slice(0,16).replace(/(.{4})(?=.)/g,'$1 ').trim();}
function luhn(input){let sum=0,swap=false;for(let i=input.length-1;i>=0;i--){let d=Number(input[i]);if(swap){d*=2;if(d>9)d-=9;}sum+=d;swap=!swap;}return sum%10===0;}
function loadSaved(){try{return JSON.parse(localStorage.getItem(STORAGE));}catch{return null;}}
export default function Checkout(){
 const {lines,total,clear}=useCart();const [holder,setHolder]=useState(''),[number,setNumber]=useState(''),[expiry,setExpiry]=useState(''),[cvv,setCvv]=useState('');
 const [saved,setSaved]=useState(loadSaved),[message,setMessage]=useState(''),[finished,setFinished]=useState(false);
 function submit(e){e.preventDefault();setMessage('');const digits=number.replace(/\D/g,'');
  if(!DUMMY_PANS.has(digits)||!luhn(digits)){setMessage('Only the example test card numbers are accepted. Do not enter a real card.');return;}
  if(!/^(0[1-9]|1[0-2])\/(\d{2})$/.test(expiry)){setMessage('Enter expiration as MM/YY.');return;}
  const [mm,yy]=expiry.split('/').map(Number);const today=new Date();if(2000+yy<today.getFullYear()||(2000+yy===today.getFullYear()&&mm<today.getMonth()+1)){setMessage('The test card expiration date has passed.');return;}
  if(!/^\d{3,4}$/.test(cvv)){setMessage('Use a 3 or 4 digit test security code.');return;}
  if(holder.trim().length<2){setMessage('Enter a test cardholder name.');return;}
  const descriptor={name:holder.trim().slice(0,75),last4:digits.slice(-4),expiry,brand:digits.startsWith('5')?'Mastercard Test':'Visa Test',demoOnly:true};
  try{localStorage.setItem(STORAGE,JSON.stringify(descriptor));setSaved(descriptor);}catch{setMessage('Browser storage is unavailable. The test card could not be saved.');return;}
  setNumber('');setCvv('');setMessage('Test payment details saved safely: only cardholder label, last four digits and expiration are stored.');
 }
 function finish(){setFinished(true);clear();}
 if(finished)return <section className="shop-page"><CheckCircle2 size={46} color="#a7a0ff"/><h1>Test checkout completed</h1><p className="shop-intro">This was a simulated order. No charge was made, and no payment was processed.</p><Link className="shop-action" to="/subscriptions">Return to catalog</Link></section>;
 if(!lines.length)return <Navigate to="/cart" replace/>;
 return <div className="shop-page"><span className="eyebrow">EZTECHMOVIE · TEST CHECKOUT</span><h1>Credit card management</h1>
 <p className="shop-intro">Demonstration only. Use the published dummy card below; do not enter real payment information.</p>
 <div className="sample-warning"><LockKeyhole size={18} style={{verticalAlign:'middle'}}/> For security, the full card number and CVV are never saved. This localStorage exercise saves only a masked test-card description. A real system requires a PCI-compliant hosted payment provider.</div>
 <div className="checkout-layout"><form className="checkout-form" onSubmit={submit} autoComplete="off"><h2><CreditCard size={20}/> Test payment method</h2>
 <label>Test cardholder name<input value={holder} onChange={e=>setHolder(e.target.value)} required maxLength={75} placeholder="Test Customer"/></label>
 <label>Card number (groups of four)<input value={number} onChange={e=>setNumber(formatNumber(e.target.value))} required inputMode="numeric" maxLength={19} placeholder="4242 4242 4242 4242" autoComplete="off"/></label>
 <div className="field-pair"><label>Expiration (MM/YY)<input value={expiry} onChange={e=>setExpiry(e.target.value.replace(/[^\d/]/g,'').slice(0,5))} placeholder="12/29" maxLength={5} required/></label>
 <label>Test CVV<input value={cvv} onChange={e=>setCvv(e.target.value.replace(/\D/g,'').slice(0,4))} placeholder="123" inputMode="numeric" maxLength={4} required type="password" autoComplete="off"/></label></div>
 <p className="test-number">Accepted dummy cards: <code>4242 4242 4242 4242</code>, <code>4111 1111 1111 1111</code>, or <code>5555 5555 5555 4444</code>.</p>
 <button type="submit" className="shop-action">Save masked test payment method</button>
 {message&&<p role="status" className="shop-notice">{message}</p>}
 {saved&&<div className="saved-card"><strong>Saved test card</strong><p>{saved.brand} ···· {saved.last4} · Expires {saved.expiry}</p><button type="button" onClick={()=>{localStorage.removeItem(STORAGE);setSaved(null);setMessage('Saved test card removed.');}}>Remove saved method</button></div>}
 </form><aside className="cart-summary"><h2>Order summary</h2>{lines.map(x=><p key={x.id}>{x.quantity} × {x.name}</p>)}<div className="summary-total"><span>Total</span><strong>${total.toFixed(2)}</strong></div>
 <button className="shop-action" disabled={!saved} onClick={finish}>Complete simulated order</button><p>No payment gateway is connected. This button demonstrates the checkout navigation only.</p><Link className="back-link" to="/cart"><ArrowLeft size={16}/> Return to cart</Link></aside></div></div>;
}
