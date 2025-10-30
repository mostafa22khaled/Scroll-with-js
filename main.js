let stars=document.getElementById('stars');
let moon=document.getElementById('moon');
let mountains_behind=document.getElementById('mountains3');
let mountains_front=document.getElementById('mountains4');
let river=document.getElementById('river');
let boat=document.getElementById('boat');
let nouvel=document.querySelector('.nouvel');
window.onscroll = function(){
    let value = scrollY;
    stars.style.left = value + 'px';
    moon.style.top = value*3+ 'px';
    mountains3.style.top = value*2+ 'px';
    mountains4.style.top = value*1.5+ 'px';
    river.style.top = value+ 'px';
    boat.style.top = value+ 'px';
    boat.style.left = value*3+ 'px';
    nouvel.style.fontSize = value+ 'px';
    if(scrollY >= 67)
        {
            nouvel.style.fontSize = 67 + 'px';
            nouvel.style.position = 'fixed';   
            if(scrollY >= 429)
                {
                    nouvel.style.display = 'none';
                }else{
                    nouvel.style.display = 'block';
                }
            }
    if(scrollY >=168){
        document.querySelector('.main').style.background = 'linear-gradient(#001d69, #0b0412)';
    }else{
        document.querySelector('.main').style.background = 'linear-gradient(#200016,#10001f)';
    }
}
