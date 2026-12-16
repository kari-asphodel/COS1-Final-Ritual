import {initializeApp} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js';
import {getAuth,signInAnonymously,signInWithEmailAndPassword,onAuthStateChanged,signOut} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js';
import {getDatabase,ref,get,set,update,onValue,runTransaction,remove} from 'https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js';
import {config,hostUID} from './firebase-config.js';
const app=initializeApp(config),auth=getAuth(app),db=getDatabase(app);
const $=id=>document.getElementById(id), el=(parent,tag,text)=>{const n=document.createElement(tag);n.textContent=text;parent.append(n);return n}, button=(p,t,f)=>{const b=el(p,'button',t);b.onclick=()=>safe(f);return b}, safe=async f=>{try{$('status').textContent='';await f()}catch(e){$('status').textContent=e.message}}, roomRef=(code,path='')=>ref(db,`rooms/${code}${path?'/'+path:''}`);
export {auth,db,hostUID,$,el,button,safe,roomRef,signInAnonymously,signInWithEmailAndPassword,onAuthStateChanged,signOut,get,set,update,onValue,runTransaction,remove};
