import fs from 'fs/promises'
import path from 'path'

async function main() {
  const clientDir = path.resolve('dist/client')
  const assetsDir = path.join(clientDir, 'assets')

  const files = await fs.readdir(assetsDir)
  const jsEntry = files.find((file) => /^index-[A-Za-z0-9_-]+\.js$/.test(file))
  const cssFiles = files.filter((file) => file.endsWith('.css'))

  if (!jsEntry) {
    throw new Error('Could not locate the client entry JavaScript file in dist/client/assets')
  }

  const cssLinks = cssFiles
    .map((file) => `<link rel="stylesheet" href="./assets/${file}">`)
    .join('\n    ')

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>SR Global Education — Study MBBS Abroad | Medical Admissions Expert</title>
    <meta name="description" content="SR Global Education helps Indian students gain admission to top medical universities in Philippines, Kazakhstan, Uzbekistan, Indonesia & more. Expert guidance for MBBS, Nursing, BDS & allied health courses abroad." />
    <meta name="keywords" content="MBBS abroad, study medicine abroad, medical university Philippines, MBBS Kazakhstan, Uzbekistan MBBS, Indian students abroad, SR Global Education" />
    <link rel="icon" href="./favicon.ico" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap" />
    ${cssLinks}
    <base href="./" />
  </head>
  <body>
    <script type="module" src="./assets/${jsEntry}"></script>
  </body>
</html>`

  await fs.writeFile(path.join(clientDir, 'index.html'), html, 'utf8')
  console.log('Generated dist/client/index.html')
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
