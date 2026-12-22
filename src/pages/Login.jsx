import React,{useEffect,useRef,useState} from 'react';
import {ShieldCheck,LogIn,Info} from 'lucide-react';
import {useAuth} from '../context/AuthContext.jsx';
export default function Login(){
 const {config,error,signInGoogle,signInDemo}=useAuth();
 const googleRef=useRef(null),[loadError,setLoadError]=useState('');
 useEffect(()=>{
  if(!config.googleClientId)return;
  let active=true;
  const initialize=()=>{
    if(!active||!window.google?.accounts?.id||!googleRef.current)return;
    window.google.accounts.id.initialize({client_id:config.googleClientId,callback:(response)=>signInGoogle(response.credential)});
    window.google.accounts.id.renderButton(googleRef.current,{theme:'outline',size:'large',width:300,text:'signin_with'});
  };
  if(window.google?.accounts?.id){initialize();return()=>{active=false;};}
  const script=document.createElement('script');script.src='https://accounts.google.com/gsi/client';script.async=true;script.defer=true;
  script.onload=initialize;script.onerror=()=>setLoadError('Could not load Google sign-in. Check your connection.');
  document.head.appendChild(script);
  return()=>{active=false;script.remove();};
 },[config.googleClientId]);
 return <div className="login-wrap"><section className="login-card">
  <ShieldCheck size={42} className="login-symbol"/><span className="eyebrow">EZTECHMOVIE · FINAL CAPSTONE</span>
  <h1>Secure account access</h1><p>Sign in before entering the EZTechMovie application. The Google option verifies your identity on the application server.</p>
  {config.googleClientId?<div ref={googleRef} className="google-area" aria-label="Google sign-in button"/>:<div className="login-helper"><Info size={17}/> Google sign-in requires a configured Google OAuth web client ID.</div>}
  {config.demoMode&&<div className="demo-area"><p><strong>Classroom demonstration mode</strong> — this is not Google authentication.</p><button className="shop-action" onClick={signInDemo}><LogIn size={18}/> Enter test application</button></div>}
  {(error||loadError)&&<p role="alert" className="shop-notice">{error||loadError}</p>}
  <p className="login-footnote">No real payments are processed. Never enter real card details in this classroom prototype.</p>
 </section></div>;
}
