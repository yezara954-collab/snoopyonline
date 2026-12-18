// These are the only shared dependencies needed to read a welcome letter.
const $=id=>document.getElementById(id)
const img=id=>window.pictures?.[id]||'fast/stickers/'+id+'.webp'
const guest=id=>window.guests?.[id]||'fast/guests/'+id+'.webp'
let mode='',lines=window.welcomeLines||[]
// Remember a tap on the room while the rest of the document streams in.
let firstTap
function rememberTap(event){
 if(mode||$('post').open)return
 const button=event.target.closest('#room button,#touch')
 if(button){event.stopImmediatePropagation();firstTap=button}
}
document.addEventListener('click',rememberTap,true)
