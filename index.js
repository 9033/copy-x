const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

function getFileHash(filePath) {
  const fileBuffer = fs.readFileSync(filePath);
  const hashSum = crypto.createHash('sha256');
  hashSum.update(fileBuffer);
  return hashSum.digest('hex');
}

function isSameFile(sourcePath, destPath) {
  try {
    const sourceStat = fs.statSync(sourcePath);
    const destStat = fs.statSync(destPath);

    if (sourceStat.size !== destStat.size) {
      return false;
    }

    const sourceHash = getFileHash(sourcePath);
    const destHash = getFileHash(destPath);

    return sourceHash === destHash;
  } catch (err) {
    return false;
  }
}

function copyFile(sourcePath, destPath) {
  const destDir = path.dirname(destPath);

  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  if (fs.existsSync(destPath) && isSameFile(sourcePath, destPath)) {
    console.log(`Skipping ${sourcePath} -> ${destPath} (already exists and identical)`);
    return;
  }

  fs.copyFileSync(sourcePath, destPath);
  console.log(`Copied ${sourcePath} -> ${destPath}`);
}

function copyDirectory(sourceDir, destDir) {
  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  const items = fs.readdirSync(sourceDir);

  for (const item of items) {
    const sourcePath = path.join(sourceDir, item);
    const destPath = path.join(destDir, item);

    const stat = fs.statSync(sourcePath);

    if (stat.isDirectory()) {
      copyDirectory(sourcePath, destPath);
    } else {
      copyFile(sourcePath, destPath);
    }
  }
}

function main() {
  const args = process.argv.slice(2);

  if (args.length !== 2) {
    console.error('Usage: node index.js <source> <destination>');
    process.exit(1);
  }

  const source = args[0];
  const destination = args[1];

  if (!fs.existsSync(source)) {
    console.error(`Source ${source} does not exist`);
    process.exit(1);
  }

  const sourceStat = fs.statSync(source);

  if (sourceStat.isDirectory()) {
    copyDirectory(source, destination);
  } else {
    const destPath = path.isAbsolute(destination) ? destination : path.join(process.cwd(), destination);
    if (fs.existsSync(destPath) && fs.statSync(destPath).isDirectory()) {
      const fileName = path.basename(source);
      copyFile(source, path.join(destPath, fileName));
    } else {
      copyFile(source, destPath);
    }
  }

  console.log('Copy operation completed.');
}

main();