export function element(tag, className, text) {
 const node = document.createElement(tag); node.className = className;
 if(text !== undefined) node.textContent = text;
 return node;
}
export const clamp = value => Math.min(1,Math.max(0,value));
export const ease = value => 1-(1-clamp(value))**3;
export function appear(node, progress, reduced, distance=8) {
 const amount=reduced?Number(progress>0):ease(progress);
 node.style.opacity=amount;
 node.style.transform=`translateY(${(1-amount)*(reduced?0:distance)}px)`;
}
