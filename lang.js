const root=document.documentElement
const language=document.getElementById('language')
function change(code){
 root.lang=code
 language.textContent=code==='en'?'简体中文':'English'
 document.title=document.querySelector('article[lang="'+code+'"] h1').textContent+' · Tap Theme'
 document.querySelectorAll('a[data-local]').forEach(a=>{a.search='?lang='+code})
}
language.onclick=()=>change(root.lang==='en'?'zh-Hans':'en')
const query=new URLSearchParams(location.search).get('lang')
change(query==='zh-Hans'||(!query&&navigator.language.startsWith('zh'))?'zh-Hans':'en')
