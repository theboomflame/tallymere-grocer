
const list=document.querySelector('#catalogue');
if(list){
 const controls=document.querySelector('.filters');
 const items=[...list.querySelectorAll('[data-topic]')];
 const buttons=[...controls.querySelectorAll('[data-filter]')];
 const count=document.querySelector('#count');
 controls.hidden=false;
 buttons.forEach(button=>button.addEventListener('click',()=>{
  const selected=button.dataset.filter;
  buttons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  items.forEach(item=>{item.hidden=selected!=='All'&&item.dataset.topic!==selected;});
  const n=items.filter(item=>!item.hidden).length;
  count.textContent=n+' '+(n===1?'item':'items');
 }));
}

