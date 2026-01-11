function tableFor(){
    let parent = document.getElementById("table");
    let table = document.createElement("table");

    $(".forTable").css("position", "relative");
    $(".forTable").text("ADDITIONAL INFO");
    
    for(i = 0; i<4; i++){
       let tr = document.createElement("tr");
       for(j = 0; j<2; j++){
           let td = document.createElement("td");
           if(i==0){
               if(j==0){
                   td.innerText = "DIAMETR";
               }
               else{
                   td.innerText = "12700 kilometers";
               }
           }
           if(i==1){
               if(j==0){
                   td.innerText = "SUPPORT LIFE";
               }
               else{
                   td.innerText = "true";
               }
           }
           if(i==2){
               if(j==0){
                   td.innerText = "SETELLITES";
               }
               else{
                   td.innerText = "1(moon)";
               }
           }
           if(i==3){
               if(j==0){
                   td.innerText = "TYPE";
               }
               else{
                   td.innerText = "rocky inner planets";
               }
           }
           tr.appendChild(td);
        }
        table.appendChild(tr);
    }
    parent.appendChild(table);
}