//Q:6 Create an object called myProfile with at least 4 properties: name, age, country, and hobby. Then write a function displayProfile(person) that logs a sentence describing the person using their properties.
const myProfile = { 
    name: "Ridwan", 
    age: 39, 
    country: "Nigeria", 
    hobby: "Engineering"
};
function displayProfile(person) {
  console.log(
    `${person.name} is a man,  he is ${person.age} years old, He lives in ${person.country}, West Africa, and enjoys working on ${person.hobby} stuffs.`
  )
}
displayProfile(myProfile);
