import React,{createContext,useContext,useEffect,useState} from 'react';
const AuthContext=createContext(null);
export function AuthProvider({children}){
 const [user,setUser]=useState(null),[loading,setLoading]=useState(true),[config,setConfig]=useState({demoMode:false,googleClientId:''}),[error,setError]=useState('');
 async function request(path,body){
  const r=await fetch(path,{method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify(body||{})});
  const data=await r.json();
  if(!r.ok)throw Error(data.error||'Authentication unavailable');
  return data;
 }
 useEffect(()=>{
  Promise.all([fetch('/api/config',{credentials:'include'}).then(r=>r.json()),fetch('/api/session',{credentials:'include'}).then(r=>r.json())])
   .then(([settings,session])=>{setConfig(settings);setUser(session.user);})
   .catch(()=>setError('Authentication server unavailable. Run npm run server in a second terminal.'))
   .finally(()=>setLoading(false));
 },[]);
 async function signInGoogle(credential){setError('');try{const d=await request('/api/auth/google',{credential});setUser(d.user);}catch(e){setError(e.message);}}
 async function signInDemo(){setError('');try{const d=await request('/api/auth/demo',{});setUser(d.user);}catch(e){setError(e.message);}}
 async function signOut(){try{await request('/api/auth/logout',{});}finally{setUser(null);}}
 return <AuthContext.Provider value={{user,loading,config,error,signInGoogle,signInDemo,signOut}}>{children}</AuthContext.Provider>;
}
export function useAuth(){const a=useContext(AuthContext);if(!a)throw Error('AuthProvider missing');return a;}
