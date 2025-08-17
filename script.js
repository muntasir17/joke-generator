let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 400,
});


let text = document.querySelector(".text");
let generate = document.querySelector(".generate");
let url = "https://api.api-ninjas.com/v1/jokes"
generate.addEventListener("click",()=>{
    fetch(url, {  
    headers: { 
    'X-Api-Key': 'FxIIfne1F11VDaFrvODTcg==t7fkU4TSrkUw5VVA'
    }
    })
    .then(response => response.json())
    .then(data => 
    text.innerHTML = data[0].joke
    )
});








