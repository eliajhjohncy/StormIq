const zoneNames = Array.from({length:12},(_,i)=>`Storm ${i+1}`);
let currentZone = 0;
const zoneNumber = document.querySelector('#zoneNumber');
const zoneTitle = document.querySelector('#zoneTitle');
const zoneDescription = document.querySelector('#zoneDescription');
const zoneCount = document.querySelector('#zoneCount');
const zoneLayer = document.querySelector('#zoneLayer');

function renderZone(){
  const n=currentZone+1, padded=String(n).padStart(2,'0');
  zoneNumber.textContent=padded;
  zoneTitle.textContent=zoneNames[currentZone];
  zoneDescription.textContent=`Review Storm ${n} on your uploaded season map and plan your next rotation.`;
  zoneCount.textContent=`${padded} / 12`;
  const cx=180+(currentZone*53)%640, cy=145+(currentZone*37)%350, r=Math.max(38,155-currentZone*7);
  zoneLayer.innerHTML=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="rgba(185,237,104,.08)" stroke="#b9ed68" stroke-width="3" stroke-dasharray="9 8"/><circle cx="${cx}" cy="${cy}" r="5" fill="#d7ff9a"/><path d="M ${cx-14} ${cy} H ${cx+14} M ${cx} ${cy-14} V ${cy+14}" stroke="#d7ff9a" stroke-width="2"/>`;
}
document.querySelector('#prevZone').addEventListener('click',()=>{currentZone=Math.max(0,currentZone-1);renderZone()});
document.querySelector('#nextZone').addEventListener('click',()=>{currentZone=Math.min(11,currentZone+1);renderZone()});

const mapUpload=document.querySelector('#mapUpload'), mapImage=document.querySelector('#mapImage'), mapPlaceholder=document.querySelector('#mapPlaceholder');
let mapUrl=null;
mapUpload.addEventListener('change',event=>{
  const file=event.target.files?.[0]; if(!file)return;
  if(!file.type.startsWith('image/')){
    mapUpload.value='';
    document.querySelector('#mapPlaceholder').innerHTML='<span class="crosshair">!</span><p>Unsupported file</p><small>Choose an image file to begin</small>';
    return;
  }
  mapPlaceholder.innerHTML='<span class="crosshair">＋</span><p>Season map workspace</p><small>Upload a map image to begin</small>';
  if(mapUrl)URL.revokeObjectURL(mapUrl);
  mapUrl=URL.createObjectURL(file);mapImage.src=mapUrl;mapImage.hidden=false;mapPlaceholder.hidden=true;
});
document.querySelector('#clearMap').addEventListener('click',()=>{
  if(mapUrl)URL.revokeObjectURL(mapUrl);mapUrl=null;mapImage.removeAttribute('src');mapImage.hidden=true;mapPlaceholder.hidden=false;mapUpload.value='';
});

function updatePlanner(){
  const current=Math.max(0,Number(document.querySelector('#currentPoints').value)||0);
  const target=Math.max(0,Number(document.querySelector('#targetPoints').value)||0);
  const games=Math.max(0,Math.floor(Number(document.querySelector('#gamesLeft').value)||0));
  const needed=Math.max(0,target-current);
  document.querySelector('#requiredAverage').textContent=games?((needed/games).toFixed(1)):(needed===0?'0.0':'—');
  document.querySelector('#plannerMessage').textContent=needed===0?'Target reached. Keep building your total.':games?`You need ${needed} more points across ${games} games.`:`You need ${needed} more points, but no games remain.`;
}
['currentPoints','targetPoints','gamesLeft','regionSelect'].forEach(id=>document.getElementById(id).addEventListener('input',updatePlanner));
renderZone();updatePlanner();
