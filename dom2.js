var arr = ['RCB','CSK','MI','LSG','GT','RR','PBKS','KKR','DC','SRH']
var num = Math.floor(Math.random()*arr.length)
console.log(arr[num])
var btn=document.querySelector('button')
var h1=document.querySelector('h1')
btn.addEventListener('click' ,function(){
    var num = Math.floor(Math.random()*arr.length)
    var winner= arr[num]
    h1.innerHTML = winner
})