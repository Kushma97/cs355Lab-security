const crypto = require('crypto');
const fs = require('fs');
const privateKey = fs.readFileSync('private.pem', 'utf8');

const data = JSON.parse(fs.readFileSync('messages.json', 'utf8'));

const ASYM_PAD = crypto.constants.RSA_PKCS1_OAEP_PADDING;
const SYM_ALGORITHM = 'aes-128-ctr';
function decryptPriv(encryptedB64, privateKey) {
    const decryptedBuffer = crypto.privateDecrypt(
        {
            key: privateKey,
            padding: ASYM_PAD,
            oaepHash: 'sha256',
        },
        Buffer.from(encryptedB64, 'base64')
    );

    return decryptedBuffer;
}
function decrypt(text, key, iv) {
    const encryptedText = Buffer.from(text, 'base64');

    const decipher = crypto.createDecipheriv(SYM_ALGORITHM, key, iv);

    let decrypted = decipher.update(encryptedText);
    decrypted = Buffer.concat([decrypted, decipher.final()]);

    return decrypted.toString('utf8');
}
const key = decryptPriv(data.key, privateKey);
const iv = decryptPriv(data.iv, privateKey);

const messages = data.data.map(msg => decrypt(msg, key, iv));

console.log(messages);