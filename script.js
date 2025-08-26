let card = document.querySelector(".card")
let flipped = false

card.addEventListener("click" , () => {
    flipped = !flipped
    gsap.to(".card" , {
        rotateY: flipped ? 180 : 0,
        duration: 1,
        
    })
})