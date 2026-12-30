'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.resolve(__dirname, '..');
const files = {
    '/runner.html': 'test/runner.html',
    '/test/helpers/test-services.js': 'test/helpers/test-services.js',
    '/test/spec/angular-number-input-spec.js': 'test/spec/angular-number-input-spec.js',
    '/node_modules/mocha/mocha.css': 'node_modules/mocha/mocha.css',
    '/angular-number-input.js': 'angular-number-input.js',
    '/test/fixtures/angular-1.8.3/angular.min.js': 'test/fixtures/angular-1.8.3/angular.min.js',
    '/test/fixtures/angular-1.8.3/angular-mocks.js': 'test/fixtures/angular-1.8.3/angular-mocks.js',
    '/node_modules/big.js/big.js': 'node_modules/big.js/big.js',
    '/node_modules/jquery/dist/jquery.js': 'node_modules/jquery/dist/jquery.js',
    '/node_modules/mocha/mocha.js': 'node_modules/mocha/mocha.js',
    '/node_modules/chai/index.js': 'node_modules/chai/index.js',
    '/node_modules/sinon/pkg/sinon.js': 'node_modules/sinon/pkg/sinon.js',
    '/node_modules/sinon-chai/lib/sinon-chai.js': 'node_modules/sinon-chai/lib/sinon-chai.js'
};

const server = http.createServer((request, response) => {
    const requestPath = new URL(request.url, 'http://127.0.0.1').pathname;
    const relativePath = files[requestPath];

    if (request.method !== 'GET' || !relativePath) {
        response.writeHead(404);
        response.end('Not found');
        return;
    }

    const filePath = path.resolve(projectRoot, relativePath);

    if (!filePath.startsWith(projectRoot + path.sep) || !fs.existsSync(filePath)) {
        response.writeHead(404);
        response.end('Not found');
        return;
    }

    const contentType = requestPath.endsWith('.html')
        ? 'text/html; charset=utf-8'
        : requestPath.endsWith('.css')
            ? 'text/css; charset=utf-8'
            : 'text/javascript; charset=utf-8';

    response.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': 'no-store'
    });
    fs.createReadStream(filePath).pipe(response);
});

server.listen(4173, '127.0.0.1');
