function myname(){
    let k = prompt("Вас приветствует уник, введите имя:");
	alert("Добро пожаловать, "+k);}
var design=()=>{
	let val=confirm("Хотите стать веб-дизайнером? ");
     	if(val)
     	{
     		alert("Учите Джава Скрипт и табличные стили)))")
     	}
     	else{
     		alert("Ну и лежи на своем диване.")
     	}
}
function oper(){
	a=prompt("Введите число для рассмотрения работы операторов");
     	b=prompt("И еще одно:)");
     	console.log("Сумма двух чисел: "+a+"+"+b+"="+(parseFloat(a)+parseFloat(b)));
     	console.log("Сумма двух строк: "+a+"+"+b+"="+(a+b));
     	document.write("Сумма строки и числа: "+a+"+"+b+"="+(a+parseFloat(b))+"<br>");
     	document.write("Сумма строки и числа: "+a+"+"+b+"="+(parseFloat(a)+b)+"<br>");
     	document.write("Результатом сложения строк и числе всегда будет сложение строк;)"+"<br>");
}
function count(){
	y=prompt("Введиет число для выполнения арифметичкой операции: ");
     	x=prompt("И еще одно: ");
     	let one =(35*y-25*x)/5+232;
     	let two = (8*y/x+5*x/y - 43)*6;
     	document.write("Результат: "+(one%two)+"<br>");
     	alert("Да-да: "+(one%two));
}
var num=()=>{
	d=prompt("Введите число для проверки: ");
     	if((d<20||d>40)&&(d!=15)&&(d%5==0)){
     		document.write(d+" - правильное число!!!"+"<br>");
     	}
     	else{
     		document.write(d+" - неправильное число!!!"+"<br>");
     	}
}
function day(){
	let day= new Date();
     	let ofweek=day.getDay();
     	switch(ofweek){
     		case 0:{document.write("Сегодня воскресенье");break;}
     		case 2:{document.write("Сегодня вторник");break;}
     		case 3:{document.write("Сегодня среда");break;}
     		case 4:{document.write("Сегодня четверг");break;}
     		case 5:{document.write("Сегодня пятница");break;}
     		case 6:{document.write("Сегодня суббота");break;}
     		case 1:{document.write("Сегодня понедельник");break;}
     	}

}
