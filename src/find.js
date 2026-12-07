const fs = require('fs');
const path = require('path');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const { parse } = require('@babel/parser');

function findImagesInJSX(content, filePath) {
  try {
    const ast = parser.parse(content, {
      sourceType: 'module',
      plugins: ['jsx', 'typescript'],
    });

    const issues = [];

    traverse(ast, {
      JSXElement(path) {
        if (path.node.openingElement.name.name === 'img') {
          const altAttr = path.node.openingElement.attributes.find(
            attr => attr.name && attr.name.name === 'alt'
          );

          if (!altAttr || (altAttr.value && altAttr.value.value.trim() === '')) {
            const lineNumber = path.node.loc.start.line;
            issues.push({
              file: filePath,
              line: lineNumber,
              message: !altAttr ? 'Missing alt attribute' : 'Empty alt attribute'
            });
          }
        }
      }
    });

    return issues;
  } catch (error) {
    console.error(`Error parsing ${filePath}:`, error.message);
    return [];
  }
}

function walkDir(dir, callback) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filepath = path.join(dir, file);
    const stats = fs.statSync(filepath);
    if (stats.isDirectory()) {
      walkDir(filepath, callback);
    } else if (stats.isFile()) {
      callback(filepath);
    }
  });
}

// Start the scan
const projectRoot = path.resolve(__dirname, '../src/pages');
const issues = [];

walkDir(projectRoot, (filepath) => {
  if (/\.(js|jsx|tsx)$/.test(filepath)) {
    const content = fs.readFileSync(filepath, 'utf-8');
    const fileIssues = findImagesInJSX(content, filepath);
    issues.push(...fileIssues);
  }
});

// Print results
if (issues.length > 0) {
  issues.forEach(issue => {
  });
} else {
  console.log('No issues found! All images have alt attributes.');
}