const $=s=>document.querySelector(s), main=$('main'),modal=$('dialog')
$('.logo').insertAdjacentHTML('afterbegin',sun)
let paused=true
const escapeHTML=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const pages=['ideas','work','projects','feed','life','island']
const names=['快速认识我','既往工作','小开发','Stream','兴趣相册','过去的我']
const icon=d=>svg('<path d="'+d+'"/>','0 0 24 24')
const ideas=entries.filter(i=>i.type==='ideas').map(i=>[i.id,i.a,i.b,i.tags[0]||'随笔',i.date,i.text])
const safe=s=>escapeHTML(s).replaceAll('"','&quot;')
const link=(url,label)=>/^https?:\/\//.test(url)?`<a class="pill" href="${safe(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`:''
const paragraphs=text=>text.split(/\n\s*\n/).filter(Boolean).map(p=>'<p class="prose">'+escapeHTML(p)+'</p>').join('')
const pictures=item=>item.images.map(src=>`<a href="assets/${safe(src)}" target="_blank" rel="noopener"><img src="assets/${safe(src)}" alt="${safe(item.a)}"></a>`).join('')
function clouds(){
 const intro=[
  ['做成世界上','从未有人','做过的事情！'],
  ['想要连接','虚拟和现实'],
  ['我最想要的礼物','是时间'],
  ['世界真奇妙','我喜欢探索'],
  ['身体健康','至上']
 ]
 main.innerHTML=`<div class="sky">${bank}<div class="scene">${plane}
 ${[[5,43,3],[36,13,2.6],[62,21,2],[93,49,3],[38,78,2],[65,86,3.2],[7,9,1.7],[91,81,1.7],[31,51,1.4]].map(([x,y,w],i)=>`<i style="left:${x}%;top:${y}%;width:${w}%;transform:rotate(${i%2?12:-10}deg)">${spark}</i>`).join('')}
 ${intro.map((lines,n)=>`<div class="cloud c${n}" style="--delay:-${n*1.7}s"><div class="float"><div class="poster">${puff(n)}<div class="drawing">${art[n]}</div><div class="copy"><strong>${lines.slice(0,-1).join('<br>')}<br><em>${lines.at(-1)}</em></strong></div></div></div></div>`).join('')}
 </div><div class="tools"><button id="motion"></button></div></div>`
 const motion=()=>{
  $('.sky').classList.toggle('paused',paused)
  $('#motion').innerHTML=paused?icon('M7 4l12 8-12 8Z'):icon('M8 5v14M16 5v14')
  $('#motion').title=paused?'开启浮动':'暂停浮动'
  $('#motion').setAttribute('aria-label',$('#motion').title)
 }
 motion()
 $('#motion').onclick=()=>{paused=!paused;motion()}

}
function gallery(){
 main.innerHTML=`<div class="catalog"><div class="bar"><h1>小开发 <small id="count"></small></h1><input type="search" placeholder="搜索项目" aria-label="搜索项目"><select aria-label="按创建年份筛选"><option value="">全部年份</option>${[...new Set(projects.map(p=>p[4]))].sort().reverse().map(y=>'<option>'+y+'</option>').join('')}</select></div><div class="grid"></div></div>`
 function update(){
 const hits=projects.filter(p=>(!$('select').value||p[4]==$('select').value)&&p.slice(1,4).join(' ').toLowerCase().includes($('input').value.trim().toLowerCase()))
 $('#count').textContent=hits.length
 $('.grid').innerHTML=hits.map(([pic,title,repo,text,y])=>`<article><a href="#projects/${repo}"><img src="assets/${pic}.webp" alt="${title}界面"><strong>${title} <small>${y}</small></strong><p>${text}</p></a></article>`).join('')||'<p>没有匹配的项目，试试其他关键词。</p>'
 $('.grid').scrollTop=0
 }
 $('input').oninput=$('select').onchange=update
 update()
}
const hashtags=tags=>tags.map(t=>'#'+escapeHTML(t)).join('　')
function stream(type){
 const life=type==='life',items=entries.filter(i=>i.type===type).sort((a,b)=>b.date.localeCompare(a.date)||(b.time||'').localeCompare(a.time||''))
 const tags=[...new Set(items.flatMap(i=>i.tags))]
 main.innerHTML=`<div class="stream"><h1>${life?'兴趣相册':'Stream'} <small>${life?'PHOTO DIARY':'时间流 · 原创与转载'}</small></h1><div class="tags"></div><div class="posts"></div></div>`
 if(!items.length){
 $('.posts').innerHTML=`<div class="empty">${svg('<path fill="#fffdf0" d="M10 47Q14 92 59 92T110 47Z"/><ellipse cx="60" cy="47" rx="50" ry="14" fill="#ffc83e"/><path fill="white" d="M22 48 Q15 33 33 32 Q39 14 55 26 Q71 19 78 37 Q102 43 89 50 Q53 58 22 48Z"/><circle cx="57" cy="40" r="11" fill="#ff7b31"/><path d="M46 70v3m25-3v3m-18 4q5 7 11 0M77 35l28-30M83 38l33-27"/>')}<h2>好吃的，留张照片</h2><p>第一张照片还没来。</p></div>`
 return
 }
 function filter(tag){
  $('.tags').innerHTML=['',...tags].map((t,i)=>`<button aria-pressed="${tag===t}" data-tag="${i}">${t?'# '+escapeHTML(t):'全部'}</button>`).join('')
  $('.posts').innerHTML=items.filter(i=>!tag||i.tags.includes(tag)).map(item=>{
   const {date,a,url,text,source,images,id}=item
   if(life)return `<a class="photo" href="#life/${id}"><img src="assets/${safe(images[0])}" alt="${safe(a)}"><div class="caption">
    <strong>${escapeHTML(a)}</strong>
    ${paragraphs(text)}
    <span class="photoTags">${hashtags(item.tags)}</span>
    <small>${date} · ${images.length} 张</small>
   </div></a>`
   const target=`href="#feed/${id}"`
   if(!url)return `<div class="post">
    ${postTime(item)}
    <a class="note original" ${target}>
     <strong>${escapeHTML(a)}</strong>
     <div class="comment">${paragraphs(text)}<div class="foot">${hashtags(item.tags)}</div></div>
    </a>
   </div>`
   return `<div class="post">
    ${postTime(item)}
    <div class="note">
     <a class="readShots" ${target} title="${safe(a)}">
      <strong>${escapeHTML(a)}</strong>
     </a>
     <div class="comment">
      <a class="readComment" ${target}>${paragraphs(text||"查看详情")}</a>
      <div class="foot">
       <a href="${safe(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(source||new URL(url).hostname)} ↗</a>
      </div>
     </div>
    </div>
   </div>`
  }).join('')
 }
 $('.tags').onclick=e=>{if(e.target.matches('button'))filter(['',...tags][+e.target.dataset.tag])}
 filter('')
}
function postTime({date,time}){
 const stamp=date.replaceAll('.','-')+(time?'T'+time+'+08:00':'')
 return `<time datetime="${stamp}">${date} <small>${time||''} 北京时间</small></time>`
}
function showPost(item){
 const {images,text,tags,url,source,a}=item
 const count=images.length
 const viewer=count?`<div class="viewer">
  <a class="shot" target="_blank" rel="noopener"><img alt=""></a>
  ${count>1?`<div class="pager"><button aria-label="上一张">${icon('M20 12H4m6-6-6 6 6 6')}</button><output aria-live="polite"></output><button aria-label="下一张">${icon('M4 12H20m-6-6 6 6-6 6')}</button></div>`:''}
 </div>`:''
 show(escapeHTML(a),`${postTime(item)}${paragraphs(text)}
  <div class="postTags">${hashtags(tags)}</div>
  ${link(url,escapeHTML(source||'查看原帖'))}`,'feedReader',viewer)
 if(!count)return
 let index=0
 function turn(step){
  index=Math.max(0,Math.min(count-1,index+step))
  const shot=$('.shot'),img=shot.querySelector('img')
  img.alt=a+' · 第 '+(index+1)+' 张'
  img.src=shot.href='assets/'+images[index]
  if(count===1)return
  $('.pager output').textContent=(index+1)+' / '+count
  $('.pager button:first-child').disabled=index===0
  $('.pager button:last-child').disabled=index===count-1
 }
 turn(0)
 if(count===1)return
 $('.pager button:first-child').onclick=()=>turn(-1)
 $('.pager button:last-child').onclick=()=>turn(1)
 modal.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault()
   turn(e.key==='ArrowLeft'?-1:1)
  }
 }
 let start
 $('.shot').ontouchstart=e=>{start=e.touches[0]}
 $('.shot').ontouchend=e=>{
  const end=e.changedTouches[0],dx=end.clientX-start.clientX
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(end.clientY-start.clientY))turn(dx<0?1:-1)
 }
}
function showProject(id){
 const project=projects.find(p=>p[2]===id)
 if(!project)return
 const [pic,title,repo,text,,game]=project
 const play=game?link(new URL(game,location.href).href,'开始游戏')+' ':''
 const github='https://github.com/JyiDeng/'+repo
 show(title,`<img src="assets/${pic}.webp" alt="${title}界面"><div class="description"><strong>${text}</strong><p>${details[pic]}</p></div>${play}${link(demos[pic]||github,demos[pic]?'前往网页':'前往 GitHub 项目页')}`,'wide project')
}
function show(title,body,style='',viewer=''){
 modal.onkeydown=null
 modal.className=style
 const content='<h1 id="heading">'+title+'</h1>'+body
 $('dialog section').innerHTML=viewer?viewer+'<div class="postText">'+content+'</div>':content
 modal.showModal()
 $('dialog section').scrollTop=0
}
function closeReader(){
 if(location.hash.includes('/')) {
  if(history.state?.fromIndex)history.back()
  else location.replace(location.hash.split('/')[0])
 } else modal.close()
}
modal.oncancel=e=>{e.preventDefault();closeReader()}
$('.close').onclick=closeReader
modal.onclick=e=>{if(e.target===modal)closeReader()}
const titles=['地球 Online 游戏看板','QQ Summary Genius 聊天记录总结助手','Sunshine 小太阳桌面插件','本地部署 Ollama 和 DeepSeek R1 常见问题','Ubuntu 22.04 下 Clang++ 找不到标准头文件','第一次用 Vuex 写待办清单','Hikari 框架与 Mockito 软件测试笔记']
function rows(items){
 return '<div class="rows">'+items.map(([date,title,link])=>`<a href="#${link}"><small>${date}</small><strong>${title}</strong> ↗</a>`).join('')+'</div>'
}
function render(){
 let [key,id]=location.hash.slice(1).split('/')
 if(!pages.includes(key))key='ideas'
 const title=names[pages.indexOf(key)]
 document.title=title+' · JyiDeng'
 if(modal.open)modal.close()
 if(main.className!==key){
 main.scrollTop=0
 main.className=key
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 if(key==='ideas')clouds()
 if(key==='projects')gallery()
 if(key==='feed'||key==='life')stream(key)
 if(key==='work'){
 main.innerHTML='<div class="continued">未完待续　<span>To be continued …</span></div>'+paper
 $('#figure').onclick=()=>show('图 1　LLMEval-Fair 评测流程',$('#figure').innerHTML,'wide')
 }
 if(key==='island')main.innerHTML='<div class="isle"><h1>过去的我 <small>2024 / 2025</small></h1>'+rows(archive.map((p,i)=>[p.date,titles[i],'island/'+i]))+'</div>'
 }
 if(key==='projects'&&id)showProject(id)
 if(key==='feed'&&id){
  const item=entries.find(i=>i.id===id&&i.type==='feed')
  if(item)showPost(item)
 }
 if(key==='life'&&id){
  const item=entries.find(i=>i.id===id&&i.type==='life')
  if(item)show(escapeHTML(item.a),paragraphs(item.text)+`<div class="postTags">${hashtags(item.tags)}</div>`+pictures(item),'album')
 }
 if(key==='ideas'&&id==='list')show('科技断言',rows(ideas.map(([k,a,b,t,d])=>[escapeHTML(d),escapeHTML(a+b),'ideas/'+k])))
 else if(key==='ideas'&&id){
 const item=ideas.find(p=>p[0]===id)
 if(item){
 const [,a,b,t,d,text]=item
 const post=entries.find(i=>i.id===id)
 const info=[t,d,post.source].filter(Boolean).map(escapeHTML).join(' · ')
 show(escapeHTML(post.title||a+b),'<small>'+info+'</small>'+paragraphs(text)+pictures(post)+link(post.url,post.url.includes('xiaohongshu.com')?'在小红书阅读原帖':'阅读原帖'),'reader')
 }
 }else if(key==='island'&&Number.isInteger(Number(id))&&archive[id])show(titles[id],'<small>'+archive[id].date+'</small>'+archive[id].html)
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]')
 if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
 e.preventDefault()
 if(a.hash.includes('/')&&location.hash.includes('/'))history.replaceState(history.state,'',a.hash)
 else if(location.hash!==a.hash)history.pushState({fromIndex:true},'',a.hash)
 render()
})
window.onhashchange=render
render()
