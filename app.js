const users = [
  {
    name: "Moore Hensley",
    balance: 2811,
    skills: ["ipsum", "lorem"],
    friends: ["Sharron Pace"]
  },
  {
    name: "Sharlene Bush",
    balance: 3821,
    skills: ["anim", "commodo", "mollit"],
    friends: ["Briana Decker", "Sharron Pace"]
  },
  {
    name: "Ross Vazquez",
    balance: 3793,
    skills: ["nulla", "anim", "proident", "ipsum", "elit"],
    friends: ["Marilyn Mcintosh", "Padilla Garrison", "Naomi Buckner"]
  },
  {
    name: "Elma Head",
    balance: 2278,
    skills: ["adipisicing", "irure", "velit"],
    friends: ["Goldie Gentry", "Aisha Davenport"]
  },
  {
    name: "Carey Barr",
    balance: 3951,
    skills: ["ex", "culpa", "nostrud"],
    friends: ["Jordan Sampson", "Eddie Strong"]
  },
  {
    name: "Blackburn Dotson",
    balance: 1498,
    skills: ["non", "amet", "ipsum"],
    friends: ["Jacklyn Lucas", "Linda Chapman"]
  },
  {
    name: "Sheree Anthony",
    balance: 2764,
    skills: ["lorem", "veniam", "culpa"],
    friends: ["Goldie Gentry", "Briana Decker"]
  }
];
const calculateTotalBalance = users => 
  users.reduce((total, user) => total + user.balance, 0);

console.log(calculateTotalBalance(users));

const getUsersWithFriend = (users, friendName) => 
  users
    .filter(user => user.friends.includes(friendName))
    .map(user => user.name);

console.log(getUsersWithFriend(users, 'Briana Decker')); 
console.log(getUsersWithFriend(users, 'Goldie Gentry')); 

const getNamesSortedByFriendsCount = users => 
  [...users]
    .sort((a, b) => a.friends.length - b.friends.length)
    .map(user => user.name);

console.log(getNamesSortedByFriendsCount(users));

const getSortedUniqueSkills = users =>
  users
    .reduce((allSkills, user) => [...allSkills, ...user.skills], [])
    .filter((skill, index, array) => array.indexOf(skill) === index)
    .sort((a, b) => a.localeCompare(b));

console.log(getSortedUniqueSkills(users));


