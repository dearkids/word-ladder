"use strict";
var $=function(i){return document.getElementById(i)};
var URL_BACK="https://dearkids.github.io/language.html",URL_HOME="https://dearkids.github.io/";
var LEVELS={easy:"🙂 Easy",medium:"😎 Medium",hard:"🦁 Hard"};
var KINDS={3:["3 letters","win"],4:["4 letters","wing"],5:["5 letters","swing"],6:["6 letters","swings"],all:["All","🎲"]};
var DKIND={4:["4 letters","boat"],5:["5 letters","beach"],all:["All","🎲"]};
var GROUPS={all:"All",one:'One<small>w<span class="v">i</span>n</small>',two:'Two together<small>b<span class="v">oa</span>t</small>'};
var PAIRS=["ai","ea","ee","oa","oo","oi","ou"];
var GAMES={
 grow:{t:"🐒 Climb up",easy:"2 letters to pick from",medium:"3 letters to pick from",hard:"Pick the letter, then find its place"},
 take:{t:"🎈 Climb down",easy:"You can see the new word",medium:"Picture and sound help you",hard:"Only listen"},
 "double":{t:"🏖️ Double Vowel",easy:"Add a vowel, or change the start",medium:"Change the start or the end",hard:"Change any letter, even a vowel"},
 line:{t:"🔢 Line up",easy:"3 words, one is done",medium:"Up to 4 words",hard:"The full ladder, and one word is a trick!"},
 listen:{t:"👂 Listen",easy:"2 words, very different",medium:"3 words from one ladder",hard:"4 words that are almost the same"},
 mix:{t:"🎲 Mix Quiz",easy:"All five games, easy",medium:"All five games, medium",hard:"All five games, hard"}
};
var TYPES=["grow","take","double","line","listen"];
/* letters children often confuse */
var NEAR={a:"oeu",b:"dph",c:"oke",d:"bqt",e:"iao",f:"tvl",g:"qjk",h:"nbk",i:"elj",j:"gyi",k:"hxc",l:"itr",m:"nw",n:"mhu",o:"auc",p:"qbd",q:"pgk",r:"nls",s:"zcx",t:"flk",u:"nov",v:"uwf",w:"vm",x:"ksz",y:"gvj",z:"sx"};

function store(k,v){k="dk-word-ladder-"+k;try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");localStorage.setItem(k,JSON.stringify(v))}catch(e){}return null}
function rnd(n){return Math.floor(Math.random()*n)}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=rnd(i+1),x=a[i];a[i]=a[j];a[j]=x}return a}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!==undefined)e.innerHTML=html;return e}
function btn(cls,html,fn,label){var b=el("button",cls,html);b.type="button";b.onclick=fn;if(label)b.setAttribute("aria-label",label);return b}
var S=Object.assign({level:"easy",kind:"4",dkind:"all",grp:"all",count:10,lm:"lad",lk:"4",lg:"ea"},store("set")||{});
if(!LEVELS[S.level])S.level="easy";if(!KINDS[S.kind])S.kind="4";if(!DKIND[S.dkind])S.dkind="all";if([10,20,30].indexOf(S.count)<0)S.count=10;
if(!GROUPS[S.grp])S.grp="all";if(!KINDS[S.lk]||S.lk==="all")S.lk="4";if(PAIRS.indexOf(S.lg)<0)S.lg="ea";if(S.lm!=="two")S.lm="lad";
function save(){store("set",S)}

/* ===== sound (the on/off switch is shared with the other English apps) ===== */
var sound=true;try{sound=localStorage.getItem("mykids-sound")!=="false"}catch(e){}
function drawSound(){$("snd").firstChild.textContent=sound?"🔊":"🔇"}
function setSound(v){sound=v;try{localStorage.setItem("mykids-sound",v)}catch(e){}if(!v)hush();drawSound()}
$("snd").onclick=function(){setSound(!sound)};
function hush(){try{speechSynthesis.cancel()}catch(e){}}
var voice=null;
function pickVoice(){try{var v=speechSynthesis.getVoices(),f=function(r){return v.filter(function(x){return r.test(x.lang)})[0]};voice=f(/en[-_]IN/i)||f(/en[-_]GB/i)||f(/^en/i)||null}catch(e){}}
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice}catch(e){}
function say(t,rate){if(!sound||!("speechSynthesis" in window))return;try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(t);if(voice)u.voice=voice;u.lang=voice?voice.lang:"en-IN";u.rate=rate||.8;speechSynthesis.speak(u)}catch(e){}}
/* a tap on a speaker button always turns the sound on */
function tapSay(t,rate){if(!sound)setSound(true);say(t,rate)}
var AC;
function beep(good){if(!sound)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();var t=AC.currentTime;(good?[523,659,784]:[220,180]).forEach(function(f){var o=AC.createOscillator(),g=AC.createGain();o.frequency.value=f;g.gain.setValueAtTime(.1,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.15);t+=.1})}catch(e){}}

/* ===== screens ===== */
var now="home",SCR=["home","setup","learn","quiz","done"],turn=0;
function show(id){turn++;hush();stopAll();SCR.forEach(function(s){$("s-"+s).classList.toggle("hidden",s!==id)});now=id;if(id==="home")drawHome();if(id==="setup")drawSetup()}
var depth=0;
function go(id){depth++;try{history.pushState({d:depth},"")}catch(e){}show(id)}
try{history.replaceState({d:0},"")}catch(e){}
addEventListener("popstate",function(e){
  var d=e.state&&e.state.d||0;if(d>depth){depth=d;history.go(-d);return} /* "forward" goes to the menu */
  depth=d;show(d===1&&(now==="quiz"||now==="done")?"setup":"home");
});
$("back").href=URL_BACK;$("home").href=URL_HOME;
$("back").onclick=function(e){if(now!=="home"){e.preventDefault();history.back()}};
$("home").onclick=function(e){if(now!=="home"){e.preventDefault();toHome()}};
function toHome(){if(depth>0){var d=depth;now="home";history.go(-d)}else show("home")}
[].forEach.call(document.querySelectorAll("[data-go]"),function(b){b.onclick=function(){var g=b.dataset.go;if(g==="learn"){go("learn");openLearn()}else{game=g;go("setup")}}});
function starsFor(p){return p>=.9?"⭐⭐⭐":p>=.6?"⭐⭐":"⭐"}
function drawHome(){[].forEach.call(document.querySelectorAll("[data-go] .stars"),function(s){var g=s.parentNode.dataset.go,b=0;["easy","medium","hard"].forEach(function(l){b=Math.max(b,store("best-"+g+"-"+l)||0)});s.textContent=b?starsFor(b):""})}

function seg(id,opts,cur,fn){var r=$(id);r.innerHTML="";opts.forEach(function(o){var b=btn("",o[1],function(){fn(o[0])});b.setAttribute("aria-pressed",o[0]===cur);r.appendChild(b)})}
function levelOpts(){return Object.keys(LEVELS).map(function(k){return[k,LEVELS[k]]})}
function kindOpts(K,ks){return ks.map(function(k){return[k,K[k][0].replace(" letters","")+"<small>"+K[k][1]+"</small>"]})}

/* ===== set up a game ===== */
var game="grow";
function kindNow(){return game==="line"&&S.kind==="3"?"4":S.kind}
function hasGrp(){return game!=="double"&&game!=="mix"&&kindNow()!=="3"}
function drawSetup(){
  $("suT").textContent=GAMES[game].t;
  var dbl=game==="double",K=dbl?DKIND:KINDS,ks=dbl?["4","5","all"]:game==="line"?["4","5","6","all"]:["3","4","5","6","all"];
  $("suKL").textContent=dbl?"How many letters?":"How many letters at the top?";
  $("suKind").style.setProperty("--c",ks.length);
  seg("suKind",kindOpts(K,ks),dbl?S.dkind:kindNow(),function(k){if(dbl)S.dkind=k;else S.kind=k;save();drawSetup()});
  $("suGB").classList.toggle("hidden",!hasGrp());
  seg("suGrp",Object.keys(GROUPS).map(function(g){return[g,GROUPS[g]]}),S.grp,function(g){S.grp=g;save();drawSetup()});
  seg("suLv",levelOpts(),S.level,function(l){S.level=l;save();drawSetup()});
  seg("suCnt",[[10,"10"],[20,"20"],[30,"30"]],S.count,function(c){S.count=c;save();drawSetup()});
  $("suNote").textContent=GAMES[game][S.level];
  var b=store("best-"+game+"-"+S.level);$("suBest").textContent=b?"Best on "+LEVELS[S.level]+": "+Math.round(b*100)+"%":"";
}
$("start").onclick=function(){go("quiz");startGame()};

/* ===== ladders ===== */
function pic(w){return BY[w]?BY[w].e:""}
/* ladders that reach this many letters, cut there */
function ladders(kind,grp){
  var seen={},out=[];
  LAD.forEach(function(l){
    if(kind!=="all"){var i=l.map(function(w){return w.length}).indexOf(+kind);if(i<1)return;l=l.slice(0,i+1)}
    var two=l.some(function(w){return pairAt(w)>=0});
    if((grp==="two"&&!two)||(grp==="one"&&two)||seen[l.join()])return;
    seen[l.join()]=1;out.push(l)});
  return out;
}
/* tiles for one word; "at" is the special letter, "how" is its style */
function tiles(w,at,how,empty){
  var p=pairAt(w),f=document.createDocumentFragment();
  w.split("").forEach(function(c,i){var x=i===at,v=p>=0&&(i===p||i===p+1);f.appendChild(el("span","t"+(v&&!(x&&empty)?" v":"")+(x?" "+how:""),x&&empty?"":c))});
  return f;
}
function fresh(l,i){return i?added(l[i-1],l[i])[0]:-1}

/* ===== learn ===== */
var LL=[],li=0,ri=0,timer=0,cur="";
function openLearn(){
  seg("lMode",[["lad","🪜 Ladders"],["two","🏖️ Double vowels"]],S.lm,function(m){S.lm=m;save();stopAll();openLearn()});
  var lad=S.lm==="lad";
  $("lGrp").style.setProperty("--c",lad?4:7);
  if(lad)seg("lGrp",kindOpts(KINDS,["3","4","5","6"]),S.lk,function(k){S.lk=k;save();stopAll();openLearn()});
  else seg("lGrp",PAIRS.map(function(p){return[p,p]}),S.lg,function(p){S.lg=p;save();stopAll();openLearn()});
  LL=lad?ladders(S.lk,"all"):DV.filter(function(w){return w.substr(pairAt(w),2)===S.lg}).sort(function(a,b){var p=pairAt(a),q=pairAt(b),x=a.slice(p)+" "+a,y=b.slice(q)+" "+b;return x<y?-1:1});
  li=0;ri=0;drawAll();drawLearn();
}
function drawLearn(){
  var c=$("lCard"),box=$("lFr");c.innerHTML="";box.innerHTML="";
  if(S.lm==="lad"){
    var l=LL[li],L=el("div","lad");
    l.forEach(function(w,i){
      var b=btn("rung","",function(){stopAll();ri=i;drawLearn();tapSay(pair(l[i-1],w),.7)},w);b.appendChild(tiles(w,fresh(l,i),"new"));
      if(pic(w))b.appendChild(el("span","rp",pic(w)));b.appendChild(el("span","rs","🔊"));if(i===ri)b.insertBefore(el("span","mk","🐒"),b.firstChild);
      b.setAttribute("aria-pressed",i===ri);L.appendChild(b)});
    c.appendChild(L);
    var t=ri?l[ri-1]+" + <b style=\"color:var(--ok)\">"+l[ri][fresh(l,ri)]+"</b> = "+l[ri]:"Tap a step to hear it";
    box.appendChild(el("div","tip",t+"<br>"+(li+1)+" / "+LL.length));return;
  }
  if(cur&&LL.indexOf(cur)<0||!cur)cur=LL[li];else li=LL.indexOf(cur);
  var w=cur,p=pairAt(w),r=el("div","picrow");
  r.appendChild(btn("say","🔊",function(){tapSay(w)},"Hear the word"));
  r.appendChild(el("div","pic pop",pic(w)||'<span class="v">'+w.substr(p,2)+"</span>"));
  r.appendChild(btn("say lt","🐢",function(){tapSay(w,.4)},"Hear it slowly"));c.appendChild(r);
  var d=el("div","word");w.split("").forEach(function(x,i){d.appendChild(el("div","sl"+(i===p||i===p+1?" v":""),x))});c.appendChild(d);
  var short=SHORT.filter(function(s){return added(s,w).length&&!alike(s,w)});
  c.appendChild(el("div","trail",short.length?short[0]+" ➜ "+w:"&nbsp;"));
  var f=DV.filter(function(x){return swapped(w,x)>=0&&!alike(w,x)}),g=DV.filter(function(x){return(added(w,x).length||added(x,w).length)&&!alike(w,x)});
  [["Change one letter",f,function(x){return swapped(w,x)}],["Add or take one letter",g,function(x){return x.length>w.length?added(w,x)[0]:-1}]].forEach(function(s){
    if(!s[1].length)return;box.appendChild(el("h2","",s[0]));var ch=el("div","chips");ch.style.marginBottom="8px";
    s[1].sort(function(a,b){return(pic(b)?1:0)-(pic(a)?1:0)}).slice(0,s[1]===f?8:4).forEach(function(x){var k=s[2](x);
      ch.appendChild(btn("",x.split("").map(function(y,i){return i===k?"<b>"+y+"</b>":y}).join(""),function(){stopAll();cur=x;drawLearn();tapSay(x)}))});box.appendChild(ch)});
  /* keep it on one screen */
  while(box.scrollHeight>box.clientHeight+1){var cs=[].slice.call(box.querySelectorAll(".chips")).sort(function(a,b){return b.children.length-a.children.length});if(!cs.length||cs[0].children.length<2)break;cs[0].removeChild(cs[0].lastChild)}
}
function step(d){li=(li+d+LL.length)%LL.length;ri=0;cur=LL[li];if(S.lm==="lad")cur="";drawLearn();say(S.lm==="lad"?LL[li][0]:cur)}
$("lPrev").onclick=function(){stopAll();step(-1)};$("lNext").onclick=function(){stopAll();step(1)};
function drawAll(){$("lAll").textContent=timer?"⏸ Stop":S.lm==="lad"?"▶ Climb":"▶ Play all"}
function stopAll(){if(timer){clearInterval(timer);timer=0;drawAll()}}
$("lAll").onclick=function(){
  if(timer){stopAll();hush();return}if(!sound)setSound(true);
  if(S.lm==="lad"){ri=0;drawLearn();say(LL[li][0]);timer=setInterval(function(){if(ri+1>=LL[li].length)return stopAll();ri++;drawLearn();say(LL[li][ri])},1700)}
  else{say(cur);timer=setInterval(function(){step(1)},2300)}
  drawAll();
};

/* ===== build the questions ===== */
/* climbs until there are n steps; a step is not asked twice while there are new ones */
function climbs(type,n){
  var L=ladders(type==="line"?kindNow():S.kind,hasGrp()?S.grp:"all"),out=[],used={},q=[],idle=0;
  while(out.length<n){
    if(!q.length){if(idle){used={}}q=shuffle(L);idle=1}
    var l=q.pop(),st=[];
    for(var i=1;i<l.length;i++)if(!used[l[i-1]+l[i]])st.push(i);
    if(!st.length)continue;idle=0;
    if(type==="take")st.reverse();
    st.forEach(function(i,k){used[l[i-1]+l[i]]=1;if(out.length<n)out.push({t:type,lad:l,i:type==="take"?i-1:i,o:l[type==="take"?i-1:i],first:k===0||st[k-1]!==(type==="take"?i+1:i-1)})});
  }
  return out;
}
/* cards in order: a different stretch of the ladder each time */
function lineUps(n){
  var L=ladders(kindNow(),hasGrp()?S.grp:"all").filter(function(l){return l.length>=3}),out=[],q=[];
  if(!L.length)L=ladders("5","all");
  while(out.length<n){
    if(!q.length)q=shuffle(L);
    var l=q.pop(),k=S.level==="easy"?3:S.level==="medium"?Math.min(l.length,3+rnd(2)):l.length,a=rnd(l.length-k+1),p=l.slice(a,a+k);
    var given=S.level==="easy"||(S.level==="medium"&&k===4)?rnd(k):-1,x={t:"line",lad:p,o:p[k-1],given:given,trick:""};
    if(S.level==="hard"){var j=rnd(k);x.trick=shuffle(WORDS).filter(function(w){return w.length===p[j].length&&!p.some(function(y){return alike(w,y)})&&!(j&&added(p[j-1],w).length)&&!(j<k-1&&added(w,p[j+1]).length)})[0]||""}
    out.push(x);
  }
  return out;
}
/* bat, boat, goat ... each word is one letter away from the last one */
function vowelWalks(n){
  var len=S.dkind,out=[],used={},last="",walk=[],tries=0;
  var okW=function(w){return pairAt(w)>=0&&(len==="all"||w.length==len)};
  var steps=function(a){return DV.filter(function(b){
    if(used[b]||!okW(b)||alike(a,b))return false;
    if(added(a,b).length)return true;
    var d=swapped(a,b);if(d<0||pairAt(a)<0)return false;
    var p=pairAt(b),v=d===p||d===p+1;
    return S.level==="hard"||(!v&&(d<p||S.level==="medium"));
  })};
  while(out.length<n){
    var nx=last&&walk.length<5?steps(last):[];
    if(!nx.length){
      /* start again, half the time from a short word (bat) */
      var st=shuffle(len!=="5"&&rnd(2)?SHORT:DV.concat(len==="4"?SHORT:[])).filter(function(w){return!used[w]&&(len==="all"||w.length<=len)&&steps(w).length});
      if(!st.length){if(++tries>3){used={};tries=0}continue}
      last=st[0];used[last]=1;walk=[last];nx=steps(last);
    }
    /* mostly swap: beach, teach, reach */
    var sw=nx.filter(function(b){return b.length===last.length});if(sw.length&&rnd(3))nx=sw;
    var b=shuffle(nx)[0];out.push({t:"double",from:last,o:b,walk:walk.slice(-3),first:walk.length===1});used[b]=1;walk.push(b);last=b;
  }
  return out;
}
function deal(list,n){var out=[];while(out.length<n){var b=shuffle(list);if(out.length&&b.length>1&&b[0]===out[out.length-1])b.push(b.shift());out=out.concat(b)}return out.slice(0,n)}
function build(type,n){
  if(type==="mix"){
    var q={};TYPES.forEach(function(t){q[t]=shuffle(build(t,Math.ceil(n/5)))});
    var out=[];for(var i=0;out.length<n;i++)shuffle(TYPES).forEach(function(t){if(out.length<n)out.push(Object.assign({},q[t][i],{first:true}))});
    return out;
  }
  if(type==="line")return lineUps(n);
  if(type==="double")return vowelWalks(n);
  if(type==="listen"){
    var by={};ladders(S.kind,hasGrp()?S.grp:"all").forEach(function(l){l.forEach(function(w){(by[w]=by[w]||[]).push(l)})});
    return deal(Object.keys(by),n).map(function(w){return{t:type,o:w,lad:shuffle(by[w])[0]}});
  }
  return climbs(type,n);
}
/* never build a rude word from the wrong letters */
var RUDE="ass,tit,tits,shit,crap,fart,hell,damn,cum,cock,dick,slut,piss,pee,poo,poop,bum,butt,boob,sex,arse,anal,rape,kill,dead,die,nude,porn,turd,hoe,pimp,fag,spic,coon,paki,chink,dyke,nig,drug,gun,beer,wine,wank,twat,cunt,suck,puke".split(",");
/* letters to pick from: put(x) is the word that letter would make */
function letters(right,put,o,level){
  var n={easy:2,medium:3,hard:4}[level],V="aeiou",isV=V.indexOf(right)>=0,all="abcdefghijklmnopqrstuvwxyz".split("");
  var ok=function(x){var w=put(x);return x!==right&&RUDE.indexOf(w)<0&&!alike(w,o)&&(level==="hard"||!BY[w])};
  var rank=function(x){return(level==="hard"&&BY[put(x)]?-3:0)+((V.indexOf(x)>=0)===isV?-1:1)+(level!=="easy"&&NEAR[right].indexOf(x)>=0?-1:0)};
  var L=shuffle(all.filter(ok)).sort(function(a,b){return rank(a)-rank(b)});
  return shuffle(L.slice(0,n-1).concat(right));
}
function places(from,x,o){ /* 3 places to drop the letter; only the right one makes the word */
  var good=added(from,o)[0],P=[];for(var i=0;i<=from.length;i++){var w=from.slice(0,i)+x+from.slice(i);if(w!==o&&RUDE.indexOf(w)<0)P.push(i)}
  return shuffle(P).slice(0,2).concat(good).sort(function(a,b){return a-b});
}
function wordChoices(q,level){
  var o=q.o,n={easy:2,medium:3,hard:4}[level],out=[o],put=function(w){if(out.length<n&&!out.some(function(y){return alike(w,y)}))out.push(w)};
  if(level==="easy")shuffle(q.lad).filter(function(w){return Math.abs(w.length-o.length)>1}).forEach(put);
  if(level==="medium")shuffle(q.lad).forEach(put);
  if(level==="hard")shuffle(WORDS.filter(function(w){return swapped(w,o)>=0||added(w,o).length||added(o,w).length})).forEach(put);
  shuffle(WORDS).filter(function(w){return w.length>=o.length-1&&w.length<=o.length+1&&(level!=="easy"||w[0]!==o[0])}).forEach(put);
  return shuffle(out);
}

/* ===== play ===== */
var G=null,Q=null;
function startGame(list){
  var L=list||build(game,S.count);
  G={list:L,i:0,res:[],missed:[],practice:!!list};show("quiz");nextQ();
}
function nextQ(){
  if(G.i>=G.list.length)return finish();
  turn++;var q=G.list[G.i],o=q.o,L=S.level;Q={q:q,o:o,t:q.t,clean:true,wrong:0,done:false,at:0,stage:0};
  seg("qLv",levelOpts(),S.level,function(l){if(l===S.level)return;S.level=l;save();startGame()});
  $("qN").textContent=(G.i+1)+"/"+G.list.length;drawProg();$("msg").textContent="";
  if(Q.t==="grow"){
    Q.from=q.lad[q.i-1];Q.spot=added(Q.from,o)[0];
    Q.ch=letters(o[Q.spot],function(x){return Q.from.slice(0,Q.spot)+x+Q.from.slice(Q.spot)},o,L);
  }
  if(Q.t==="take"){Q.from=q.lad[q.i+1];Q.ch=Q.from.split("")}
  if(Q.t==="double"){
    Q.from=q.from;Q.add=o.length>q.from.length;Q.spot=Q.add?added(q.from,o)[0]:swapped(q.from,o);
    Q.ch=letters(o[Q.spot],function(x){return o.slice(0,Q.spot)+x+o.slice(Q.spot+1)},o,L).filter(function(x){return Q.add||x!==q.from[Q.spot]});
  }
  if(Q.t==="line"){if(q.given===0)Q.at=1;Q.ch=shuffle(q.lad.filter(function(_,i){return i!==q.given}).concat(q.trick||[]))}
  if(Q.t==="listen")Q.ch=wordChoices(q,L);
  drawCard();drawOpts();
  say(ask());
}
var LINEUP="Line up the words. Start with the small one.";
/* the full sentence, said every time: the word we have, then the word to make */
function ask(){if(Q.t==="line"&&!Q.done)return LINEUP;return Q.from&&!Q.done?Q.from+". Make "+Q.o+".":Q.o}
function drawProg(){$("prog").innerHTML=G.list.map(function(_,i){return'<i class="'+(i<G.res.length?(G.res[i]?"ok":"miss"):i===G.i?"cur":"")+'"></i>'}).join("")}
function rung(L,o){ /* o: word, at, how, empty, bar, len, pic, mk, now */
  var r=el("div","rung"+(o.now?" now":""));
  if(o.bar)r.appendChild(el("span","bar"));
  else if(o.len)for(var i=0;i<o.len;i++)r.appendChild(el("span","t "+(o.now?"gap on":"dim")));
  else r.appendChild(tiles(o.word,o.at===undefined?-1:o.at,o.how,o.empty));
  if(o.mk)r.appendChild(el("span","mk "+(o.mk===1?"":o.mk),"🐒"));
  if(o.pic)r.appendChild(el("span","rp",o.pic));
  if(o.say){r.appendChild(btn("rs","🔊",null,"Hear "+(o.now?"what to make":o.word)));r.onclick=function(){hearStep(o.say)}}
  L.appendChild(r);
}
/* a tap on a step says the word before it, then its own word: "plan. plant." */
function pair(a,b){return(a?a+". ":"")+b+"."}
function hearStep(t){tapSay(t,.7);if(Q&&Q.done)later(3200)} /* wait for the child before moving on */
/* which letter is new or changed in b */
function changed(a,b){if(!a)return-1;return b.length>a.length?added(a,b)[0]:swapped(a,b)}
function drawCard(){
  var c=$("qCard"),q=Q.q,o=Q.o,L=S.level,d=Q.done,hard=L==="hard";c.innerHTML="";
  var txt={grow:Q.stage?"Where does "+(Q.t==="grow"?o[Q.spot]:"")+" go?":"Add one letter to climb up!",take:"Pop one letter to climb down!","double":Q.add?"Add one letter!":"Change one letter!",line:q.trick?"Small to tall. One word is a trick!":"Tap the words, small to tall!",listen:"Listen. Tap the word!"}[Q.t];
  if(Q.t==="take"&&L==="easy"&&!d)txt+='<small style="font-size:17px;color:var(--ink)">Make <b style="color:var(--pri)">'+o+"</b></small>";
  var h=el("div","head"),see=pic(o)&&(d||(Q.t!=="line"&&Q.t!=="listen"&&!(Q.t==="take"&&hard)));
  if(see)h.appendChild(el("div","pic",pic(o)));
  h.appendChild(el("div","ask",txt));
  h.appendChild(btn("say"+(see||Q.t==="line"?"":" pulse"),"🔊",function(){tapSay(ask())},"Hear it again"));
  c.appendChild(h);
  if(Q.t==="listen"){if(d){var w1=el("div","lad");rung(w1,{word:o,say:o});c.appendChild(w1)}return}
  var A=el("div","lad"),l=q.lad;
  if(Q.t==="grow")l.forEach(function(w,i){
    var g=fresh(l,i);
    if(i<q.i)rung(A,{word:w,at:g,how:"new",say:pair(l[i-1],w),pic:pic(w),mk:!d&&i===q.i-1?1:0});
    else if(i===q.i){
      if(d)rung(A,{word:w,at:g,how:"new",say:pair(l[i-1],w),pic:pic(w),mk:"up"});
      else if(hard)rung(A,{bar:1,now:1,say:ask()});
      else rung(A,{word:w,at:g,how:"gap on",empty:1,now:1,say:ask()});
    }else rung(A,{len:w.length,pic:i===l.length-1?"🍌":""});
  });
  /* the letter that was popped; never shown for the word we are on */
  function g2(i){return fresh(l,i)}
  if(Q.t==="take")l.forEach(function(w,i){
    if(i>q.i)rung(A,{word:w,at:d||i>q.i+1?g2(i):-1,how:"new",say:pair(l[i+1],w),pic:pic(w),mk:!d&&i===q.i+1?1:0});
    else if(i===q.i){if(d)rung(A,{word:w,say:pair(l[i+1],w),pic:pic(w),mk:"dn"});else rung(A,{len:w.length,now:1,say:ask()})}
    else rung(A,{len:w.length,pic:i===0?"🍌":""});
  });
  if(Q.t==="double"){
    q.walk.forEach(function(w,i){var last=i===q.walk.length-1,c2=last&&!d&&!Q.add;rung(A,{word:w,say:pair(q.walk[i-1],w),pic:pic(w),mk:last&&!d?1:0,at:c2?Q.spot:changed(q.walk[i-1],w),how:c2?"chg":"new"})});
    if(d)rung(A,{word:o,at:Q.spot,how:"new",say:pair(Q.from,o),pic:pic(o),mk:"up"});else rung(A,{word:o,at:Q.spot,how:"gap on",empty:1,now:1,say:ask()});
  }
  if(Q.t==="line")l.forEach(function(w,i){
    var has=function(j){return j>=0&&(d||j<Q.at||j===q.given)},b4=has(i-1);
    if(has(i))rung(A,{word:w,at:b4?fresh(l,i):-1,how:"new",say:pair(b4?l[i-1]:"",w),pic:pic(w),mk:(d?i===l.length-1:i===Q.at-1)?1:0});
    else if(L==="easy")rung(A,{len:w.length,now:i===Q.at});else rung(A,{bar:1,now:i===Q.at});
  });
  c.appendChild(A);
}
function drawOpts(){
  var box=$("opts"),n=Q.ch.length;box.innerHTML="";
  if(Q.stage){ /* find the place for the letter */
    box.className="opts put";Q.b=[];
    for(var i=0;i<=Q.from.length;i++){
      if(Q.pl.indexOf(i)>=0)(function(i){var b=btn("opt L",Q.o[Q.spot],function(){put(i,b)},"Put it at place "+(i+1));b.style.opacity=.75;b.x=i;box.appendChild(b);Q.b.push(b)})(i);
      if(i<Q.from.length)box.appendChild(el("span","fx",Q.from[i]));
    }
    return;
  }
  box.className="opts"+(Q.t==="take"?" bub":Q.t==="line"?" cards":Q.t==="listen"&&n===3?" three":"");
  Q.b=Q.ch.map(function(x,i){var W=Q.t==="listen",C=Q.t==="line",b=btn("opt "+(W?"W":C?"C":"L"),x,function(){tap(x,b,i)});b.x=x;b.i=i;box.appendChild(b);return b});
}
function isRight(x,i){
  if(Q.t==="take")return without(Q.from,i)===Q.o;
  if(Q.t==="line")return x===Q.q.lad[Q.at];
  return x===(Q.t==="listen"?Q.o:Q.o[Q.spot]);
}
function glow(){var b=Q.b.filter(function(b){return!b.classList.contains("used")&&(Q.stage?b.x===Q.spot:isRight(b.x,b.i))})[0];if(b)b.classList.add("hint")}
$("hint").onclick=function(){if(Q.done)return;Q.clean=false;glow();say(Q.t==="line"?Q.q.lad[Q.at]:ask(),.6)};
function oops(b,m,other){
  beep(false);b.classList.remove("no");void b.offsetWidth;b.classList.add("no");setTimeout(function(){b.classList.remove("no")},600);
  Q.clean=false;Q.wrong++;$("msg").textContent=m;say(other);if(Q.wrong>=2)glow();
}
function put(i,b){
  if(Q.done)return;var w=Q.from.slice(0,i)+Q.o[Q.spot]+Q.from.slice(i);
  if(w!==Q.o)return oops(b,"Not there. Listen again!",ask());
  b.classList.add("good");b.style.opacity=1;yes();
}
function tap(x,b,i){
  if(Q.done||b.classList.contains("used"))return;
  if(!isRight(x,i)){
    if(Q.t==="line")return oops(b,x===Q.q.trick?x+" is a trick word!":Q.at?"What comes after "+Q.q.lad[Q.at-1]+"?":"Find the smallest word!",x);
    var w=Q.t==="listen"?x:Q.t==="take"?without(Q.from,i):Q.o.slice(0,Q.spot)+x+Q.o.slice(Q.spot+1);
    if(Q.t==="grow"&&S.level==="hard"&&!BY[w])w="";
    var real=w&&BY[w];
    return oops(b,real?"That is "+w+". Try again!":"Try again!",(real?"That is "+w+". ":"")+(Q.from?ask():(real?"Find ":"")+Q.o));
  }
  Q.b.forEach(function(y){y.classList.remove("hint")});
  if(Q.t==="line"){
    b.classList.add("used");Q.at++;Q.wrong=0;if(Q.at===Q.q.given)Q.at++;
    $("msg").textContent="";if(Q.at<Q.q.lad.length){drawCard();say(x);beep(true);return}
  }else if(Q.t==="grow"&&S.level==="hard"){
    Q.stage=1;Q.wrong=0;Q.pl=places(Q.from,Q.o[Q.spot],Q.o);
    /* the same letter twice (soon): use the place that is shown */
    $("msg").textContent="Yes, "+x+"! Now find its place.";drawCard();drawOpts();say(ask());return;
  }else if(Q.t==="take"){b.textContent="💥"}
  else b.classList.add("good");
  yes();
}
function yes(){
  var q=Q.q,o=Q.o;Q.b.forEach(function(y){y.classList.remove("hint")});
  Q.done=true;G.res.push(Q.clean);if(!Q.clean&&!G.missed.some(function(m){return m.o===o&&m.t===q.t}))G.missed.push(q);
  var end=(Q.t==="grow"&&q.i===q.lad.length-1&&q.lad.length>2)||(Q.t==="take"&&q.i===0&&q.lad.length>2);
  $("msg").textContent=end?"🍌 Yum! You finished the ladder!":(Q.clean?"🎉 Yes! ":"👍 You did it! ")+(Q.t==="line"?q.lad.join(" ➜ "):Q.from?Q.from+" ➜ "+o:o);
  drawCard();drawProg();beep(true);
  var my=turn,long=Q.t==="line";setTimeout(function(){if(my===turn)say(long?q.lad.join(". "):o)},350);
  later(long?1400+q.lad.length*900:2000);
}
var nextT=0;
function later(ms){clearTimeout(nextT);var my=turn;nextT=setTimeout(function(){if(my===turn){G.i++;nextQ()}},ms)}
function finish(){
  var n=G.res.length,s=G.res.filter(Boolean).length,p=s/n;
  if(!G.practice){var k="best-"+game+"-"+S.level;store(k,Math.max(store(k)||0,p))}
  $("dS").textContent=starsFor(p);$("dN").textContent=s+" / "+n;$("dB").textContent=p>=.9?"Super climbing!":p>=.6?"Well done!":"Good try!";
  var m=G.missed;$("dM").classList.toggle("hidden",!m.length);$("dP").classList.toggle("hidden",!m.length);
  $("dL").innerHTML="";m.slice(0,8).forEach(function(q){$("dL").appendChild(btn("",q.o+(pic(q.o)?" "+pic(q.o):""),function(){tapSay(q.o)}))});
  show("done");if(p>=.6)party();say($("dB").textContent);
}
$("dP").onclick=function(){startGame(shuffle(G.missed).map(function(q){return Object.assign({},q,{first:true})}))};
$("dA").onclick=function(){startGame()};$("dH").onclick=toHome;
function party(){var h="",e=["⭐","🎉","🍌","🐒","🎈","☀️"];for(var i=0;i<22;i++)h+='<b style="left:'+rnd(94)+"%;animation-delay:"+(Math.random()*.4).toFixed(2)+'s">'+e[i%6]+"</b>";$("party").innerHTML=h;setTimeout(function(){$("party").innerHTML=""},2200)}
drawSound();drawHome();
