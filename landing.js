'use strict'
const langButton=document.querySelector('#language')
const copy=[...document.querySelectorAll('[data-en]')].map(el=>[el,el.textContent])
function selectLanguage(lang){
  const english=lang==='en'
  document.documentElement.lang=english?'en':'zh-CN'
  langButton.lang=english?'zh-CN':'en'
  for(const [node,zh] of copy)node.textContent=english?node.dataset.en:zh
  for(const a of document.querySelectorAll('[data-play]'))a.href='play.html?lang='+lang
  document.title=english?'Moyu Hospital · 摸鱼医院':'摸鱼医院 · Moyu Hospital'
  try{localStorage.setItem('moyu-language',lang)}catch{}
}
let pref=new URLSearchParams(location.search).get('lang')
try{pref||=localStorage.getItem('moyu-language')}catch{}
selectLanguage(pref==='en'?'en':'zh')
langButton.onclick=()=>{
  const next=document.documentElement.lang==='en'?'zh':'en'
  selectLanguage(next)
  const url=new URL(location.href)
  url.searchParams.set('lang',next)
  try{history.replaceState(null,'',url)}catch{}
}
const video=document.querySelector('video'),watch=document.querySelector('.watch')
video.controls=false
watch.onclick=()=>{
  video.controls=true
  watch.hidden=true
  video.play().catch(()=>{watch.hidden=false})
}
video.onended=()=>{watch.hidden=false;video.controls=false}
