
const menuButton=document.querySelector('.menu');
const navLinks=document.querySelector('.links');
if(menuButton&&navLinks){menuButton.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});}
const year=document.querySelectorAll('[data-year]');
year.forEach(el=>el.textContent=new Date().getFullYear());
const contactForm=document.querySelector('#contact-form');
if(contactForm){contactForm.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(contactForm);const subject=encodeURIComponent('Website enquiry: '+data.get('topic'));const body=encodeURIComponent('Name: '+data.get('name')+'\nEmail: '+data.get('email')+'\nTopic: '+data.get('topic')+'\n\n'+data.get('message'));window.location.href='mailto:hello@example.com?subject='+subject+'&body='+body;});}
