
document.addEventListener('DOMContentLoaded', function(){
  AOS.init({
    duration: 800,
    once: true,
    offset: 80
  });

  // Activate nav links on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.navbar .nav-link');
  function onScroll(){
    let scrollPos = window.scrollY + 120;
    sections.forEach(sec => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight){
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.navbar .nav-link[href="#${sec.id}"]`);
        if(active){ active.classList.add('active'); }
      }
    });
  }
  window.addEventListener('scroll', onScroll);
  onScroll();
});
