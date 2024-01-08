import path from 'path'; //ECMa Script standard
import { fileURLToPath } from 'url';


const basename = path.basename('C:\\temp\\myfile.html');
const dirname = path.dirname('C:\\temp\\myfile.html');
const a1 = fileURLToPath(import.meta.url); //current file extension
console.log('basename: ', basename);
console.log('current file extension: ', a1);
console.log('file extension', path.extname('new.html'));
console.log('normalize', path.normalize(basename));
console.log('Parse path', path.parse(basename));
console.log('dirname', dirname);