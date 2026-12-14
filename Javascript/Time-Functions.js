// let count = 0;

// let intervalId = setInterval(()=> {
//     count++;
//     console.log("Count:",count);
//     console.log("OTP generated : ");
//     console.log(Math.floor(Math.random()*1000000));
//     if(count == 15) {
//         clearInterval(intervalId)
//     }
    
// },2000)

//6 digit OTP generation
let count = 0;

let intervalId = setInterval(()=> {
    let x = Math.floor(Math.random()*1000000)
    if(x.toString().length == 6) { 
    count++;
    console.log("Count:",count);
    console.log("OTP generated:",x);
    
    if(count == 15) {
        clearInterval(intervalId)
    }
}
    
},2000)

// let id = setTimeout(()=>{
//     console.log("set time out function called");

// },3000);
// clearTimeout(id);
