const sampleDialog=document.querySelector('#sample-dialog');document.querySelectorAll('[data-sample]').forEach(b=>b.addEventListener('click',()=>{document.querySelector('#sample-large').src=b.dataset.sample;sampleDialog.showModal()}));document.querySelector('.close-sample').addEventListener('click',()=>sampleDialog.close());sampleDialog.addEventListener('click',e=>{if(e.target===sampleDialog)sampleDialog.close()});

// Run decorative motion only while it is visible.
if ('IntersectionObserver' in window) {
 const observer=new IntersectionObserver(entries=>{for(const e of entries)e.target.classList.toggle('motion-visible',e.isIntersecting)},{rootMargin:'80px'});
 document.querySelectorAll('.samples-section,.featured').forEach(el=>observer.observe(el));
}
const sampleWindow=document.querySelector('.sample-window');
sampleWindow.addEventListener('pointerdown',()=>sampleWindow.classList.add('interacting'),{passive:true});
sampleWindow.addEventListener('pointerleave',()=>sampleWindow.classList.remove('interacting'),{passive:true});
sampleDialog.addEventListener('close',()=>sampleWindow.classList.remove('interacting'));
