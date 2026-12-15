// Task 3: oneUser (Easy)
// Read fields of a nested object.
//
// - Fetch API + "/users/1".
// - Log the name, the email and the city. The city is inside the address object.
//
// Expected result:
// Leanne Graham
// Sincere@april.biz
// Gwenborough

const API = "https://jsonplaceholder.typicode.com";

// your code
async function getPost() {
  const response = await fetch(API +'/users/1')  
  const post =await response.json();

 console.log(post.name)
console.log(post.email)
console.log(post.address.city)

}

getPost()
