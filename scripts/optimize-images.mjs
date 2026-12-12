// Gera WebP otimizados em public/ a partir dos originais em assets-src/.
// Uso: node scripts/optimize-images.mjs
import sharp from 'sharp';

const hero = [['perfil1', 'perfil1'], ['perfil2', 'perfil2'], ['perfil3', 'perfil3']];
for (const [src, out] of hero) {
  const img = sharp(`assets-src/images/${src}.png`);
  await img.clone().resize({ width: 520 }).webp({ quality: 78 }).toFile(`public/images/${out}-520.webp`);
  await img.clone().resize({ width: 260 }).webp({ quality: 78 }).toFile(`public/images/${out}-260.webp`);
}
const projects = [['sistema_sgi', 'sgi'], ['barberxp', 'barberxp'], ['vox_master', 'voxmaster'], ['showing', 'showing'], ['printhelp', 'printhelp'], ['learning-studio', 'learning-studio'], ['learning-studio-inicio', 'learning-studio-inicio'], ['learning-studio-trilha', 'learning-studio-trilha'], ['learning-studio-acerto', 'learning-studio-acerto']];
for (const [src, out] of projects) {
  const img = sharp(`assets-src/projetos/${src}.png`);
  await img.clone().resize({ width: 1600 }).webp({ quality: 80 }).toFile(`public/projetos/${out}-1600.webp`);
  await img.clone().resize({ width: 800 }).webp({ quality: 80 }).toFile(`public/projetos/${out}-800.webp`);
}
console.log('ok');
