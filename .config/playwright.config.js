'use strict';

const path = require('node:path');
const {defineConfig, devices} = require('@playwright/test');

module.exports = defineConfig({
    testDir: '../test',
    testMatch: 'browser.spec.js',
    fullyParallel: false,
    workers: 1,
    reporter: 'line',
    use: {
        ...devices['Desktop Chrome'],
        browserName: 'chromium',
        baseURL: 'http://127.0.0.1:4173',
        launchOptions: {
            executablePath: process.env.CHROMIUM_PATH,
            args: [
                '--no-sandbox'
            ]
        }
    },
    webServer: {
        command: 'node test/browser-server.js',
        cwd: path.resolve(__dirname, '..'),
        url: 'http://127.0.0.1:4173/runner.html',
        reuseExistingServer: false,
        timeout: 10000
    }
});
