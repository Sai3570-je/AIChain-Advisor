const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

function run(cmd) {
  console.log(`$ ${cmd}`);
  execSync(cmd, { stdio: 'inherit' });
}

(function main() {
  const outDir = path.join(__dirname, '..', 'dist');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);
  const zipName = `aichain-advisor-protocol-${Date.now()}.zip`;
  const zipPath = path.join(outDir, zipName);
  // Windows PowerShell Compress-Archive fallback if 7z/zip are unavailable
  if (process.platform === 'win32') {
    const ps = `powershell -NoProfile -ExecutionPolicy Bypass Compress-Archive -Force -Path contracts,hardhat.config.ts,scripts,test,package.json,tsconfig.json,.solhint.json -DestinationPath dist/${zipName}`;
    return run(ps);
  }
  run(`zip -r ${zipPath} contracts hardhat.config.ts scripts test package.json tsconfig.json .solhint.json`);
})();
