import {element,appear} from '../dom.js';
import {copy} from '../messages.js';
export function createRepairScene() {
 const root=element('div','repair-scene');
 const editor=element('div','editor');editor.append(element('div','filebar',copy.repair.file));
 let field;
 copy.repair.rows.forEach((text,index)=>{
  const row=element('div','json-line');
  if(index===5) {field=row;row.classList.add('answer-field');}
  else row.textContent=text;
  editor.append(row);
 });
 const feedback=element('div','validation');
 const symbol=element('span','validation-icon');
 const title=element('strong',''); const path=element('code','field-path',copy.repair.path); const detail=element('p','');
 feedback.append(symbol,title,path,detail);root.append(editor,feedback);
 return {root,update(seconds,reduced){
  const repaired=seconds>=6;
  root.dataset.state=repaired?'valid':seconds>=2?'invalid':'checking';
  field.textContent=`  ${repaired?copy.repair.good:copy.repair.bad}`;
  title.textContent=repaired?copy.repair.valid:seconds>=2?copy.repair.error:copy.repair.check;
  detail.textContent=repaired?copy.repair.validDetail:copy.repair.detail;
  symbol.textContent=repaired?'✓':seconds>=2?'!':'…';
  appear(feedback,seconds/0.24,reduced,0);
 }};
}
