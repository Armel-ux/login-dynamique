let lien_creer = document.querySelector(".new-compte-link")
let line_connect = document.querySelector(".lien-connect")
let part1 = document.querySelector(".first-part")
let part2 = document.querySelector(".second-part")
let part3= document.querySelector('.third-part')
let part4 = document.querySelector('.fourth-part')

lien_creer.addEventListener("click", function(){
    part1.style.transform = "translateX(600px)"
    part1.style.opacity = "0"
    part2.style.transform = "translateX(900px)"
    part3.style.transform = "translateX(-660px)"
    part4.style.transform = "translateX(-650px)"
    part3.style.opacity = "1"
    
})

line_connect.addEventListener("click",function(){
    part1.style.transform = "translate(-0px)"
    part1.style.opacity = "1"
    part2.style.transform = "translate(-00px)"
    part3.style.transform = "translate(-00px)"
    part3.style.opacity = "0"
    part4.style.transform = "translate(-00px)"


})