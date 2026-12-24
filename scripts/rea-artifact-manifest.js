const fs = require('node:fs');
const crypto = require('node:crypto');

const files = [
  'rea-evidence.json',
  'rea-multimodule-evidence.json',
  'rea-summary-view.json',
  'rea-module-page-0.json',
  'rea-module-page-1.json',
  'rea-chatgpt-brief.json',
  'REA_CHATGPT_BRIEF.md',
  'rea-multimodule-chatgpt-brief.json',
  'REA_CHATGPT_MULTIMODULE_BRIEF.md'
];

const manifest = {
  schema: 'elena.rea-artifact-manifest.v1',
  generated_at: new Date().toISOString(),
  files: files.map((path) => {
    if (!fs.existsSync(path)) throw new Error('Arquivo esperado ausente: ' + path);
    const bytes = fs.readFileSync(path);
    return {
      path,
      size_bytes: bytes.length,
      sha256: crypto.createHash('sha256').update(bytes).digest('hex')
    };
  })
};

fs.writeFileSync('rea-artifact-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
console.log('Manifesto validado:', manifest.files.length, 'arquivos');
for (const file of manifest.files) {
  console.log(file.path, file.size_bytes, file.sha256);
}
