const $=s=>document.querySelector(s)
$('.menu').onclick=e=>{
 const open=$('nav').classList.toggle('open')
 e.currentTarget.setAttribute('aria-expanded',open)
}
$('nav').onclick=()=>{$('nav').classList.remove('open');$('.menu').setAttribute('aria-expanded','false')}
$('.scan').onclick=()=>$('dialog').showModal()
$('.close').onclick=()=>$('dialog').close()
$('dialog').onclick=e=>{if(e.target===$('dialog'))e.target.close()}
document.querySelectorAll('.game').forEach((el,i)=>{
 const find=s=>el.querySelector(s), qs=rounds[+el.dataset.round][1], phone=find('.handset'), next=find('.advance')
 let n=0,score=0,locked=false
 const draw=()=>{
   locked=false
   el.classList.remove('answered')
   next.hidden=true
   const [q,a,c,why]=qs[n]
   find('.question').textContent=q
   find('.progress').textContent='Question '+(n+1)+' of 5'
   find('.feedback').textContent=''
   find('.answers').replaceChildren()
   if(phone){
     find('.meter').style.setProperty('--done',20*(n+1)+'%')
     find('.buttons').replaceChildren()
     find('.glass strong').textContent=q
   }
   a.forEach((v,j)=>{
     let b=document.createElement('button')
     b.innerHTML='<i>'+'ABCD'[j]+'</i><span>'+v+'</span>'
     find('.answers').append(b)
     const pick=()=>{
       if(locked)return
       locked=true
       if(j===c)score++
       el.classList.add('answered')
       ;[...find('.answers').children].forEach((x,k)=>{
         x.setAttribute('aria-disabled','true')
         if(k===c)x.classList.add('correct')
         else if(k===j)x.classList.add('wrong')
         if(phone)find('.buttons').children[k].classList.toggle('dim',k!==c)
       })
       find('.feedback').textContent=(j===c?'Correct! ':'It’s '+a[c]+'. ')+why
       next.textContent=n===4?'See score':'Next question →'
       next.hidden=false
       next.focus({preventScroll:true})
     }
     b.onclick=pick
     if(phone){
       let btn=document.createElement('button')
       btn.textContent=v;btn.tabIndex=-1;btn.onclick=pick
       find('.buttons').append(btn)
     }
   })
 }
 next.onclick=()=>{
   if(n===4){
     n++
     find('.question').textContent='You scored '+score+' out of 5!'
     find('.answers').replaceChildren()
     find('.feedback').innerHTML='Ready for a group game? <a href="'+$('.button').href+'">Get QuizCast for iPhone ↗</a>'
     if(phone){find('.glass strong').textContent=score+' / 5';find('.buttons').replaceChildren();find('.glass span').textContent='Round complete'}
     next.textContent='Play again'
     return
   }
   if(n===5){n=score=0;if(phone)find('.glass span').textContent='Choose your answer'}else n++
   draw()
   find('.answers button').focus({preventScroll:true})
 }
 draw()
 el.hidden=i!==0
})
const picks=document.querySelectorAll('.picks button')
picks.forEach((b,j)=>b.onclick=()=>{
 picks.forEach((p,k)=>p.setAttribute('aria-pressed',j===k))
 document.querySelectorAll('.game').forEach((e,k)=>e.hidden=k!==j)
})
if($('.print')){
 $('.print').onclick=()=>window.print()
 let old=[]
 window.onbeforeprint=()=>{old=[...document.querySelectorAll('details:not([open])')];old.forEach(e=>e.open=true)}
 window.onafterprint=()=>old.forEach(e=>e.open=false)
}
