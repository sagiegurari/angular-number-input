'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const fixtureDirectory = path.join(__dirname, 'fixtures', 'angular-1.8.3');
const manifest = require(path.join(fixtureDirectory, 'manifest.json'));

for (const fixture of Object.values(manifest)) {
    if (!fixture.file || !fixture.sha256) {
        continue;
    }

    const filePath = path.join(fixtureDirectory, fixture.file);
    const actualHash = crypto.createHash('sha256')
        .update(fs.readFileSync(filePath))
        .digest('hex');

    if (actualHash !== fixture.sha256) {
        throw new Error(`AngularJS test fixture integrity check failed: ${fixture.file}`);
    }
}
