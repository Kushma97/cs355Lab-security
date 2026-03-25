// 3.1 hash/makehash.js
// Input: Accept one plain-text argument via process.argv[2].
// when you run this code from terminal via node hash/makehash.js mypassword, the text “mypassword” would be captured via process.argv[2], so you can do something like
// 	const password = process.argv[2];
// Logic: Hash the input with a salt round of 10.
// Output: Save the final hash string to password.txt.

const bcrypt = require('bcrypt');
const fs = require('fs');

const password = process.argv[2];

bcrypt.hash(password, 10, (err, hash) => {
    if (err) throw err;

    fs.writeFileSync('password.txt', hash);
    console.log('Password hashed and saved!');
});

