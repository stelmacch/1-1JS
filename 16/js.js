$(".item").mouseover(function(){
    $(this).css("filter", "grayscale(100%)")
    $(this).css("cursor", "pointer")
}).mouseout(function(){
    $(this).css("filter", "none")
    $(this).css("cursor", "none")
});