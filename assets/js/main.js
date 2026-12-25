document.addEventListener('DOMContentLoaded',function(){
 var b=document.querySelector('.burger'),n=document.querySelector('nav.main');
 if(b&&n){b.addEventListener('click',function(){n.classList.toggle('open');b.setAttribute('aria-expanded',n.classList.contains('open'));});}
 document.querySelectorAll('.faq details').forEach(function(d){
   d.addEventListener('toggle',function(){if(d.open){document.querySelectorAll('.faq details[open]').forEach(function(o){if(o!==d)o.open=false;});}});
 });
 var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
 document.querySelectorAll('form.quote-form').forEach(function(f){
   f.addEventListener('submit',function(e){e.preventDefault();
     var note=f.querySelector('.quote-note');
     if(note)note.textContent='Thanks! For the fastest confirmation, please call +61 458 655 640 or message us on WhatsApp with these trip details.';
   });
 });
});
