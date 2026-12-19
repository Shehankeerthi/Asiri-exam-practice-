/* Exam practice site. Questions live in quiz-data.js, model papers in paper-data.js */
var PAGES=25; /* number of images/question-page-XX.jpg files */
function esc(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

/* Quiz */
var QZ={st:'start',list:[],i:0,score:0,picked:-1,wrong:[]};
function qzPaper(k){return PAPERS[k].q.map(function(x){var b=typeof x[3]==='number'?QUIZ[x[3]]:null;return [b?b[0]:0,x[0],x[1],x[2],b?b[4]:0,typeof x[3]==='string'?x[3]:'']})}
function qzT(en,si){return document.documentElement.lang==='si'?si:en}
function qzShuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function qzSign(c){var it=QZ.list[QZ.i];if(it[5])return '<img class="qz-sign" src="'+esc(it[5])+'" alt="'+qzT('Picture for this question','මෙම ප්‍රශ්නයේ රූපය')+'" style="display:block;max-height:220px;width:auto">';if(!c)return '';var w=c[2]-c[0],h=c[3]-c[1],s=Math.min(1.6,220/h,300/w);return '<div class="qz-sign" role="img" aria-label="'+qzT('Picture for this question','මෙම ප්‍රශ්නයේ රූපය')+'" style="width:'+Math.round(w*s)+'px;height:'+Math.round(h*s)+'px;background-image:url(images/question-page-'+('0'+QZ.list[QZ.i][0]).slice(-2)+'.jpg);background-size:'+Math.round(680*s)+'px '+Math.round(960*s)+'px;background-position:-'+Math.round(c[0]*s)+'px -'+Math.round(c[1]*s)+'px"></div>'}
function renderQuiz(){
  var el=document.getElementById('quiz');if(!el)return;
  if(typeof QUIZ==='undefined'||typeof PAPERS==='undefined'){el.innerHTML='<p>'+qzT('Loading questions…','ප්‍රශ්න පූරණය වෙමින්…')+'</p>';return}
  var h='';
  if(QZ.st==='start'){
    h='<h3>'+qzT('Practice test','පුහුණු පරීක්ෂණය')+'</h3><p class="sub" style="margin:6px 0 0">'+qzT('Pick an answer for each question. You will see right away if it is correct.','එක් එක් ප්‍රශ්නයට පිළිතුරක් තෝරන්න. එය නිවැරදිද යන්න වහාම පෙනේ.')+'</p>'+
      '<div class="qz-start"><button class="btn" type="button" data-qz="start" data-n="20">'+qzT('Quick test – 20 questions','කෙටි පරීක්ෂණය – ප්‍රශ්න 20')+'</button><button class="btn ghost" type="button" data-qz="start" data-n="0">'+qzT('All questions','සියලුම ප්‍රශ්න')+' ('+QUIZ.length+')</button></div>'+
      '<h3 style="margin-top:28px">'+qzT('Model papers','ආදර්ශ ප්‍රශ්න පත්‍ර')+'</h3><p class="sub" style="margin:6px 0 0">'+qzT('Do a full exam paper, question by question, in the original order.','සම්පූර්ණ විභාග ප්‍රශ්න පත්‍රයක්, මුල් අනුපිළිවෙලින්ම කරන්න.')+'</p>'+
      '<div class="qz-start">'+PAPERS.map(function(p,k){return '<button class="btn amber" type="button" data-qz="paper" data-n="'+k+'">'+esc(qzT(p.n[0],p.n[1]))+' – '+p.q.length+' '+qzT('questions','ප්‍රශ්න')+'</button>'}).join('')+'</div>';
  }else if(QZ.st==='q'){
    var q=QZ.list[QZ.i],n=QZ.list.length,p=QZ.picked;
    h='<button class="btn ghost" type="button" data-qz="back" style="margin-bottom:14px;padding:8px 14px;font-size:.9em">← '+qzT('Back to exam practice','විභාග පුහුණුවට ආපසු')+'</button>'+
      '<div class="qz-top"><span>'+qzT('Question','ප්‍රශ්නය')+' '+(QZ.i+1)+' / '+n+'</span><span>'+qzT('Score','ලකුණු')+': '+QZ.score+'</span></div><div class="qz-bar"><i style="width:'+((QZ.i+(p>=0?1:0))/n*100)+'%"></i></div>'+
      '<p class="qz-q">'+esc(q[1])+'</p>'+qzSign(q[4])+'<div class="qz-opts">'+q[2].map(function(o,k){var c=p<0?'':(k===q[3]-1?' ok':(k===p?' bad':''));return '<button class="qz-opt'+c+'" type="button" data-qz="pick" data-k="'+k+'"'+(p>=0?' disabled':'')+'><b>'+(k+1)+'</b><span>'+esc(o)+'</span></button>'}).join('')+'</div>';
    if(p>=0){var ok=p===q[3]-1;h+='<p class="qz-fb '+(ok?'ok':'bad')+'">'+(ok?qzT('Correct!','නිවැරදියි!'):qzT('Not quite. The correct answer is ','වැරදියි. නිවැරදි පිළිතුර ')+q[3]+'.')+'</p><div class="qa"><button class="btn" type="button" data-qz="next">'+(QZ.i+1<n?qzT('Next question','ඊළඟ ප්‍රශ්නය'):qzT('See my score','ලකුණු බලන්න'))+'</button></div>'}
  }else{
    var n2=QZ.list.length,pc=Math.round(QZ.score/n2*100);
    h='<h3>'+qzT('Your score','ඔබේ ලකුණු')+'</h3><p class="qz-score">'+QZ.score+' / '+n2+'</p><p>'+(pc>=80?qzT('Great work – you are ready for the exam!','විශිෂ්ටයි – ඔබ විභාගයට සූදානම්!'):pc>=50?qzT('Good effort. Practise a little more.','හොඳ උත්සාහයක්. තව ටිකක් පුහුණු වන්න.'):qzT('Keep practising – you will get there.','දිගටම පුහුණු වන්න – ඔබට හැකියි.'))+'</p>'+
      '<div class="qa"><button class="btn" type="button" data-qz="again">'+qzT('Back to exam practice','විභාග පුහුණුවට ආපසු')+'</button></div>';
    if(QZ.wrong.length)h+='<h3 style="margin-top:26px">'+qzT('Questions to review','නැවත බැලිය යුතු ප්‍රශ්න')+'</h3><div class="qz-rev">'+QZ.wrong.map(function(q){return '<div><strong>'+esc(q[1])+'</strong><br>✔ '+esc(q[2][q[3]-1])+'</div>'}).join('')+'</div>';
  }
  el.innerHTML=h;
}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-qz]');if(!b)return;var a=b.getAttribute('data-qz');
  if(a==='start'){var n=+b.getAttribute('data-n');QZ.list=qzShuffle(QUIZ);if(n)QZ.list=QZ.list.slice(0,n);QZ.i=0;QZ.score=0;QZ.picked=-1;QZ.wrong=[];QZ.st='q'}
  else if(a==='paper'){QZ.list=qzPaper(+b.getAttribute('data-n'));QZ.i=0;QZ.score=0;QZ.picked=-1;QZ.wrong=[];QZ.st='q'}
  else if(a==='pick'&&QZ.picked<0){var q=QZ.list[QZ.i];QZ.picked=+b.getAttribute('data-k');if(QZ.picked===q[3]-1)QZ.score++;else QZ.wrong.push(q)}
  else if(a==='next'){QZ.picked=-1;if(++QZ.i>=QZ.list.length)QZ.st='done'}
  else if(a==='again'){QZ.st='start'}
  else if(a==='back'){if(QZ.i===0&&QZ.picked<0||confirm(qzT('Leave this test? Your progress will be lost.','මෙම පරීක්ෂණයෙන් ඉවත් වෙනවාද? ඔබේ ප්‍රගතිය නැති වේ.'))){QZ.st='start';QZ.picked=-1}else return}
  renderQuiz();var el=document.getElementById('quiz');if(a!=='pick'&&el)el.scrollIntoView({behavior:'smooth',block:'start'})});

/* Original question pages */
function renderBank(){
  var h='';
  for(var i=1;i<=PAGES;i++)h+='<figure class="qpage"><figcaption>'+qzT('Page ','පිටුව ')+i+' / '+PAGES+'</figcaption><img src="images/question-page-'+('0'+i).slice(-2)+'.jpg" width="680" height="960" alt="'+qzT('Question page ','ප්\u200dරශ්න පත්\u200dරයේ පිටුව ')+i+'" loading="lazy" tabindex="0" role="button"></figure>';
  document.getElementById('bank').innerHTML=h;
}

/* Language: elements with data-si hold the Sinhala text */
var langBtn=document.getElementById('lang');
function setLang(l){
  document.documentElement.lang=l;
  langBtn.textContent=l==='si'?'English':'සිංහල';
  document.querySelectorAll('[data-si]').forEach(function(el){
    if(!el.hasAttribute('data-en'))el.setAttribute('data-en',el.textContent);
    el.textContent=el.getAttribute(l==='si'?'data-si':'data-en');
  });
  document.title=qzT('Exam practice – Asiri Driving School','විභාග පුහුණුව – ආසිරි රියදුරු පාසල');
  renderQuiz();renderBank();
}
langBtn.addEventListener('click',function(){var l=document.documentElement.lang==='si'?'en':'si';setLang(l);try{localStorage.setItem('asiri-lang',l)}catch(e){}});
var saved='en';try{if(localStorage.getItem('asiri-lang')==='si')saved='si'}catch(e){}
setLang(saved);
document.getElementById('y').textContent=new Date().getFullYear();

/* Header shadow */
(function(){var h=document.querySelector('header');function sc(){h.classList.toggle('scrolled',scrollY>8)}addEventListener('scroll',sc,{passive:true});sc()})();

/* Image viewer */
(function(){var lb=document.createElement('div');lb.className='lb';lb.hidden=true;lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Image viewer');lb.innerHTML='<button type="button" aria-label="Close">&times;</button><img alt="">';document.body.appendChild(lb);
var im=lb.querySelector('img'),last=null;
function open(t){last=t;im.src=t.getAttribute('src');im.alt=t.getAttribute('alt')||'';lb.hidden=false;document.documentElement.style.overflow='hidden';lb.querySelector('button').focus()}
function close(){if(lb.hidden)return;lb.hidden=true;im.removeAttribute('src');document.documentElement.style.overflow='';if(last&&last.focus)last.focus()}
document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('#bank img');if(t&&!lb.contains(t)){open(t);return}if(!lb.hidden&&lb.contains(e.target))close()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){close();return}if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.matches&&e.target.matches('#bank img')){e.preventDefault();open(e.target)}});
})();
