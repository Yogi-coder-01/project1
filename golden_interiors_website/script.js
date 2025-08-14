// Premium slider with auto + manual controls
let current = 0;
let timer = null;

function goToSlide(n){
  const track = document.querySelector('.slide-track');
  const slides = document.querySelectorAll('.slide');
  if(!track || slides.length === 0) return;
  current = (n + slides.length) % slides.length;
  track.style.transform = `translateX(-${current * 100}%)`;
  document.querySelectorAll('.dot').forEach((d,i)=>{
    d.classList.toggle('active', i===current);
  });
}

function next(){ goToSlide(current + 1); }
function prev(){ goToSlide(current - 1); }

function autoplay(){
  clearInterval(timer);
  timer = setInterval(next, 4000);
}

document.addEventListener('DOMContentLoaded', ()=>{
  goToSlide(0);
  autoplay();
  // Pause on hover
  const hero = document.querySelector('.hero');
  if(hero){
    hero.addEventListener('mouseenter', ()=>clearInterval(timer));
    hero.addEventListener('mouseleave', autoplay);
  }
});
