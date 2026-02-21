    let button = document.getElementById('button')
    window.onscroll = function (){
        if(scrollY >= 400){
            button.style.display= 'block';
        }else {
            button.style.display= 'none';
        }
    }
    button.onclick = function(){
        scroll({
            left:0,
            top:0,
            behavior:"smooth"
        })
    }