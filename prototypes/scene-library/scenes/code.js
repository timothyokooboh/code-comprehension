import {element} from '../dom.js';
import {copy} from '../messages.js';
export function createCodeScene() {
 const root=element('div','code-scene');
 const editor=element('div','editor');
 editor.append(element('div','filebar',copy.code.file));
 const lines=copy.code.lines.map((text,index)=>{
  const row=element('div','code-line');
  row.append(element('span','line-number',String(25+index)),element('code','',text));
  editor.append(row);return row;
 });
 const annotation=element('div','annotation');
 const step=element('span','step'); const description=element('p','');
 annotation.append(step,description);
 editor.append(element('div','source-note',copy.code.range));
 root.append(editor,annotation);
 return {root,update(seconds){
  const index=seconds<4?0:seconds<7?1:2;
  lines.forEach((line,i)=>line.classList.toggle('highlight',i===[0,1,3][index]));
  step.textContent=`0${index+1}`;description.textContent=copy.code.annotation[index];
 }};
}
