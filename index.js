//1-masala
// function arr(n, r) {
//     for (let i = 0; i < n.length; i++) {
//         for (let j = 0; j < n.length; j++) {
//             if (n[i] + n[j] === r) {
//                 return [n[i], n[j]]
//             }
//         }
//     }
// }
// console.log(arr([1, 2, 3, 4, 5], 9)); 


//2-masala
// function arr(numbers) {
//   const first= numbers.find(n => n % 2 === 0);

//   return numbers.map(n =>
//     n % 2 === 0 ? n + first : n
//   );
// }

// console.log(arr([1, 2, 3, 4, 5, 6]));


//3-masala
// function arr(numbers) {
//   const a = numbers.filter(n => n % 2 !== 0)
//   if (a.length === 0) return numbers

//   const b = a.at(-1)

//   return numbers.map(n =>
//     n % 2 !== 0 ? n + b : n
//   );
// }
// console.log(arr([1,2,3,4,5,6,7]));

//4-masala
// function arr(numbers) {
//   const min = Math.min(...numbers)
//   const max = Math.max(...numbers)

//   const minIndex = numbers.indexOf(min)
//   const maxIndex = numbers.indexOf(max)

//   const result = [...numbers]

//   result[minIndex] = max
//   result[maxIndex] = min

//   return result;
// }
// console.log(arr([1,2,3,4,5]));

//5-masala
// function arr(numbers) {
//   const max = Math.max(...numbers)
//   const min = Math.min(...numbers)
//   const maxIndex = numbers.indexOf(max)
//   const minIndex = numbers.indexOf(min, maxIndex + 1)
//   if (minIndex === -1) return numbers
//   return numbers.map((n, i) =>
//     i > maxIndex && i < minIndex ? 0 : n
//   )
// }
// console.log(arr([21,22,54,3,2,1,7]));

//6-masala

// function index(arr,n) {
//     let result = []
//     for (let i = 0; i < arr.length; i++) {
//       if ( i!== n) { result.push(arr[i])

//       }

//     }
//     return result
// }
// console.log(index([1,2,3,4,5,6,7,8,8,],3));
//7-masala
// function arr(numbers, k) {
//   if (k < 0 || k >= numbers.length) return numbers;
//   numbers.splice(k, 1)
//   return numbers
// }
// console.log(arr([1,2,3,4,5,6,7]));

//8-masala
// function arr(arr){
//     let result =[]
//     for (let i = 0; i < arr.length; i++) {
//         if(!result.includes(arr[i])){
//             result.push(arr[i])
//         }
        
//     }
//     return result
// }
// let numbers = [1, 2, 3, 4, 4, 5, 6, 7, 7, 8, 9];
// let result = arr(numbers);
// console.log(result);

// 9-masala
// function all(arr) {
//     let a = {}
//     for (let i = 0; i < arr.length; i++) {
//         let num = arr[i];
//         a[num] = (a[num] || 0) + 1
//     }
//     let result = []
//     for (let key in a) {
//         if (a[key] >= 3) {
//             result.push(Number(key))
//         }
//     }
//     return result
// }
// let numbers = [1, 2, 3, 3, 3, 4, 5, 5, 5, 6]
// let filter = all(numbers)

// console.log(filter)

//10-masala

// function num(arr) {
//    let result = 0
//    for (let i = 0; i < arr.length; i++) {
//     if (      arr[i] % 2===0)  { result+=i
//     }
//    }
//    return result
// }
// console.log(num([1,2,3,4,5,5]));