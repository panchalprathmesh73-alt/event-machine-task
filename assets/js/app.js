const cl=console.log;
const box=document.getElementById('box');
const btnhide=document.getElementById('btnhide');
const btnshow=document.getElementById('btnshow');
const btntoggle=document.getElementById('btntoggle');
const custombtn=document.getElementById('custombtn');
const boxchange=document.getElementById('boxchange');
const Beaches=document.getElementById('Beaches');
const animalchange=document.getElementById('animalchange')

box.style.height='250px';
box.style.width='250px';
box.style.margin='auto';
box.style.backgroundColor='gold';

let onhanhide=()=>{
    box.classList.add('d-none')
}
let onhanshow=()=>{
    box.classList.remove('d-none')
}
let onhantoggle=()=>{
    box.classList.toggle('d-none')
}
let onhancustom=()=>{
    let result=box.className;
    if(result.includes('d-nome')){
        box.classList.remove('d-none')
        custombtn.innerText='SHOW'
    }else{
        box.classList.add('d-none')
        custombtn.innerText='HIDE'
    }
}

btnhide.addEventListener('click',onhanhide)
btnshow.addEventListener('click',onhanshow)
btntoggle.addEventListener('click',onhantoggle)
custombtn.addEventListener('click',onhancustom)

function onhanchange(add){
    let val=add.target.value;
    let alldiv=[...document.querySelectorAll('.ALL')]
    alldiv.forEach(d=>{
        d.classList.add('d-none')
    })
    let selectdiv=[...document.getElementsByClassName(val)];
    selectdiv.forEach(d=>{
        d.classList.remove('d-none')
    })
}
boxchange.addEventListener('change',onhanchange)







function onfilter(eva){
    let val=eva.target.value;
    let alldivs =[...document.querySelectorAll('.all')]
    alldivs.forEach(d=>{
        d.classList.add('d-none')
    })

    let selectdiv =[...document.getElementsByClassName(val)]
    selectdiv.forEach(d=>{
        d.classList.remove('d-none')
    })
}



Beaches.addEventListener('change',onfilter)


function onanimalchange(evd){
    let val=evd.target.value;
    let alldivs =[...document.querySelectorAll('.ALL')]
    alldivs.forEach(d=>{
        d.classList.add('d-none')
    })
   let selectdiv =[...document.getElementsByClassName(val)]
    selectdiv.forEach(d=>{
        d.classList.remove('d-none')
    }) 
}
animalchange.addEventListener('change',onanimalchange)