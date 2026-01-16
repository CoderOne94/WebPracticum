import { findMaxValueInArray, findMinValueInArray, findAverageValueInArray } from './utils.js';

const numbers = [12, 5, 8, 130, 44, 23, 67, 89, 3, 56];

console.log('Maximum value in array:', findMaxValueInArray(numbers));
console.log('Minimum value in array:', findMinValueInArray(numbers));
console.log('Average value in array:', findAverageValueInArray(numbers));

const person = {
    firstName: 'John',
    lastName: 'Doe',
    age: 30,
    email: 'john.doe@example.com'
};

const personAddress = {
    street: '123 Main Street',
    city: 'New York',
    country: 'USA',
    postalCode: '10001'
};

const mergedPerson = { ...person, ...personAddress };
console.log('Merged person object:', mergedPerson);

async function fetchPostsAndFilterByUserId() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const posts = await response.json();
        
        const titlesForUser3 = posts
            .filter(post => post.userId === 3)
            .map(post => post.title);
        
        console.log('Titles for posts with userId = 3:', titlesForUser3);
    } catch (error) {
        console.error('Error fetching posts:', error.message);
    }
}

async function fetchUsersAndSortNames() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const users = await response.json();
        
        const sortedNames = users
            .map(user => user.name)
            .sort((a, b) => a.localeCompare(b));
        
        console.log('User names sorted alphabetically:', sortedNames);
    } catch (error) {
        console.error('Error fetching users:', error.message);
    }
}

fetchPostsAndFilterByUserId();
fetchUsersAndSortNames();
