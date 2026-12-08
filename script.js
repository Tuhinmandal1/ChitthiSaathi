document.documentElement.classList.add('js');
const stage=document.getElementById('stage'),steps=[...document.querySelectorAll('.step')],bar=document.getElementById('bar');
function fit(){
  const h=stage.clientHeight-8;
  stage.style.setProperty('--s',Math.min(1,h/540,(stage.clientWidth)/300));
}
function onScroll(){
  const small=matchMedia('(max-width:760px)').matches;
  const line=innerHeight*(small?0.78:0.5);
  let n=0;
  steps.forEach((s,i)=>{if(s.getBoundingClientRect().top<line)n=i});
  steps.forEach((s,i)=>s.classList.toggle('on',i===n));
  if(stage.dataset.step!==String(n+1)){stage.dataset.step=n+1;if(window.speechSynthesis)speechSynthesis.cancel()}
  const max=document.documentElement.scrollHeight-innerHeight;
  bar.style.transform='scaleX('+(max>0?scrollY/max:0)+')';
}
addEventListener('scroll',onScroll,{passive:true});
addEventListener('resize',()=>{fit();onScroll()});
fit();onScroll();
const rv=document.querySelectorAll('.rv');
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
  rv.forEach(e=>io.observe(e));
}else rv.forEach(e=>e.classList.add('in'));
const out=document.getElementById('out');
document.querySelectorAll('#chips button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('#chips button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  out.textContent=b.dataset.t;out.lang=b.lang;
  out.classList.remove('swap');void out.offsetWidth;out.classList.add('swap');
});
document.getElementById('say').onclick=()=>{
  const msg=document.getElementById('sayMsg');
  if(!window.speechSynthesis){msg.textContent='Voice is not available in this browser.';return}
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance('यह बिजली का बिल है। 18 दिसम्बर तक 1240 रुपये जमा करें, नहीं तो 50 रुपये ज़्यादा लगेंगे।');
  u.lang='hi-IN';u.rate=.9;
  u.onerror=e=>{if(e.error!=='canceled'&&e.error!=='interrupted')msg.textContent='Hindi voice is not available on this device.'};
  speechSynthesis.speak(u);
};
