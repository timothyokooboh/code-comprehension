import {element,ease} from '../dom.js';
import {copy} from '../messages.js';
const first=[1,4,7,10], next=[2,5,8,11];
const bankPosition=index=>({x:35+(index%4)*72,y:70+Math.floor(index/4)*65});
const sittingPosition=index=>({x:405+(index%2)*85,y:85+Math.floor(index/2)*80});
export function createSamplingScene() {
 const root=element('div','sampling-scene');
 const board=element('div','sampling-board');
 const bankLabel=element('div','bank-label',`${copy.sampling.bank} · ${copy.sampling.size}`);
 const tray=element('div','sitting-tray');
 const trayLabel=element('div','tray-label',copy.sampling.sitting);
 const count=element('small','tray-count',copy.sampling.count);
 tray.append(trayLabel,count);
 const cards=Array.from({length:12},(_,index)=>{
  const home=bankPosition(index);
  const original=element('div','question-original',copy.sampling.question(index+1));
  original.style.transform=`translate(${home.x}px,${home.y}px)`;
  board.append(original);
  const card=element('div','question-card',copy.sampling.question(index+1));
  board.append(card);return card;
 });
 const status=element('div','sampling-status');
 board.append(bankLabel,tray);root.append(board,status);
 return {root,update(seconds,reduced){
  const retake=seconds>=7;
  trayLabel.textContent=retake?copy.sampling.retake:copy.sampling.sitting;
  status.textContent=seconds>10?copy.sampling.retained:retake?copy.sampling.fresh:copy.sampling.initial;
  cards.forEach((card,index)=>{
   const id=index+1; const oldSlot=first.indexOf(id); const newSlot=next.indexOf(id);
   const home=bankPosition(index);
   let target=home,progress=0;
   if(oldSlot>=0){ target=sittingPosition(oldSlot); progress=ease((seconds-2-oldSlot*.07)/.65); if(retake)progress=1-ease((seconds-7)/.5); }
   if(newSlot>=0 && retake){ target=sittingPosition(newSlot); progress=ease((seconds-7.3-newSlot*.06)/.65); }
   if(reduced)progress=progress>.5?1:0;
   card.style.transform=`translate(${home.x+(target.x-home.x)*progress}px,${home.y+(target.y-home.y)*progress}px) rotate(${progress>0&&progress<1&&!reduced?(1-progress)*-4:0}deg)`;
   card.classList.toggle('selected',progress>.5);card.style.zIndex=progress>0?'2':'1';
  });
 }};
}
