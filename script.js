// Screen navigation
function go(n){
  document.querySelectorAll('.screen').forEach(s=>{
    s.classList.remove('active');
  });
  document.getElementById('p'+n).classList.add('active');
}

// Flower petals falling
setInterval(()=>{
  const petal = document.createElement('div');
  petal.className = 'petals';
  petal.style.left = Math.random() * window.innerWidth + 'px';
  petal.style.fontSize = (15 + Math.random()*15)+'px';
  petal.innerText = '🌹';
  petal.style.animationDuration = (4 + Math.random()*3)+'s';
  document.body.appendChild(petal);
  setTimeout(()=>{petal.remove()},7000);
},400);
