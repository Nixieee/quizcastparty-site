const rounds=[["Party mix",[["Which planet takes longer to spin once than to orbit the Sun?",["Mars","Venus","Jupiter","Mercury"],1,"Venus takes about 243 Earth days to spin once, but only 225 to orbit the Sun."],["Which fruit gives Earl Grey tea its distinctive scent?",["Lime","Grapefruit","Bergamot","Yuzu"],2,"The fragrant oil comes from the rind of the bergamot orange."],["What do you call a group of crows?",["A murder","A parliament","A pride","A school"],0,"A murder is the traditional collective noun. A parliament is often used for owls."],["Which city hosted the first modern Olympic Games in 1896?",["Paris","Rome","London","Athens"],3,"The first modern Games took place in Greece, where the ancient Games began."],["Which instrument has 88 keys in its standard modern form?",["Accordion","Piano","Harpsichord","Clarinet"],1,"Count 52 white keys and 36 black keys."]]],["Around the world",[["Which capital city straddles the River Liffey?",["Dublin","Cardiff","Edinburgh","Belfast"],0,"The Ha’penny Bridge joins the two sides of Dublin across the Liffey."],["Which of these countries uses one official time across its entire mainland?",["Canada","Brazil","China","Russia"],2,"Mainland China uses Beijing time across the country despite its vast width."],["Which sea would you cross sailing directly from Barcelona to Mallorca?",["North Sea","Mediterranean","Baltic Sea","Black Sea"],1,"Mallorca is the largest of the Balearic Islands, off Spain’s east coast."],["In which country would you find the ancient city of Petra?",["Egypt","Turkey","Lebanon","Jordan"],3,"Petra’s famous Treasury was carved into a sandstone cliff."],["In which city can you stand on the historic prime meridian at the Royal Observatory?",["London","Paris","Madrid","Lisbon"],0,"Greenwich is in London. Its Royal Observatory marks the historic prime meridian."]]],["Food and drink",[["Which nut goes into a traditional marzipan?",["Pistachio","Walnut","Almond","Hazelnut"],2,"Ground almonds and sugar make the soft paste used on cakes."],["What gives a classic risotto alla Milanese its golden colour?",["Turmeric","Saffron","Paprika","Mustard"],1,"Saffron threads are the dried stigmas of a crocus flower."],["In which country did the noodle dish phở originate?",["Japan","Malaysia","Thailand","Vietnam"],3,"This Vietnamese soup pairs aromatic broth with flat rice noodles."],["Which bean is used to make tofu?",["Soya bean","Kidney bean","Broad bean","Butter bean"],0,"Tofu is made by setting soya milk and pressing the curds."],["Which cheese is traditionally used in a Greek village salad?",["Halloumi","Feta","Ricotta","Mozzarella"],1,"A slab of feta often sits on top of the tomatoes and cucumber."]]],["Wild things",[["Which animal has three hearts and blue blood?",["Dolphin","Sea turtle","Shark","Octopus"],3,"Two hearts pump blood through its gills and the third supplies its body."],["Which of these mammals lays eggs?",["Platypus","Koala","Wombat","Otter"],0,"Platypuses and echidnas belong to the egg-laying mammals called monotremes."],["What kind of animal is a Komodo dragon?",["Snake","Lizard","Crocodile","Salamander"],1,"It is the largest living species of lizard."],["A narwhal’s long, spiral tusk is actually what?",["A horn","An antler","A tooth","A bone spur"],2,"It is an elongated tooth that grows through the upper lip."],["Which bird can fly backwards under its own power for a sustained period?",["Puffin","Kingfisher","Swift","Hummingbird"],3,"Its wings rotate at the shoulder, letting it hover and reverse."]]]];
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
