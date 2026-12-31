import { copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Keep the installed plugin self-contained. Only maintainers need the Pro checkout.
const source = new URL('../../../RedactdPro/DOC.md', import.meta.url);
const bundled = new URL('../assets/redactd-docs.md', import.meta.url);
copyFileSync(source, bundled);
console.log('Updated bundled Redactd Docs from', fileURLToPath(source));
