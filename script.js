var stage   = document.getElementById('stage');
var btn     = document.getElementById('btn');
var btnText = document.getElementById('btnText');
var msg     = document.getElementById('msg');
var counter = document.getElementById('counter');
var mainPage= document.getElementById('mainPage');
var station = document.getElementById('station');
var wipe    = document.getElementById('wipe');
var resetBtn= document.getElementById('resetBtn');

var tries = 0;
var busy  = false;
var moving= false;
var MAX   = 7;

var msgs = [
  'اوه. جا خالی داد.',
  'دکمه دوست ندارد گرفته شود.',
  'نزدیک بود.',
  'انگار از تو فراری است.',
  'کم مانده خسته شود.',
  'یک تلاش دیگر.',
  '<b>دیگر فرار نمی‌کند. بزنش.</b>'
];

function fa(n){ return n.toLocaleString('fa-IR'); }

function center(){
  btn.style.left = Math.max(12,(stage.clientWidth  - btn.offsetWidth )/2) + 'px';
  btn.style.top  = Math.max(12,(stage.clientHeight - btn.offsetHeight)/2) + 'px';
}
function clampInside(){
  var maxX = stage.clientWidth  - btn.offsetWidth  - 12;
  var maxY = stage.clientHeight - btn.offsetHeight - 12;
  var x = parseFloat(btn.style.left) || 0;
  var y = parseFloat(btn.style.top)  || 0;
  btn.style.left = Math.min(Math.max(x,12),Math.max(maxX,12)) + 'px';
  btn.style.top  = Math.min(Math.max(y,12),Math.max(maxY,12)) + 'px';
}

function dodge(){
  if(busy || tries >= MAX) return;
  tries++;
  var pad = 14;
  var maxX = stage.clientWidth  - btn.offsetWidth  - pad;
  var maxY = stage.clientHeight - btn.offsetHeight - pad;
  btn.style.left = (pad + Math.random() * Math.max(maxX - pad, 0)) + 'px';
  btn.style.top  = (pad + Math.random() * Math.max(maxY - pad, 0)) + 'px';
  msg.innerHTML = msgs[Math.min(tries - 1, msgs.length - 1)];
  counter.textContent = 'تلاش: ' + fa(tries);
  if(tries === 3) btnText.textContent = 'بگیرش';
  if(tries === 4) btn.classList.add('shrink');
  if(tries === 6) btnText.textContent = 'همین حالا';
  if(tries >= MAX){
    btn.classList.remove('shrink');
    btn.classList.add('tired');
    btnText.textContent = 'بزنش';
  }
}

stage.addEventListener('mousemove', function(e){
  if(busy || tries >= MAX || moving) return;
  var r = btn.getBoundingClientRect();
  var cx = r.left + r.width  / 2;
  var cy = r.top  + r.height / 2;
  var dist = Math.hypot(e.clientX - cx, e.clientY - cy);
  if(dist < 115){
    moving = true;
    dodge();
    setTimeout(function(){ moving = false; }, 240);
  }
});

btn.addEventListener('mouseenter', function(){ dodge(); });

btn.addEventListener('touchstart', function(e){
  if(tries < MAX && !busy){ e.preventDefault(); dodge(); }
}, {passive:false});

btn.addEventListener('click', function(){
  if(busy) return;
  busy = true;
  btnText.textContent = 'صبر کن…';
  wipe.classList.add('cover');
  setTimeout(function(){
    mainPage.style.display = 'none';
    station.hidden = false;
    window.scrollTo(0,0);
    wipe.classList.add('leave');
    setTimeout(function(){
      wipe.classList.remove('cover','leave');
      busy = false;
    }, 650);
  }, 620);
});

resetBtn.addEventListener('click', function(){
  if(busy) return;
  busy = true;
  wipe.classList.add('cover');
  setTimeout(function(){
    station.hidden = true;
    mainPage.style.display = '';
    tries = 0;
    btn.classList.remove('tired','shrink');
    btnText.textContent = 'کلیک کن';
    msg.innerHTML = 'دکمه همین است. ساده به نظر می‌رسد.';
    counter.textContent = 'تلاش: ۰';
    window.scrollTo(0,0);
    requestAnimationFrame(center);
    wipe.classList.add('leave');
    setTimeout(function(){
      wipe.classList.remove('cover','leave');
      busy = false;
    }, 650);
  }, 620);
});

window.addEventListener('resize', clampInside);
window.addEventListener('load', center);
center();