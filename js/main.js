var a = prompt("A sonni kiriting")

console.log(a)

if (a % 3 == 0 && a % 5 == 0) {
	console.log("A sini 3 va 5 ga karrali")
}
else if (a % 3 == 0) {
	console.log("A sini 3 ga karrali")
}
else if (a % 5 == 0) {
	console.log("A sini 5 ga karrali")
}
else{
	console.log("A sini 3 va 5 ga karrali emas")
}


// Random A soni olinsin va 
// quydagi ta'lablarni bajaring:
// 1) A soni agar 5 ga bo'linsa console da "A soni 5 ga bo'linadi!"
//  degan message chiqsin;
// 2) A soni agar 3 ga bo'linsa console da "A soni 3 ga bo'linadi!"
//  degan message chiqsin;
// 3) A soni agar 3 va 5 ga bo'linsa console da "A soni 3 va 5 ga bo'linadi!" 
// degan message chiqsin;
// 4) A soni agar 3 va 5 ga bo'linmasa console da "A soni 3 va 5 ga bo'linmayadi!" 
// degan message chiqsin