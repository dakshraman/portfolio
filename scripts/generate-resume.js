/*
 * The approved two-page CV at public/Raman-Daksh.pdf is the authoritative
 * resume artifact. This command verifies that artifact instead of regenerating
 * the former single-page design. An optional new output path exports a
 * byte-identical copy without overwriting an existing file.
 */
async function main() {
  const [{ default: fs }, { default: path }, { createHash }] = await Promise.all([
    import('node:fs'),
    import('node:path'),
    import('node:crypto'),
  ]);
  const approvedPath = path.join(__dirname, '../public/Raman-Daksh.pdf');
  const approvedHash = '12a77da3ab944674ca7b1e6c6c9612d43a91cd5e8fe3a342df784bad52a019de';
  const bytes = fs.readFileSync(approvedPath);
  const hash = createHash('sha256').update(bytes).digest('hex');
  if (hash !== approvedHash || !bytes.subarray(0, 5).equals(Buffer.from('%PDF-'))) {
    throw new Error('The tracked resume is not the approved PDF. Review the new resume and update its checksum before exporting.');
  }

  const output = process.argv[2] ? path.resolve(process.argv[2]) : approvedPath;
  if (output !== approvedPath) {
    fs.copyFileSync(approvedPath, output, fs.constants.COPYFILE_EXCL);
    console.log('Exported byte-identical approved PDF:', output);
  } else {
    console.log('Verified approved two-page resume:', approvedPath);
  }
  console.log('SHA-256:', hash);
}
main().catch((err) => { console.error(err.message); process.exitCode = 1; });
