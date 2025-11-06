const projects = [
    {id: "p01",
     tittle: "Piplup",
     image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYbGxEUOXkKa4w2zKQRjjankkoGZD2_xRrxYBR5sjXk-jFlubf-3nwO-G8be_g_R4huyc&usqp=CAU" ,
     descripton: "🐧",
     url: "../projects/projeto01/index.html"
    }
 
   
]
 
function openProject(url){
    const iframe = document.getElementById("project-iframe");
 
    if(!iframe) return;
 
    iframe.src = url || "";
 
    iframe.scrollIntoView({behavior: "smooth", block: "start"});
}
 
function createProjectCard(p){
    const card = document.createElement("article");
 
    card.className = "image-card";
    card.setAttribute("data-project-id", p.id);
    card.setAttribute("tabidex", "0");
 
    card.innerHTML = `
    <h2>${p.tittle}</h2>
    <img src="${p.image}" alt="${p.tittle}"/>
    <h3>${p.descripton}</h3>
    `;
 
    card.addEventListener("click", () => openProject(p.url));
 
    return card;
}
 
function renderProjects(list){
    const grid = document.getElementById("cards");
    if(!grid) return;
 
    grid.innerHTML = "";
 
    for(let i = 0; i < list.length; i++){
        grid.appendChild(createProjectCard(list[i]));  
    }
}
 
document.addEventListener("DOMContentLoaded", () =>{
    renderProjects(projects);
});
 
document.getElementById("close-iframe").addEventListener("click", () =>{
 window.location.href="#project";
 
 
})