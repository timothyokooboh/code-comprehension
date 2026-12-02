import './style.css';
import {copy} from './messages.js';
import {element,appear} from './dom.js';
import {createCodeScene} from './scenes/code.js';
import {createRepairScene} from './scenes/repair.js';
import {createSamplingScene} from './scenes/sampling.js';
const SCENE_SECONDS=12, TOTAL_SECONDS=36, WORD_ENTER_SECONDS=.24, CAPTION_EXIT_SECONDS=.24;
const factories=[createCodeScene,createRepairScene,createSamplingScene];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const byId=id=>document.getElementById(id);
const icons={play:'<path d="m7 4 14 8-14 8z"/>',pause:'<path d="M6 4h4v16H6zM14 4h4v16h-4z"/>',replay:'<path d="M3 10a9 9 0 1 1 1 7M3 4v6h6" fill="none" stroke="currentColor" stroke-width="1.8"/>'};
let seconds=0,playing=false,previousTime,frame,sceneIndex=-1,scene,captionIndex=-1,words=[];
const chapterButtons=[];
function setButton(id,label,icon){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','currentColor');svg.setAttribute('aria-hidden','true');svg.innerHTML=icons[icon];
 byId(id).replaceChildren(svg,document.createTextNode(label));
}
function captionAt(time){
 if(time<12)return {index:0,start:0,end:12};
 if(time<18)return {index:1,start:12,end:18};
 if(time<24)return {index:2,start:18,end:24};
 if(time<31)return {index:3,start:24,end:31};
 return {index:4,start:31,end:36};
}
function renderCaption(){
 const beat=captionAt(seconds),caption=byId('caption');
 if(captionIndex!==beat.index){
  captionIndex=beat.index;caption.replaceChildren();caption.setAttribute('aria-label',copy.captions[beat.index]);
  words=copy.captions[beat.index].split(' ').map(word=>{const span=element('span','word',word+' ');span.setAttribute('aria-hidden','true');caption.append(span);return span;});
 }
 const local=seconds-beat.start;
 let delay=0;
 words.forEach((word,index)=>{
  appear(word,(local-delay)/WORD_ENTER_SECONDS,reduced.matches);
  delay+=Math.max(.06,.105-index*.002);
 });
 if(reduced.matches)words.forEach(word=>{word.style.opacity=1;word.style.transform='none';});
 const exit=beat.index===4||reduced.matches?0:Math.max(0,(seconds-(beat.end-CAPTION_EXIT_SECONDS))/CAPTION_EXIT_SECONDS);
 caption.style.opacity=1-exit;caption.style.transform=`translateY(${-6*exit}px)`;
}
function render(){
 const index=Math.min(factories.length-1,Math.floor(seconds/SCENE_SECONDS));
 if(index!==sceneIndex){
  sceneIndex=index;scene=factories[index]();byId('stage').replaceChildren(scene.root);
  chapterButtons.forEach((button,i)=>button.setAttribute('aria-current',String(i===index)));
  const [path,start,end]=copy.sources[index];
  byId('source').textContent=`${copy.source}: ${path}:${start}–${end}`;
  byId('source').href=`https://github.com/timothyokooboh/code-comprehension/blob/62273254470987817939020b355dd6c9e36573d7/${path}#L${start}-L${end}`;
 }
 scene.update(seconds-index*SCENE_SECONDS,reduced.matches);renderCaption();
 byId('timeline').value=seconds;byId('time').textContent=`${Math.floor(seconds)} / ${TOTAL_SECONDS}s`;
}
function setPlaying(value){
 if(value&&seconds>=TOTAL_SECONDS)seconds=0;
 playing=value;previousTime=undefined;
 setButton('play',playing?copy.pause:copy.play,playing?'pause':'play');render();
}
function seek(value){seconds=value;previousTime=undefined;render();}
function tick(time){
 if(playing&&previousTime!==undefined){seconds=Math.min(TOTAL_SECONDS,seconds+(time-previousTime)/1000);if(seconds>=TOTAL_SECONDS)setPlaying(false);render();}
 previousTime=time;frame=requestAnimationFrame(tick);
}
function initialise(){
 document.title=copy.title;
 for(const id of ['title','brand','intro','note','essentials','summary'])byId(id).textContent=copy[id];
 copy.chapters.forEach((name,index)=>{const button=element('button','',name);button.addEventListener('click',()=>seek(index*SCENE_SECONDS));chapterButtons.push(button);byId('chapters').append(button);});
 setButton('replay',copy.replay,'replay');
 byId('play').addEventListener('click',()=>setPlaying(!playing));
 byId('replay').addEventListener('click',()=>{seek(0);setPlaying(true);});
 byId('timeline').setAttribute('aria-label',copy.timeline);
 byId('timeline').addEventListener('input',event=>seek(Number(event.target.value)));
 reduced.addEventListener('change',render);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)setPlaying(false);});
 window.addEventListener('pagehide',()=>cancelAnimationFrame(frame));
 setPlaying(false);frame=requestAnimationFrame(tick);
}
initialise();
