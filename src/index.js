import './module.js';
import './scss/index.scss';

async function start() {
  return await Promise.resolve('Started!!');
}

start().then(console.log);
