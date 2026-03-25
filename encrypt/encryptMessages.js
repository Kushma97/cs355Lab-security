const crypto = require('crypto');
const fs = require('fs');

const publicKey = fs.readFileSync('public.pem');

const SYM_ALGORITHM = 'aes-128-ctr';
const key = crypto.randomBytes(16)
const iv = crypto.randomBytes(16);
const ASYM_PAD = crypto.constants.RSA_PKCS1_OAEP_PADDING;

let phrases = [
  'hello world!!!!!',
  'whatever whatever',
  'x, y, z, whatever',
  'this can be anything.... ☺️☺️☺️'
];

function encrypt(text,key,iv){
  let cipher = crypto.createCipheriv(SYM_ALGORITHM, key, iv);
  let encrypted = cipher.update(text);
  encrypted = Buffer.concat([encrypted, cipher.final()]);
  return encrypted.toString('base64');
}

function encryptPub(txt,publicKey){
  const encryptedBuffer = crypto.publicEncrypt({
    key: publicKey,
    padding: ASYM_PAD,
    oaepHash: 'sha256',
  }, Buffer.from(txt) );
  return encryptedBuffer.toString('base64');
  // base64 enables us to store data as text (for json/text data transfer)
}

const encryptedMessages = phrases.map(p => encrypt(p, key, iv));

const output = {
    key: encryptPub(key, publicKey),
    iv: encryptPub(iv, publicKey),
    data:encryptedMessages
};

fs.writeFileSync('messages.json', JSON.stringify(output, null, 2));
console.log("Messages encrypted!!!");



