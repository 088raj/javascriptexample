// for (let number = 1; number <= 5; number++) {
//     console.log("Number: ", number)
// }

// for let number = 5; number > 0; number--){
//     console.log("Number: ", number)
// }

// for(let i = 0; i <= 10; i+=2){
//     console.log("even number: ", i)
// }

// const mobiles = ["lg", "oppo", "vivo"];
// console.log(mobiles[0])

// for (let i = 0; i < mobiles.length; i++){
//     console.log("Mobile name is: ", mobiles[i])
// }

// for (let i = 1; i <= 10; i++){
//     if (i === 3){
//         continue
//     }
//     if (i === 5){
//         break;
//     }
//     console.log(" number is: ", i)
// // }

// const cart = [5000, 9000, 87741];
// let totalCartValue = 0
// for(i = 0 ; i < cart.length; i++){
//     totalCartValue = totalCartValue + cart[i]
// }
// console.log("Total marks", totalCartValue)

// const students = ["Akhil", "Ravi", "Sath", "Venk", "Bhag"];
// const Present = [true, false, true, false, false];

// for(let i = 0; i< students.length; i++){
//     if(Present[i]){
//         console.log(students[i], "is present")
//     }else {
//         console.log(students[i], "is absent")
//     }
// // }

// const dishes = ["chick biriyani", "fries", "burger"];
// const dishesnum = ["2", "2", "5"]
// let total = 0
// for(let i = 0; i < dishes.length; i++){
// total = total + dishesnum[i]
// }
// console.log("Total", total)

// const attendance = {
//     Ram: "Present",
//     Venkat: "Absent",
//     Bhag: "Present"

// }

// for (let student in attendance) {
//      console.log(student, ":", attendance[student])
//     if (student == "Present") {
//       console.log(student)
//     } else {
        
//     }
// }

// function hi(name){
//     return name;
// }
// console.log(hi("Ram"));
// console.log(hi("ravi"));
// console.log(hi("sath"));

let balance = 1000;
function deposit(amount){
    balance = balance + amount;
    console.log("deposited", balance)
}

function getBalance(){
    console.log("Your balance", balance)
}

getBalance();
