console.log("starting boot flashes")
let content = document.getElementById("all_content")
content.style.display = "none"
document.body.style.backgroundColor = "rgb(60, 60, 60)"
setTimeout(function() {
    document.body.style.backgroundColor = "rgb(60, 60, 60)"
}, 800)
setTimeout(function() {
    document.body.style.backgroundColor = "rgb(180, 180, 180)"
}, 1600)
setTimeout(function() {
    document.body.style.backgroundColor = "rgb(255, 255, 255)"
}, 2400)
setTimeout(function() {
    content.style.display = "block"
}, 2600)
