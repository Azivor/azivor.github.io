(()=>{
 const field=document.getElementById('request'),starters=[...document.querySelectorAll('[data-start]')];
 starters.forEach(button=>button.addEventListener('click',()=>{
  field.value=button.dataset.start;
  starters.forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
 }));
 document.querySelectorAll('[data-copy]').forEach(button=>{
  const label=button.textContent;let timer;
  button.setAttribute('aria-live','polite');
  button.addEventListener('click',async()=>{
   const source=document.getElementById(button.dataset.copy),text='value' in source?source.value:source.textContent;
   try{await navigator.clipboard.writeText(text);button.textContent='Copied'}
   catch{
    // Clipboard blocked: select the words so they can be copied by hand.
    if(source.select)source.select();else getSelection().selectAllChildren(source);
    button.textContent='Selected, now copy';
   }
   clearTimeout(timer);timer=setTimeout(()=>{button.textContent=label},2200);
  });
 });
})();
