const story=document.getElementById('story');
const style=document.getElementById('style');
const language=document.getElementById('language');
const duration=document.getElementById('duration');
const result=document.getElementById('result');
const copy=document.getElementById('copy');
let project='';
document.getElementById('generate').addEventListener('click',()=>{
  const text=story.value.trim();
  if(!text){result.textContent='पहले अपनी कहानी लिखें।';copy.disabled=true;return;}
  const length=duration.value==='custom'?'कई सीन जोड़कर लंबा वीडियो':duration.value+' सेकंड';
  project=`Tiger AI Animation project\\n\\nकहानी: ${text}\\nस्टाइल: ${style.value}\\nभाषा: ${language.value}\\nलंबाई का लक्ष्य: ${length}\\n\\nअगला चरण: इस प्रोजेक्ट को AI video generation सेवा से जोड़ना।`;
  result.textContent=project;
  copy.disabled=false;
});
copy.addEventListener('click',async()=>{
  if(!project)return;
  try{await navigator.clipboard.writeText(project);copy.textContent='कॉपी हो गया ✓';}
  catch(e){result.textContent=project+'\\n\\nकॉपी नहीं हो पाया। टेक्स्ट को दबाकर चुनें और कॉपी करें।';}
});
if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));}
