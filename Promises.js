const promisesOne = new Promise(function(){
    // Do an async task
    // DB calls , cryptography,network
    setTimeout(function(){
        console.log("Async task complete");
        

    } ,1000)
})

promisesOne.then(function(){
    console.log("promise consumed");
    
})


new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("Async task complete");
        resolve()
    }, 1000)
}).then(function(){
    console.log("asyns 2 resolved");
    
})


const promiseThree = new Promise(function(resolve, reject){
    setTimeout(function(){
        resolve({username:"chai", email: "insha@kundi.com   "})

    }, 1000)

})

promiseThree.then(function(user){
    console.log(user);
})

const promiseFour = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true
        if (!error) {
            resolve({username: "hitesh", password:"1123"})
        } else{
            reject('ERROR: something went wrong')
        }
    },1000)
})

const username = promiseFour
.then((user) => {
    console.log(user);
    return user.username
    
})
.then((username) =>{
    console.log(username);
    
})
.catch(function(error){
    console.log(error);
    
}).finally(() => console.log("Promise is settled, either resolved or rejected"));


const promiseFive = new Promise(function(resolve, reject){
       setTimeout(function(){
        let error = true   // this line is true or false
        if (!error) {
            resolve({username: "javascript", password:"1123"})
        } else{
            reject('ERROR: JS went wrong')
        }
    }, 1000)

});

async function consumepromiseFive(){
 try {
      const response = await promiseFive
    console.log(response);
    
 } catch (error) {
    console.log(error);
    
    
 }
    
};

consumepromiseFive()


// async function  getAllUsers(){
//     try {
//         const response = await fetch("https://jsonplaceholder.typicode.com/users");
//         const data = await response.json()
//         console.log(data);
//     } catch (error) {
//         console.log("E:", error);
        
        
//     }
    
// }

// getAllUsers()

const data = fetch('https://jsonplaceholder.typicode.com/users')
.then((response) => {
    return response.json()

})
.then((data) => {
    console.log(data);
    
})
// .fetch((error) => console.log(error))



