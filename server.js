const http = require('http');
http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'text/plain'});
  res.end('OK from Coolify test\n');
}).listen(3000, () => console.log('Listening on 3000'));
