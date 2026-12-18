let map, marker, circle;
function initMap(){map=L.map('map').setView([23.8103,90.4125],5);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; OpenStreetMap contributors'}).addTo(map)}
function setText(id,value){document.getElementById(id).textContent=value??'—'}
async function detect(){
 const status=document.getElementById('status');status.textContent='Looking up…';
 try{
  const r=await fetch('https://ipwho.is/',{cache:'no-store'});const d=await r.json();
  if(!d.success) throw new Error(d.message||'IP lookup unavailable');
  const lat=Number(d.latitude),lon=Number(d.longitude);
  if(!Number.isFinite(lat)||!Number.isFinite(lon))throw new Error('No coordinates returned');
  setText('connection','Online');setText('region',[d.city,d.region,d.country].filter(Boolean).join(', '));
  setText('place',[d.city,d.region,d.country].filter(Boolean).join(', ')||'Approximate IP area');
  setText('ip',d.ip);setText('coords',lat.toFixed(4)+', '+lon.toFixed(4));
  setText('isp',[d.connection?.isp,d.connection?.org].filter(Boolean).join(' / '));
  setText('timezone',d.timezone?.id);setText('updated',new Date().toLocaleString());
  document.getElementById('maps').href=`https://www.google.com/maps?q=${lat},${lon}`;
  document.getElementById('maps').classList.remove('disabled');
  if(!map)initMap();map.setView([lat,lon],10);
  if(marker)map.removeLayer(marker);marker=L.marker([lat,lon]).addTo(map).bindPopup('Approximate IP-based location').openPopup();
  if(circle)map.removeLayer(circle);circle=L.circle([lat,lon],{radius:25000,color:'#397ee8',fillOpacity:.08}).addTo(map);
  status.textContent='Online · IP lookup complete';
 }catch(e){setText('connection','Unavailable');setText('place',e.message);status.textContent='Lookup unavailable';}
}
document.getElementById('refresh').addEventListener('click',detect);initMap();detect();setInterval(detect,60000);
