// Section 1

const menu=document.querySelector('.menu')
const close=document.querySelector('.close')
const side_navbar=document.querySelector('.side-navbar')
const section1=document.querySelector('.section1')
const nav_links=document.querySelector('.nav-links')


// menu.addEventListener('click',()=>{
//     side_navbar.style.width='300px' 
//     section1.style.opacity='0.8'
//     section1.style.cursor='not-allowed'
//     menu.style.transform= 'rotate(90deg)';
//     close.style.transform= 'rotate(180deg)';
//     nav_links.style.display='block'
// })

// close.addEventListener('click',()=>{
//     close.style.transform= 'rotate(90deg)';
//     side_navbar.style.width='0px'
//     section1.style.opacity='1'
//     section1.style.cursor='default'
//     menu.style.transform= 'rotate(0deg)';
//     close.style.transform= 'rotate(90deg)';
//     nav_links.style.display='none'
// })

// Treatment
const treatmentsItemBtn=document.getElementsByClassName('treatments-item')

const treatmentsImg=document.getElementsByClassName('treatments-img-item')

for(let i=0;i<treatmentsImg.length;i++){
    treatmentsItemBtn[i].addEventListener('click',()=>{
        for (let j = 0; j < treatmentsImg.length; j++) {
            treatmentsImg[j].style.display = 'none';
        }
        treatmentsImg[i].style.display='block'
    })
}

if (window.innerWidth <= 768) {
        
    menu.addEventListener('click',()=>{
        side_navbar.style.height='100%' 
        section1.style.opacity='0.8'
        close.style.transform= 'rotate(180deg)';
        nav_links.style.display='block'
    })

    close.addEventListener('click',()=>{
        close.style.transform= 'rotate(90deg)';
        side_navbar.style.height='0px'
        section1.style.opacity='1'
        section1.style.cursor='default'
        menu.style.transform= 'rotate(0deg)';
        close.style.transform= 'rotate(90deg)';
        nav_links.style.display='none'
    })
} else {
    
menu.addEventListener('click',()=>{
    side_navbar.style.width='300px' 
    section1.style.opacity='0.8'
    section1.style.cursor='not-allowed'
    menu.style.transform= 'rotate(90deg)';
    close.style.transform= 'rotate(180deg)';
    nav_links.style.display='block'
})

close.addEventListener('click',()=>{
    close.style.transform= 'rotate(90deg)';
    side_navbar.style.width='0px'
    section1.style.opacity='1'
    section1.style.cursor='default'
    menu.style.transform= 'rotate(0deg)';
    close.style.transform= 'rotate(90deg)';
    nav_links.style.display='none'
})
}

