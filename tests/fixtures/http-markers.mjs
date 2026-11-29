import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const [folder] = process.argv.slice(2);
if (!folder) {
  throw new Error('Provide the disposable fixture project directory.');
}
const environments = {};
for (const target of ['alpha', 'beta']) {
  const server = http.createServer((request, response) => {
    const url = new URL(request.url, 'http://127.0.0.1');
    if (request.method !== 'GET' || url.pathname !== '/marker') {
      response.writeHead(404).end();
      return;
    }
    const previous = url.searchParams.get('previous');
    console.log(JSON.stringify({ target, previous }));
    response.writeHead(200, { 'content-type': 'application/json' });
    response.end(JSON.stringify({ target, previous }));
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  environments[target] = { origin: `http://127.0.0.1:${server.address().port}`, expectedTarget: target };
}
fs.writeFileSync(path.join(folder, 'http-client.env.json'), `${JSON.stringify(environments, null, 2)}\n`, { flag: 'wx' });
console.log('Both loopback fixture targets are ready.');
