var WA="77784338839",S=SND;
window.ambient=function(A,out){/* steppe wind + low dombra-like drone */
 var n=A.createBufferSource();n.buffer=S.noiseBuf(5);n.loop=true;var f=A.createBiquadFilter();f.type="bandpass";f.frequency.value=500;f.Q.value=.8;var l=A.createOscillator(),lg=A.createGain();l.frequency.value=.07;lg.gain.value=300;l.connect(lg);lg.connect(f.frequency);var g=A.createGain();g.gain.value=.05;n.connect(f);f.connect(g);g.connect(out);n.start();l.start();
 var o=A.createOscillator(),og=A.createGain();o.type="sawtooth";o.frequency.value=73.4;var lp=A.createBiquadFilter();lp.type="lowpass";lp.frequency.value=300;og.gain.value=.018;o.connect(lp);lp.connect(og);og.connect(out);o.start()};
var tgt=$("#tgt"),kn=$("#knife"),ang=0,spd=1.6,stuck=[],left=7,score=0,busy=false,over=false;
(function spin(){if(!over){ang=(ang+spd)%360;if(Math.random()<.004)spd=-spd*(.8+Math.random()*.6);spd=Math.max(-3.2,Math.min(3.2,spd||1.4))}tgt.style.transform="rotate("+ang+"deg)";requestAnimationFrame(spin)})();
function place(){tgt.style.setProperty("--R",(tgt.offsetWidth/2)+"px");var g=$(".game").getBoundingClientRect(),t=tgt.getBoundingClientRect();kn.style.left=(g.width/2-7)+"px";kn.style.transform="translateY(0)"}
place();addEventListener("resize",place);
function thunk(){if(!S.on)return;S.tone(140,.12,"sine",.25);S.noise(.08,"lowpass",900,.3);S.tone(900,.04,"square",.03)}
function clang(){if(!S.on)return;[1800,2400,3100].forEach(function(f){S.tone(f,.5,"triangle",.07)})}
function throwK(){if(busy||over)return;busy=true;var g=$(".game").getBoundingClientRect(),t=tgt.getBoundingClientRect(),dist=(g.bottom-60-120)-(t.bottom)+8;
 kn.classList.add("fly");kn.style.transform="translateY("+(-dist)+"px)";S.noise(.12,"highpass",2500,.08);
 setTimeout(function(){var rel=((180-ang)%360+360)%360,hitK=stuck.some(function(a){var d=Math.abs(a-rel);return Math.min(d,360-d)<11});
  kn.classList.remove("fly");kn.style.transform="translateY(0)";
  if(hitK){clang();over=true;toast(T("Нож в нож! Приходи потренироваться 😅","Пышақ пышаққа тиді! Жаттығуға кел 😅"));$("#again").classList.add("on");busy=false;return}
  stuck.push(rel);var s=document.createElement("i");s.className="stuck";s.style.transform="rotate("+rel+"deg)";tgt.appendChild(s);thunk();tgt.classList.remove("hit");void tgt.offsetWidth;tgt.classList.add("hit");
  left--;score+=10;$("#left").textContent=left;$("#score").textContent=score;if(navigator.vibrate)navigator.vibrate(25);
  if(left==0){over=true;toast(T("7 из 7! У тебя талант — запишись к нам 🔪","7/7! Сенде талант бар — бізге жазыл 🔪"));[0,4,7,12].forEach(function(n,k){S.tone(392*Math.pow(2,n/12),.4,"triangle",.08,k*.1)});$("#again").classList.add("on")}busy=false},130)}
$(".game").addEventListener("pointerdown",function(e){if(e.target.closest(".again"))return;throwK()});
addEventListener("keydown",function(e){if(e.code=="Space"&&$(".game").getBoundingClientRect().top<innerHeight){e.preventDefault();throwK()}});
$("#again").onclick=function(){stuck=[];$$(".stuck").forEach(function(s){s.remove()});left=7;score=0;$("#left").textContent=7;$("#score").textContent=0;over=false;this.classList.remove("on")};
$$("#w button").forEach(function(b){b.onclick=function(){$$("#w button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");thunk()}});$("#d").valueAsDate=new Date();
$("#go").onclick=function(){book(WA,["Здравствуйте! Хочу записаться в KIPCHACK 🎯","Что: "+$("#w .on").dataset.v,"Человек: "+$("#n").value,"Дата: "+($("#d").value||"—")]);toast(T("Сообщение скопировано — открываю WhatsApp","Хабарлама көшірілді"))};
