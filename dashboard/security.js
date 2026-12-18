const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function permission(name){
 try{if(!navigator.permissions?.query)return 'Not supported';const p=await navigator.permissions.query({name});return p.state;}catch{return 'Not supported';}
}
async function run(){
 $('run').disabled=true;$('overall').textContent='Running…';const rows=[];
 const add=(name,state,detail)=>rows.push({name,state,detail});
 add('HTTPS transport',location.protocol==='https:'?'PASS':'REVIEW',location.protocol==='https:'?'This page is loaded over HTTPS.':'Use the HTTPS Vercel deployment; avoid sending data over plain HTTP.');
 add('Secure browser context',window.isSecureContext?'PASS':'REVIEW',window.isSecureContext?'Browser reports a secure context.':'Some browser security APIs may be unavailable.');
 add('Geolocation permission (no prompt)',await permission('geolocation'),'Status only; this test does not request a location fix.');
 add('Camera permission (no prompt)',await permission('camera'),'Status only; camera is never opened.');
 add('Microphone permission (no prompt)',await permission('microphone'),'Status only; microphone is never opened.');
 add('Notification permission',('Notification' in window)?Notification.permission:'Not supported','No notification permission request is made.');
 add('Referrer policy',document.referrerPolicy||'Browser default','Review your hosting headers if you deploy custom pages.');
 add('Mixed content',location.protocol==='https:'?'PASS':'REVIEW','The dashboard should be served only over HTTPS; third-party resources should also use HTTPS.');
 try{const r=await fetch('https://ipwho.is/',{cache:'no-store'});const d=await r.json();if(d.success){$('ip').textContent=d.ip||'Unavailable';$('area').textContent=[d.city,d.region,d.country].filter(Boolean).join(', ')||'Unavailable';add('Public IP lookup','INFO','The geolocation provider sees the request IP. Location is approximate and can reflect a VPN or carrier gateway.');}else add('Public IP lookup','REVIEW','Provider did not return a successful result.');}catch{add('Public IP lookup','REVIEW','Could not reach the IP lookup provider.');}
 $('checks').innerHTML=rows.map(x=>'<div class="checkrow"><div><b>'+esc(x.name)+'</b><p>'+esc(x.detail)+'</p></div><span class="result '+x.state.toLowerCase().replace(/[^a-z]/g,'')+'">'+esc(x.state)+'</span></div>').join('');
 const pass=rows.filter(x=>x.state==='PASS').length,review=rows.filter(x=>x.state==='REVIEW').length;
 $('passed').textContent=pass;$('review').textContent=review;$('overall').textContent=review?'Review needed':'No issues found in available checks';$('when').textContent=new Date().toLocaleString();$('secure').textContent=window.isSecureContext?'Secure context':'Not secure';$('run').disabled=false;
}
$('run').addEventListener('click',run);run();
