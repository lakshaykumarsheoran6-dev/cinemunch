// Lightweight interactions for the demo site
document.addEventListener('DOMContentLoaded', ()=>{
  const topSub = document.getElementById('subscribeTop');
  if(topSub){
    topSub.addEventListener('click', ()=>{
      const email = prompt('Enter your email to subscribe to FinSight updates:');
      if(email && email.includes('@')) alert('Thanks — check your inbox for a welcome message.');
      else if(email) alert('Please enter a valid email.');
    })
  }

  // Tiny market data updater (demo)
  const upEls = document.querySelectorAll('.market-item .up');
  upEls.forEach(el=>el.style.opacity = 0.95);
});
