document.querySelectorAll('.toggle').forEach(button=>{
  button.addEventListener('click',()=>{
    const expanded=button.getAttribute('aria-expanded')==='true';
    const grid=document.getElementById(button.getAttribute('aria-controls'));
    grid.querySelectorAll('[data-extra]').forEach(item=>item.hidden=expanded);
    button.setAttribute('aria-expanded',String(!expanded));
    button.querySelector('.partner_more_text').innerHTML=expanded?'顯示全部 <i class="fa-solid fa-chevron-down"></i>':'收合名單 <i class="fa-solid fa-chevron-up"></i>';
    if(expanded){grid.closest('.group').scrollIntoView({block:'start'});}
  });
});
