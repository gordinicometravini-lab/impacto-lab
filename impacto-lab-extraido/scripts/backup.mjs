import fs from 'fs';
import path from 'path';
import { ZipArchive } from 'archiver';

const date = new Date().toISOString().split('T')[0];
const backupDir = 'E:/backups-impacto-lab';
if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });

const outPath = path.join(backupDir, `backup-${date}.zip`);
const output = fs.createWriteStream(outPath);
const archive = new ZipArchive();

output.on('close', () => console.log(`Respaldo creado: ${outPath}`));
archive.pipe(output);

archive.glob('**/*', {
  ignore: ['node_modules/**', 'dist/**', '.git/**', '.claude/**']
});

await archive.finalize();
