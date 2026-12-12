(() => {
 const dialog=document.getElementById('rv-dialog'), full=document.getElementById('rv-full');
 let last;
 document.querySelectorAll('.rv-photo').forEach(button=>button.addEventListener('click',()=>{
   last=button; full.src=button.dataset.image; full.alt=button.dataset.alt;
   if(typeof dialog.showModal==='function')dialog.showModal();else window.open(full.src,'_blank','noopener');
 }));
 document.getElementById('rv-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 dialog.addEventListener('close',()=>{full.removeAttribute('src');if(last)last.focus();});
})();
