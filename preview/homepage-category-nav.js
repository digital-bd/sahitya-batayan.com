/* Homepage-only category navigation and timed masthead artwork. Preview branch only. */
(function(){
 'use strict';
 function init(){
  var groups=window.SB_CATEGORY_GROUPS||[];
  var drops=[...document.querySelectorAll('.navinner .navdrop')];
  var mapping=[0,0,0,0,8,2,4];
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function link(item,index){return '<a href="category-mockup.html?group='+index+'&category='+encodeURIComponent(item.value)+'" title="'+esc((item.values||[item.value]).join('، '))+'">'+esc(item.label)+'</a>';}
  drops.forEach(function(drop,i){
   var group=groups[mapping[i]];
   if(!group)return;
   var menu=drop.querySelector('.dropmenu');
   if(!menu){menu=document.createElement('div');menu.className='dropmenu';drop.appendChild(menu);}
   menu.innerHTML='<a href="category-mockup.html?group='+mapping[i]+'">'+esc(group.name)+' — সব দেখুন</a>'+group.items.map(function(item){return link(item,mapping[i]);}).join('');
   var button=drop.querySelector('button');
   if(button){button.setAttribute('aria-haspopup','true');button.setAttribute('aria-expanded','false');}
  });
  // বইপত্র remains in the same navigation position and gains its exact live-site subcategories.
  var books=[...document.querySelectorAll('.navinner>a')].find(function(a){return a.textContent.trim()==='বইপত্র';});
  if(books&&groups[5]){
   var wrapper=document.createElement('div');wrapper.className='navdrop';
   var btn=document.createElement('button');btn.type='button';btn.textContent='বইপত্র⌄';btn.setAttribute('aria-haspopup','true');
   var menu=document.createElement('div');menu.className='dropmenu';
   menu.innerHTML='<a href="category-mockup.html?group=5">'+esc(groups[5].name)+' — সব দেখুন</a>'+groups[5].items.map(function(item){return link(item,5);}).join('');
   wrapper.append(btn,menu);books.replaceWith(wrapper);
  }
  var drawer=document.querySelector('.drawer .dn');
  if(drawer&&groups.length){
   var heading=document.createElement('div');heading.className='drawer-category-heading';heading.textContent='বিভাগ ও উপবিভাগ';
   drawer.appendChild(heading);
   groups.forEach(function(group,index){
    var details=document.createElement('details');details.className='drawer-group';
    var summary=document.createElement('summary');summary.textContent=group.name;
    var items=document.createElement('div');items.className='drawer-subitems';
    items.innerHTML='<a href="category-mockup.html?group='+index+'">সব দেখুন</a>'+group.items.map(function(item){return link(item,index);}).join('');
    details.append(summary,items);drawer.appendChild(details);
   });
  }
  // Rotate only the existing artwork area; its dimensions and placement remain untouched.
  var art=document.querySelector('.mast-art');
  if(art){
   var scenes=[
    'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900&q=80',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=900&q=80',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=80',
    'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900&q=80',
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900&q=80'
   ];
   var current=0;
   scenes.slice(1).forEach(function(src){var img=new Image();img.src=src;});
   window.setInterval(function(){
    current=(current+1)%scenes.length;
    art.style.opacity='.2';
    window.setTimeout(function(){
     art.style.backgroundImage='linear-gradient(90deg,transparent,rgba(255,255,255,.1)),url("'+scenes[current]+'")';
     art.style.opacity='.82';
    },450);
   },8000);
  }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();