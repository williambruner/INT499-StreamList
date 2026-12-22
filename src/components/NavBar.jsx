import { NavLink } from 'react-router-dom';
import { Clapperboard, ListVideo, ShoppingCart, CircleHelp, Tags } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
const links = [
  { to: '/', label: 'StreamList', Icon: ListVideo, end: true },
  { to: '/movies', label: 'Movies', Icon: Clapperboard },
  { to: '/subscriptions', label: 'Subscriptions', Icon: Tags },
  { to: '/cart', label: 'Cart', Icon: ShoppingCart },
  { to: '/about', label: 'About', Icon: CircleHelp },
];
export default function NavBar() {
 const { count } = useCart();
 return <nav className="nav" aria-label="Main navigation">{links.map(({to,label,Icon,end}) =>
  <NavLink key={to} to={to} end={end} className={({isActive})=>`nav-link${isActive?' active':''}`}>
    <Icon aria-hidden="true" size={18}/><span>{label}</span>{label==='Cart'&&<span className="cart-count" aria-label={`${count} items`}>{count}</span>}
  </NavLink>)}</nav>;
}
