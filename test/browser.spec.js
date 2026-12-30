'use strict';

const fs = require('node:fs');
const path = require('node:path');
const {expect, test} = require('@playwright/test');
const {createCoverageMap} = require('istanbul-lib-coverage');
const report = require('istanbul-lib-report');
const reports = require('istanbul-reports');
const v8ToIstanbul = require('v8-to-istanbul');

const projectRoot = path.resolve(__dirname, '..');
const coverageDirectory = path.join(projectRoot, 'coverage');
const coverageThresholds = {
    statements: 100,
    functions: 100,
    lines: 100,
    branches: 100
};

test('runs the directive suite in Chromium and writes lcov coverage', async ({page}) => {
    await page.route('**/*', (route) => {
        const requestUrl = new URL(route.request().url());

        if (requestUrl.origin !== 'http://127.0.0.1:4173') {
            return route.abort();
        }

        return route.continue();
    });

    const cdpSession = await page.context().newCDPSession(page);

    await cdpSession.send('Profiler.enable');
    await cdpSession.send('Profiler.startPreciseCoverage', {
        callCount: true,
        detailed: true
    });
    await page.goto('/runner.html');
    await page.waitForFunction(() => window.__mochaResults !== undefined);

    const results = await page.evaluate(() => window.__mochaResults);
    const browserCoverage = await cdpSession.send('Profiler.takePreciseCoverage');

    await cdpSession.send('Profiler.stopPreciseCoverage');
    await cdpSession.send('Profiler.disable');

    const sourceCoverage = browserCoverage.result.find((entry) => entry.url && entry.url.endsWith('/angular-number-input.js'));

    expect(results.failures, JSON.stringify(results.failures, null, 2)).toEqual([]);
    expect(results.tests).toBeGreaterThan(0);
    expect(sourceCoverage, 'Chromium did not report coverage for angular-number-input.js').toBeDefined();

    const sourcePath = path.join(projectRoot, 'angular-number-input.js');
    const converter = v8ToIstanbul(sourcePath, 0, {
        source: fs.readFileSync(sourcePath, 'utf8')
    });

    await converter.load();
    converter.applyCoverage(sourceCoverage.functions);

    const coverageMap = createCoverageMap(converter.toIstanbul());

    fs.mkdirSync(coverageDirectory, {recursive: true});
    reports.create('lcovonly').execute(report.createContext({
        dir: coverageDirectory,
        coverageMap
    }));

    const summary = coverageMap.getCoverageSummary();

    for (const [metric, threshold] of Object.entries(coverageThresholds)) {
        expect(summary[metric].pct, `${metric} coverage is below ${threshold}%`).toBeGreaterThanOrEqual(threshold);
    }
});
