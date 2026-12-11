const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = __dirname;
const electronApp = path.join(root, 'node_modules/electron/dist/Electron.app');
const outApp = path.join(root, 'dist/XHH Desk.app');
const plist = path.join(outApp, 'Contents/Info.plist');

if (!fs.existsSync(electronApp)) {
  console.error('Electron.app 不存在，先运行 npm install');
  process.exit(1);
}

fs.rmSync(path.join(root, 'dist'), { recursive: true, force: true });
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
execSync(`ditto "${electronApp}" "${outApp}"`);

const oldBin = path.join(outApp, 'Contents/MacOS/Electron');
const newBin = path.join(outApp, 'Contents/MacOS/XHH Desk');
fs.renameSync(oldBin, newBin);

const set = (key, value) => execSync(`/usr/libexec/PlistBuddy -c "Set :${key} ${value}" "${plist}"`);
const add = (key, type, value) => {
  try { execSync(`/usr/libexec/PlistBuddy -c "Add :${key} ${type} ${value}" "${plist}"`); } catch (e) {}
};
set('CFBundleName', 'XHH Desk');
set('CFBundleDisplayName', 'XHH Desk');
set('CFBundleIdentifier', 'com.local.xhhdesk');
set('CFBundleExecutable', 'XHH Desk');
set('CFBundleShortVersionString', '0.1.0');
set('CFBundleVersion', '1');
add('LSApplicationCategoryType', 'string', 'public.app-category.productivity');
add('NSHighResolutionCapable', 'bool', 'true');

const appDir = path.join(outApp, 'Contents/Resources/app');
fs.mkdirSync(appDir, { recursive: true });
for (const f of ['package.json', 'main.js', 'preload.js', 'source-preload.js', 'skin.css', 'skin.js']) {
  fs.copyFileSync(path.join(root, f), path.join(appDir, f));
}

execSync(`codesign --force --deep --sign - "${outApp}"`);
execSync(`xattr -cr "${outApp}"`);

console.log('built:', outApp);
