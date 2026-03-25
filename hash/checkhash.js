const bcrypt = require('bcrypt');
const fs = require('fs');

const input = process.argv[2];
const hash_func = fs.readFileSync('password.txt', 'utf8');

bcrypt.compare(input, hash_func, (err, result) => {
    if (result) {
        console.log("Match successful");
    } else {
        console.log("Invalid password");
    }
});

