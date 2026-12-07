import React from 'react';
import { ShoppingBag, Check, PackagePlus } from 'lucide-react';
import { catalog } from '../data/Data.js';
import { useCart } from '../context/CartContext.jsx';

function Section({ title, subtitle, items, add }) {
  return <section className="shop-section"><h2>{title}</h2><p className="shop-subtitle">{subtitle}</p>
    <div className="shop-grid">{items.map(item => <article className="shop-card" key={item.id}>
      <div className="product-image-box"><img className="product-image" src={item.image} alt={item.name} loading="lazy" onError={e => { e.currentTarget.style.display = 'none'; }} /></div>
      <h3>{item.name}</h3><p>{item.description}</p><div className="product-bottom"><strong>${item.price.toFixed(2)}</strong>
      <button type="button" className="shop-action" onClick={() => add(item)}><PackagePlus size={17}/> Add to cart</button></div>
    </article>)}</div>
  </section>;
}
export default function Subscriptions() {
  const { add, notice } = useCart();
  return <div className="shop-page"><span className="eyebrow">EZTECHMOVIE · COURSE PROTOTYPE</span>
    <h1>Subscriptions & accessories</h1>
    <p className="shop-intro">Select a subscription or add merchandise. A subscription can be added once; accessories support multiple quantities.</p>
    <p className="catalog-info">Catalog names, descriptions, and prices are from the course-provided <code>data.js</code> file. This is a classroom prototype; no purchase is processed.</p>
    {notice && <div className="shop-notice" role="alert">{notice}</div>}
    <Section title="Subscription plans" subtitle="Only one of each plan can be placed in your cart." items={catalog.filter(p=>p.type==='subscription')} add={add}/>
    <Section title="EZTech accessories" subtitle="Adjust merchandise quantities in the cart." items={catalog.filter(p=>p.type==='accessory')} add={add}/>
  </div>;
}
