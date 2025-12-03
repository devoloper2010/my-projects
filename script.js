// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  if(nav.style.display === 'flex'){
    nav.style.display = '';
  } else {
    nav.style.display = 'flex';
    nav.style.flexDirection = 'column';
    nav.style.gap = '10px';
  }
});

// Smooth scroll for header links
document.querySelectorAll('.nav a, .brand, .btn').forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if(href && href.startsWith('#')){
      e.preventDefault();
      const target = document.querySelector(href);
      if(target){
        target.scrollIntoView({behavior:'smooth', block:'start'});
        // close mobile menu
        if(window.innerWidth < 900) nav.style.display = '';
      }
    }
  });
});

// Menu filter
const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    cards.forEach(card => {
      if(filter === 'all' || card.dataset.category === filter){
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Simple reservation form validation (front-end only)
const form = document.getElementById('reservationForm');
const formMsg = document.getElementById('formMsg');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;
  if(!name || !phone || !date || !time){
    formMsg.textContent = 'Please fill all required fields.';
    formMsg.style.color = '#f87171'; // red-ish
    return;
  }
  // fake submit
  formMsg.textContent = 'Reservation request sent! We will contact you soon.';
  formMsg.style.color = '#a3e635';
  form.reset();
});

// set year
document.getElementById('year').textContent = new Date().getFullYear();