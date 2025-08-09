const humburg_btn = document.getElementById('span_view');
const nav_lists = document.getElementById('nav_lists');
const nav_rightSection = document.getElementById('nav_rightSection')
const res = document.querySelectorAll('#span_view > div')

let count = 0;
humburg_btn.onclick = function (){
    if(count===0){
        nav_lists.style.display = 'block';
        nav_rightSection.style.display = 'block';
        res.forEach((elem)=>{
            elem.style.backgroundColor = 'blue'
        })
        count = 1;
    }else{
        nav_lists.style.display = 'none';
        nav_rightSection.style.display = 'none';
        res.forEach((elem)=>{
            elem.style.backgroundColor = 'white'
        })
        count = 0;
    }
}
