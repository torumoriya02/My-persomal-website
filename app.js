const projects=[
['tower','Moonlit Tower','Maya · Environment','Building.JPG','SR_Building','A stone tower rises above a rocky hillside. Warm windows trace a path up the crooked wooden balconies to the roof, silhouetted against the moon.','The Maya recording shows the wireframe behind the stone walls, projecting rooms, and pointed roof.'],
['record-player','Vintage Record Player','Maya · Prop modeling','record-player.webp','record-player','I modeled this hand-cranked record player in Maya. The four-second turntable shows how the flared brass horn curves down behind the platter and connects to the wooden cabinet.'],
['lantern','LEGO Lantern Scene','Maya · Scene design','Lego.jpg','SR_Lego_tangled','Two figures share a boat beneath a sky of floating lanterns. This LEGO interpretation of Tangled uses soft points of light to separate the characters from the background.','The scene walkthrough shows how the characters and boat fit together in Maya.'],
['bear','Scarf Bear','Blender · Character modeling','Bear_Blender.png','Bear_Modeling_Blender','A small bear built from rounded forms. The short limbs, oversized head, and offset scarf give it a recognizable silhouette.','The Blender viewport shows the mesh underneath the character’s smooth surface.'],
['cube','Geometry Nodes Cube','Blender · Procedural modeling','Cube_image.png','Cube_with_geometrynodes','A reflective cube assembled from a grid of smaller blocks. Each face catches a different part of the surrounding scene.','The recording pairs the 3D viewport with the node graph that controls the repeated geometry.'],
['tennis','Smash Up','Firebase · Mobile app','Smash_up.PNG','SR_SmashUp','A mobile app for tennis players looking for practice partners and coaches.','The demo follows the sign-up flow. The project uses Firebase for authentication and user data, with profiles and photo uploads.'],
['maze','Puckman','Python · Game development','Packman.jpg','SR_packman','A Python arcade game inspired by Pac-Man. Collect dots, navigate the maze, and avoid the ghosts.','The gameplay recording shows movement through the maze and how the score changes as dots disappear.']]
const $=s=>document.querySelector(s)
let index=0, timer, playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
const is3D=p=>/^(Maya|Blender) ·/.test(p[2])
const slides=projects.filter(is3D)
for(const p of slides){
 const layer=document.createElement('div')
 layer.style.backgroundImage='url('+p[3]+')'
 $('#stage').append(layer)
}
function show(n){
 index=(n+slides.length)%slides.length
 Array.from($('#stage').children).forEach((el,i)=>el.style.opacity=Number(i===index))
 $('#feature').innerHTML='<span>0'+(index+1)+'</span>　'+slides[index][1]+' ↗'
 clearTimeout(timer)
 if(playing&&!$('main').hidden)timer=setTimeout(()=>show(index+1),8500)
 $('#pause').textContent=playing?'Ⅱ':'▶'
 $('#pause').setAttribute('aria-label',playing?'Pause slideshow':'Play slideshow')
}
$('#prev').onclick=()=>show(index-1)
$('#next').onclick=()=>show(index+1)
$('#pause').onclick=()=>{playing=!playing;show(index)}
$('#feature').onclick=()=>location.hash=slides[index][0]
;['All','3D & Animation','Software'].forEach((label,k)=>{
 const button=document.createElement('button')
 button.textContent=label
 $('#filters').append(button)
 button.onclick=()=>{
  for(const b of $('#filters').children)b.setAttribute('aria-pressed',b===button)
  $('#grid').innerHTML=projects.filter(p=>!k||(is3D(p)?1:2)===k).map(([id,name,tool,img])=>'<a href="#'+id+'"><figure class="'+id+'"><img src="'+img+'" alt=""></figure><small>'+tool+'</small><strong>'+name+'</strong></a>').join('')
 }
})
$('#filters button').click()
function route(){
 const hash=location.hash.slice(1),i=projects.findIndex(p=>p[0]===hash),page=$('article')
 page.hidden=i<0
 $('main').hidden=i>=0
 page.replaceChildren()
 show(index)
 if(i<0){
 document.title='Toru Moriya | 3D Artist & Creative Developer'
 document.getElementById(hash||'home')?.scrollIntoView({behavior:'instant'})
 return
 }
 const [id,name,tool,img,clip,description,process]=projects[i],next=projects[(i+1)%projects.length]
 document.title=name+' | Toru Moriya'
 const details=process ? `<img src="${img}" alt="${name}"><small>${is3D(projects[i])?'Behind the scenes':'Demo'}</small><p>${process}</p>` : ''
 page.innerHTML=`<a href="#work">← Selected work</a><small>${tool}</small><h2>${name}</h2><p>${description}</p>
 ${details}
 <video controls playsinline preload="metadata" ${process?'':`loop poster="${img}"`} aria-label="${name} video" src="${clip}.mp4"></video>
 <a class="cta" href="#${next[0]}">Next · ${next[1]} →</a>`
 window.scrollTo({top:0,behavior:'instant'})
}
window.onhashchange=route
route()
