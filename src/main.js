const indicator = document.querySelector('.indicator')
const input = document.querySelector('input')
const weak = document.querySelector('.weak')
const medium = document.querySelector('.medium')
const strong = document.querySelector('.strong')
const text = document.querySelector('.text')
const showBtn = document.querySelector('.showBtn')


let regExpWeak = /[a-z]/ ;
let regExpMedium = /\d+/;
let regExpStrong = /.[!,@,#,$,%,^,&,*,?,_,~,-,(,)]/;


const trigger = () => {
    if (input.value != ''){
        indicator.style.display = 'block'
        indicator.style.display = 'flex'

        if(input.value.length <= 3 && 
            (input.value.match(regExpWeak) || 
            input.value.match(regExpMedium) || 
            input.value.match(regExpStrong))
        ){
        
            weak.classList.add('active')
            text.style.display = 'block'
            text.textContent = 'Your Password is too week';
            text.classList.add('weak')
        }

        if(input.value.length >= 6 && 
            (
                (input.value.match(regExpWeak) && input.value.match(regExpMedium)) ||
                (input.value.match(regExpMedium) && input.value.match(regExpStrong)) ||
                (input.value.match(regExpWeak) && input.value.match(regExpStrong)) 
            )
        ){

        }
        else {
            
        }
    
    }
}