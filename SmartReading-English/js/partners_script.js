const menu = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');
function closeMenu(){nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');menu?.setAttribute('aria-label','展開導覽選單')}
menu?.addEventListener('click',()=>{if(menu.getAttribute('aria-expanded')==='true') closeMenu(); else {menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','收合導覽選單');nav.classList.add('open')}});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){closeMenu();menu.focus()}});
const skills={
 listen:{title:'聽故事，學發音',label:'Listening · 聽',body:'搭配有聲讀本邊讀邊聽，熟悉故事裡的英語發音、節奏和語調。孩子可依自己的步調反覆聆聽。',example:'Alice is an elephant.',note:'先聽懂故事中的英文句子，再試著跟著念。'},
 speak:{title:'開口朗讀，主題對話',label:'Speaking · 說',body:'孩子跟著讀本朗讀，獲得發音回饋，接著與 AI 小書人從讀本主題展開對話，練習用自己的英文表達。',example:'What can an elephant do with its nose?',note:'延伸提問示意：試著用自己的話回答。'},
 read:{title:'適性閱讀，理解內容',label:'Reading · 讀',body:'依孩子的閱讀程度推薦適合的書籍。完成聆聽與口說練習後，再進行閱讀理解測驗，檢視是否掌握故事重點。',example:'Who is Alice?',note:'閱讀理解提問示意：找出故事中的主角。'},
 write:{title:'運用句型，寫下想法',label:'Writing · 寫',body:'寫作小書人引導孩子認識讀本句型、練習造句並獲得回饋，將喜歡的故事與自己的想法轉化為英文。',example:'An elephant has a long nose. A rabbit has long ears.',note:'句型練習示意：試著用相同句型寫寫其他動物。'}
};
const dialog=document.querySelector('#skill-dialog');let lastFocus=null;
document.querySelectorAll('[data-skill]').forEach(b=>b.addEventListener('click',()=>{
 const s=skills[b.dataset.skill];if(!s||!dialog)return;lastFocus=b;
 const host=document.querySelector('#skill-dialog-content');host.replaceChildren();
 const label=document.createElement('p');label.className='english-label';label.textContent=s.label;
 const title=document.createElement('h2');title.id='skill-dialog-title';title.textContent=s.title;
 const body=document.createElement('p');body.textContent=s.body;
 const example=document.createElement('div');example.className='dialog-example';
 const eLabel=document.createElement('span');eLabel.textContent='以 Alice 的故事為例';
 const eng=document.createElement('strong');eng.lang='en';eng.textContent=s.example;
 const note=document.createElement('div');note.textContent=s.note;example.append(eLabel,eng,note);
 host.append(label,title,body,example);dialog.showModal();dialog.querySelector('.dialog-close').focus()
}));
dialog?.querySelectorAll('.dialog-close,.dialog-dismiss').forEach(b=>b.addEventListener('click',()=>dialog.close()));
dialog?.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog?.addEventListener('close',()=>lastFocus?.focus());
const steps=[
 ['診斷閱讀能力','透過 DCEC 自學診斷，掌握孩子的閱讀程度與起點。'],
 ['推薦適合讀本','依閱讀能力與孩子的興趣，推薦適合程度的英語讀本。'],
 ['聆聽與朗讀','先聽故事，跟著有聲讀本朗讀，練習發音與語調。'],
 ['輕鬆聊天','和 AI 小書人聊聊讀本的內容，練習開口說英文。'],
 ['閱讀與理解','完成聽、說練習後，透過讀後測驗檢視對故事內容的掌握程度。'],
 ['練習寫作','模仿讀本句型，試著以英文寫出自己的想法。'],
 ['查看閱讀紀錄','回顧閱讀歷程與學習表現，看見自己的進步。'],
 ['再次診斷','透過再次檢測，了解前後閱讀能力變化，規劃下一個學習起點。']
];
let activeStep=0;const stepNodes=[...document.querySelectorAll('[data-step]')];
function pickStep(i){if(!stepNodes.length||i<0||i>=steps.length)return;activeStep=i;stepNodes.forEach((b,j)=>{b.classList.toggle('selected',i===j);b.setAttribute('aria-pressed',String(i===j))});document.querySelector('#step-title').textContent=steps[i][0];document.querySelector('#step-text').textContent=steps[i][1];document.querySelector('#step-prev').disabled=i===0;document.querySelector('#step-next').disabled=i===steps.length-1}
stepNodes.forEach(b=>b.addEventListener('click',()=>pickStep(+b.dataset.step)));
document.querySelector('#step-prev')?.addEventListener('click',()=>pickStep(activeStep-1));
document.querySelector('#step-next')?.addEventListener('click',()=>pickStep(activeStep+1));

// 學生真心話：手動輪播，可用先前／下一則按鈕或分頁圓點切換。
document.querySelectorAll('[data-voice-carousel]').forEach(carousel=>{
 const slides=[...carousel.querySelectorAll('[data-voice-slide]')];
 const dots=[...carousel.querySelectorAll('[data-voice-goto]')];
 const pagination=carousel.querySelector('[data-voice-pagination]');
 const prev=carousel.querySelector('[data-voice-prev]');
 const next=carousel.querySelector('[data-voice-next]');
 const status=carousel.querySelector('[data-voice-status]');
 if(!slides.length||!prev||!next||!pagination)return;
 let active=0;
 function show(index,announce=true){
  active=(index+slides.length)%slides.length;
  slides.forEach((slide,i)=>{slide.hidden=i!==active});
  dots.forEach((dot,i)=>dot.setAttribute('aria-pressed',String(i===active)));
  if(announce&&status)status.textContent='第 '+(active+1)+' 則，共 '+slides.length+' 則：'+slides[active].querySelector('h3').textContent;
 }
 prev.hidden=next.hidden=pagination.hidden=false;
 prev.addEventListener('click',()=>show(active-1));
 next.addEventListener('click',()=>show(active+1));
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>show(i)));
 show(0,false);
});
