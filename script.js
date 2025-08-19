console.log(document)

var x=document.querySelector(".title")

console.log(x)

x.style.border="1px solid black"
x.style.fontSize="4rem"

x.innerHTML="Bonjour"
x.style.background="red"

var section=document.createElement("section")
section.innerHTML="<p>fjjkhg</p>"
section.style.backgroundColor="brown"
section.style.padding="4%"
section.className="section1"
section.id="hello"
console.log(section)
var body=document.querySelector("body")
body.appendChild(section)

var list=document.querySelectorAll(".list-item")
console.log(list)

for (let i = 0; i < list.length; i++) {
    if(list[i].innerHTML=="Profile"){
        list[i].remove()
    }
}

var pic=document.getElementById("picture")

pic.setAttribute("src","https://cdn.futura-sciences.com/cdn-cgi/image/width=1024,quality=60,format=auto/sources/images/dossier/773/01-intro-773.jpg")