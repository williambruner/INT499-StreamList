import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import crypto from 'node:crypto';
import { OAuth2Client } from 'google-auth-library';

const app = express();
const PORT = Number(process.env.API_PORT || 3001);
const CLIENT_ID = process.env.GOOGLE_CLIENT_ID || '';
const DEMO_MODE = process.env.DEMO_MODE === 'true';
const isProduction = process.env.NODE_ENV === 'production';
const sessions = new Map(); // Prototype only: sessions expire and disappear on server restart.
const googleClient = new OAuth2Client(CLIENT_ID);
app.use(express.json({limit:'12kb'}));
app.use(cookieParser());
app.use(cors({origin: /^http:\/\/(localhost|127\.0\.0\.1):\d+$/,credentials:true}));
app.use((req,res,next)=> { res.setHeader('Cache-Control','no-store'); next(); });
function issueSession(res, user) {
  const token = crypto.randomBytes(32).toString('hex');
  const expires = Date.now() + 1000*60*60*2;
  sessions.set(token, {user,expires});
  res.cookie('ez_session',token,{httpOnly:true,secure:isProduction,sameSite:'lax',maxAge:1000*60*60*2,path:'/'});
  res.json({user});
}
function getUser(req) {
  const s=sessions.get(req.cookies?.ez_session);
  if (!s) return null;
  if (s.expires < Date.now()) { sessions.delete(req.cookies.ez_session); return null; }
  return s.user;
}
app.get('/api/config',(req,res)=>res.json({googleClientId:CLIENT_ID,demoMode:DEMO_MODE}));
app.get('/api/session',(req,res)=>res.json({user:getUser(req)}));
app.post('/api/auth/google',async(req,res)=> {
  try {
    if (!CLIENT_ID) return res.status(503).json({error:'Google login is not configured.'});
    if (typeof req.body?.credential!=='string') return res.status(400).json({error:'Missing Google identity token.'});
    const ticket=await googleClient.verifyIdToken({idToken:req.body.credential,audience:CLIENT_ID});
    const payload=ticket.getPayload();
    if (!payload || !payload.email_verified) return res.status(401).json({error:'Google email was not verified.'});
    return issueSession(res,{id:payload.sub,name:payload.name||payload.email,email:payload.email,provider:'google'});
  } catch {return res.status(401).json({error:'Google identity verification failed.'});}
});
app.post('/api/auth/demo',(req,res)=> {
  if (!DEMO_MODE) return res.status(404).json({error:'Demo login is disabled.'});
  issueSession(res,{id:'demo-course-account',name:'EZTechMovie Demo User',email:'demo@eztechmovie.example',provider:'demo'});
});
app.post('/api/auth/logout',(req,res)=>{
  if(req.cookies?.ez_session) sessions.delete(req.cookies.ez_session);
  res.clearCookie('ez_session',{path:'/'});
  res.json({ok:true});
});
app.listen(PORT,()=>console.log(`EZTechMovie auth server running at http://localhost:${PORT}; demo mode ${DEMO_MODE?'ON':'OFF'}`));
