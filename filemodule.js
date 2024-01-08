import { readFile } from 'node:fs/promises';
async function logFile() {
    try {
        const filePath = new URL('./package.json', import.meta.url);
        const contents = await readFile(filePath, { encoding: 'utf8' });
        console.log(contents);
    } catch (err) {
        console.error(err.message);
    }
}
logFile();
/* const fs = require('fs');

fs.readFile('file.txt', 'utf8', (err, data) => {
    console.log(err, data);
});
// const a = fs.readFileSync('file.txt'); // this is wait here till file completes read
// console.log(a.toString());
console.log('finished reading');
fs.writeFile('file.txt', 'This is a new data', () => {
    console.log('writing...');
});
console.log('finished writing'); */
