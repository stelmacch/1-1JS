$("h1").click(function() { 
    $(this).css("color", "rgb(55, 55, 204)"); 

    setTimeout(() => {
        $(this).css("color", "black");
    }, 1000);
});


$("button").mouseover(function(){
    $(this).css("cursor", "pointer");
}).mouseout(function(){
    $(this).css("cursor", "auto");
})

$(document).ready(function() { 
    const img = $("img");
    $("img").css("opacity", "1");

    setInterval(() => {
        const currentOpacity = parseFloat(img.css("opacity"));
        img.css("opacity", currentOpacity === 1 ? "0" : "1");
    }, 500); 
});

$("button").mouseover(function(){
    $(this).css("color", "purple");
}).mouseout(function(){
    $(this).css("color", "white");
})