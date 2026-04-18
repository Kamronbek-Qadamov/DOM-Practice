const content = document.querySelector('.content')

content.style.display =  "flex";
content.style.alignItems = 'center';
content.style.justifyContent = 'center';
content.style.gap = "20px";

const card = document.createElement("div");
card.style.border = "1px solid #000";
card.style.padding = "20px";
card.style.borderRadius = "4px";
card.style.display =  "flex";
card.style.alignItems = 'center';
card.style.justifyContent = 'center';
card.style.flexDirection = 'column';


const img = document.createElement("img");
img.setAttribute("src", "./twitter.svg");
img.setAttribute("alt", "twitter icon");
img.setAttribute("width", "100px");
img.setAttribute("height", "100px");
img.style.alignItems = "center"
img.style.margin = '10px'
img.style.padding = "4px"


// sarlavha - h2
const title = document.createElement("h2")
title.textContent = "TWITTER"
title.style.fontSize = "25px"
title.style.textAlign='center'
// text - p
const text = document.createElement("p")
text.textContent = "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nihil, a!"
text.style.width='200px'
text.style.textAlign = 'center'

// button - button
const button = document.createElement("button");
button.textContent = "Read more"
button.style.fontFamily = "Rubik"
button.style.width = "150px"
button.style.height = "30px"
button.style.fontSize = "13px"
button.style.alignItems = "center";
button.style.backgroundColor = "#000"
button.style.borderRadius = "5px"
button.style.color = "white"


card.appendChild(img);
card.appendChild(title);
card.appendChild(text);
card.appendChild(button);

content.appendChild(card);