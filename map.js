// Map - yangi massiv qaytaradi, massivdagi har bir element uchun funksiyani bir marta chaqiradi, bo'sh element uchun funksiya bajarilmaydi
let cars1 = ['bmw', 'mers', 'audi']
cars1.map((item, index)=>{
    return(
          //  funksiya joyi
        console.log(item.toUpperCase(), index)
    )
})

// filter - funksiya tomonidan taqdim etilgan testdan o'tgan elementlarni yigib yangi massiv qaytaradi
let cars2 = ['bmw', 'mers', 'audi', 'chevrolet']
let arr2 = cars2.filter(element => element.length < 4)
console.log(arr2);

// some - massiv elementlarini testdan o'tkazadi va hech bo'lmaganda 1ta element uchun funksiya bajarilsa true, yoki aksincha bolsa false qaytaradi
let cars3 = ['bmw', 'mers', 'audi', 'chevrolet']
let arr3 = cars3.some(element => element.length < 4)
console.log(arr3); /* true */ 

// every - some ga teskari yani massiv elementlarini tekshirishda barcha elementlar true qiymat qaytarsagina true aksxolda false qaytaradi
let cars4 = ['bmw', 'mers', 'audi', 'chevrolet']
let arr4 = cars4.every(element => element.length < 8)
console.log(arr4); 


// reduce
// let numbers = [4, 3, 5, 6, 2, 33, 55, 423, 4332, 5435]
// let sum = 0
// for (let i = 0; i < numbers.length; i++) {
//     sum = sum + numbers[i]
// }
// console.log(sum);
// ====================================================
let summa = numbers.reduce((sum, current) => sum + current)
console.log(summa);


// let user=['Zafar', 'Yuldashev']
// let mySelf = user.reduce((a, b)=>mening ismim ${a} ${b})
// console.log(mySelf);