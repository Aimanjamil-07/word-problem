 var a=10
 console.log(++a)
 console.log(a)
console.log(a++)
 console.log(a)
 console.log(--a)
 console.log(a)
 console.log(a--)
 console.log(a)


// // // answer 2
var a=2
 var b=1
 var sum =(--a)
console.log(sum)
var sum= (--a - --b)
console.log(sum)
var sum= (--a - --b + ++b)
console.log(sum)
var sum= (--a - --b + ++b + b--)
console.log(sum)
var result= (--a - --b + ++b + b--)
console.log(result)




//  ANSWER 3
 var username = prompt('enter your username')
 alert ('hello'+username+'welcome')
 console.log('hello'+username+'welcome')


// ANSWER 5
// var num =prompt(enter a number for table)

// if(num===""|| num===null){
//     num=5;

// }
// ANSWER 6
var sub1=prompt('enter your firts subject')
var sub2=prompt('enter your second subject')
var sub3=prompt('enter ypur third subject')
var totalmarks=300
var marks1=Number(prompt('enter your firts subject marks'))
var marks2=Number(prompt('enter your second subject marks'))
var marks3=Number(prompt('enter your third subject marks'))


 var obtainedmarks= Number(marks1)+Number(marks2)+Number(marks3)
 var percentage=obtainedmarks/totalmarks *100
 alert("your obtained marks is"+obtainedmarks+ "and your percentage is"+percentage+"%")











