import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const MODULE_ID = 'virtual:mdi-icons';
const RESOLVED_ID = '\0' + MODULE_ID;

const toExportName = (name) =>
  name.split('-').map((part, i) => (i ? part[0].toUpperCase() + part.slice(1) : part)).join('');

async function listSourceFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(entries.map((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? listSourceFiles(path) : [path];
  }));
  return files.flat().filter((file) => /\.(vue|js)$/.test(file));
}

/**
 * 只把網站真的有用到的圖示打包進去（SVG 路徑），不用再下載整套 MDI 字型。
 * 建置時會掃描 src 裡的 "mdi-xxx" 名稱，所以新增圖示照平常寫 mdi-xxx 就好。
 */
export function mdiIcons({ srcDir, aliasFile }) {
  let isBuild = false;

  return {
    name: 'mdi-icons',
    configResolved(config) {
      isBuild = config.command === 'build';
    },
    resolveId(id) {
      return id === MODULE_ID ? RESOLVED_ID : null;
    },
    async load(id) {
      if (id !== RESOLVED_ID) return null;

      // 開發時直接給全部圖示，加新圖示不用重開伺服器
      if (!isBuild) {
        return `import * as all from '@mdi/js';
          export default (name) => all[name.split('-').map((p, i) => i ? p[0].toUpperCase() + p.slice(1) : p).join('')];`;
      }

      const all = await import('@mdi/js');
      const names = new Set();
      for (const file of [...await listSourceFiles(srcDir), aliasFile]) {
        for (const [name] of (await readFile(file, 'utf-8')).matchAll(/\bmdi-[a-z0-9]+(?:-[a-z0-9]+)*/g)) {
          names.add(name);
        }
      }

      const icons = {};
      for (const name of [...names].sort()) {
        const path = all[toExportName(name)];
        if (path) icons[name] = path;
        else if (name !== 'mdi-svg' && name !== 'mdi-icons') this.warn(`找不到圖示 ${name}`);
      }
      return `const icons = ${JSON.stringify(icons)};\nexport default (name) => icons[name];`;
    },
  };
}
