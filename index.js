// var mathematics = Math.random()
// console.log(mathematics)
// var score = 9.1
// var mathematics = Math.round( score)
// console.log(mathematics)
// var mathematics = Math.round(Math.random()  )
// console.log(mathematics)
// var mathematics = (Math.random()*10)
// console.log(mathematics)

//     var mathematics = Math.ceil(1.1)
// console.log(mathematics)

    // var num = 89.838888
    // var fixnum = num.toFixed(2)
    // console.log(fixnum)

    // var num = 2345
    // var number = num.toString() 
    
    // number.charAt(number.length - 2) 
    // if(last digit === 5){
    //     number.slice(0, number.length -1) + "67"
    // }
    // console.log(num)

    // console.log(number.charAt(number.length - 1) )
    // var num = 2345
    // var number = num.toString()
    //  if(last digit === "5"){
    // number.slice(0, number.length -1) + "6"}
    // console.log(num)
//     var num = 2345;
// var number = num.toString();

// if (number.charAt(number.length - 1) === "5") {
//     number = number.slice(0, number.length - 1) + "6";
// }

//  var num = Number(number);
// console.log(num);
// function func(myName){
//     console.log(myName);
// }
// var myName = "aBDULLAHz";
//  func(myName);
//   var name = "abdullah"
//     var age = 22
//     var city = "karachi"
// function para(name , age , city) {
//     console.log("My name is " + name + ", I am " + age + " years old, and I live in " + city + ".");
// }
// para(name , age , city)
// function add(a, b) {
//     return a + b;
// }
// var result = add(5, 10);
// console.log(result);
//   var arr = [1, 2, 2 ,4 ,5]
//     console.log(arr)
//     arr.pop() 
    //  var arr = [1, 2, 2 ,4 ,5]
    //  arr.unshift(77777888888888888888)
    // console.log(arr)
// var text = "this is the second world war" 
//  text =text.replace(/ second world/g , "2 world war")
// console.log(text)



// var num = +prompt("Enter your age ")
// var originalnum = num + 5
// console.log(originalnum) 

// .....

//  
//     }
var count = 0;

function increment() {
    var box = document.getElementById("count");
    if (box) {
        count = count + 1;
        box.innerText = count;
    }
}

function decrement() {
    var box = document.getElementById("count");
    if (box ) {   // negative se bachao
        count = count - 1;
        box.innerText = count;
    }
}
function reset() {
            var box = document.getElementById("count");
            if (box) {
                count = 0;
                box.innerText = count;
            }
        }



function showPassword() {
  var pass = document.getElementById("password");

  if (pass.type === "password") {
    pass.type = "text";
  } else {
    pass.type = "password";
  }
}


















