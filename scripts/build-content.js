#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

const ROOT = path.join(__dirname, '..');

function readYaml(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  return yaml.load(raw);
}

function loadFolder(relativeDir) {
  const dir = path.join(ROOT, relativeDir);

  if (!fs.existsSync(dir)) {
    return [];
  }

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.yml') || file.endsWith('.yaml'))
    .map((file) => {
      const data = readYaml(path.join(dir, file));
      return {
        ...data,
        slug: file.replace(/\.(yml|yaml)$/, ''),
      };
    })
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999));
}

const site = {
  hero: readYaml(path.join(ROOT, 'content/hero.yml')),
  services: loadFolder('content/services'),
  projects: loadFolder('content/projects'),
  trust: readYaml(path.join(ROOT, 'content/trust.yml')),
  about: readYaml(path.join(ROOT, 'content/about.yml')),
  contact: readYaml(path.join(ROOT, 'content/contact.yml')),
};

const outDir = path.join(ROOT, 'data');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'site.json'), JSON.stringify(site, null, 2));

console.log('Built data/site.json from content/');
