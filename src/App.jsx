import React from 'react';
import { Routes,Route,Navigate } from 'react-router-dom';
import {Clapperboard,LogOut} from 'lucide-react';
import NavBar from './components/NavBar.jsx';
import StreamList from './pages/StreamList.jsx';
import Placeholder from './pages/Placeholder.jsx';
import Movies from './pages/Movies.jsx';
import Subscriptions from './pages/Subscriptions.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import Login from './pages/Login.jsx';
import {CartProvider} from './context/CartContext.jsx';
import {AuthProvider,useAuth} from './context/AuthContext.jsx';
function AppShell(){
 const {user,loading,signOut}=useAuth();
 if(loading)return <main className="loading-login">Checking account session…</main>;
 if(!user)return <Routes><Route path="/login" element={<Login/>}/><Route path="*" element={<Navigate to="/login" replace/>}/></Routes>;
 return <CartProvider><div className="shell"><header className="site-header"><div className="topbar"><div className="brand"><Clapperboard size={27}/><div><strong>StreamList</strong><span>by EZTechMovie</span></div></div><div className="account-menu"><span>{user.name}{user.provider==='demo'?' · DEMO':''}</span><button onClick={signOut}><LogOut size={16}/> Sign out</button></div></div><NavBar/></header>
 <main id="main"><Routes><Route path="/" element={<StreamList/>}/><Route path="/movies" element={<Movies/>}/><Route path="/subscriptions" element={<Subscriptions/>}/><Route path="/cart" element={<Cart/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="/about" element={<Placeholder/>}/><Route path="/login" element={<Navigate to="/" replace/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></main>
 <footer>© EZTechMovie · INT499 Capstone · Final classroom security prototype · No real payments</footer></div></CartProvider>;
}
export default function App(){return <AuthProvider><AppShell/></AuthProvider>;}
