const elButton = document.querySelector('.btn')
const elBox = document.querySelector('.box')
const Text = document.querySelector('.text')
const hr = document.querySelector('.hr')
const title = document.querySelector('.title')

elButton.addEventListener('click', function(){
    elButton.classList.toggle('new')
    elBox.classList.toggle('box2')
    Text.classList.toggle('text2')
    hr.classList.toggle('hr1')
    elButton.classList.toggle('btn1')
    title.classList.toggle('title2')


    if(elButton.textContent === "☾"){
        elButton.textContent = "☼"
    } else {
        elButton.textContent = "☾"
    }
    if(title.textContent === "Kunduzi"){
        title.textContent = "Kechasi"
    } else {
        title.textContent = "Kunduzi"
    }
})
