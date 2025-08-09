const add = document.querySelector('.hamburg_menu')
const rem = document.querySelector('.humburg_moSection_hum')
const manu = document.querySelector('.humburg_mobSection_control')

add.addEventListener('click',()=>{
    manu.style.display = 'block'
    manu.style.position = 'fixed';
    manu.style.zIndex = '1000';
    manu.style.backgroundColor = 'white';
    manu.style.inset = '0 0 0 0';
    document.body.style.overflow = 'hidden';
})
rem.addEventListener('click',()=>{
    manu.style.display = 'none'
    manu.style.position = 'static';
    manu.style.backgroundColor = 'unset';
    manu.style.inset = 'unset';
    document.body.style.overflow = 'unset';
})
