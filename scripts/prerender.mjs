import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createServer } from 'vite'

const root = resolve(process.cwd())
const outputFile = resolve(root, 'dist', 'index.html')
const profileOutputFile = resolve(root, 'dist', 'profile.html')
const assetsDirectory = resolve(root, 'dist', 'assets')

const vite = await createServer({
  root,
  server: {
    middlewareMode: true,
  },
  appType: 'custom',
})

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx')
  const assetFiles = await readdir(assetsDirectory)
  const doctorPhotoFile = assetFiles.find(
    (file) => file.startsWith('dr-girish-') && file.endsWith('.jpg'),
  )

  if (!doctorPhotoFile) {
    throw new Error('Bundled doctor photo was not found in dist/assets')
  }

  const homepageHtml = await readFile(outputFile, 'utf8')
  const homepageAppHtml = render('/').replaceAll(
    '/src/assets/dr-girish.jpg',
    `./assets/${doctorPhotoFile}`,
  )
  const prerenderedHomepage = homepageHtml.replace(
    '<div id="root"></div>',
    `<div id="root">${homepageAppHtml}</div>`,
  )

  const profileHtml = (await readFile(profileOutputFile, 'utf8'))
    .replaceAll('./assets/', '../assets/')
    .replaceAll('href="./favicon.svg"', 'href="../favicon.svg"')
    .replaceAll('href="./site.webmanifest"', 'href="../site.webmanifest"')
  const profileAppHtml = render('/profile/').replaceAll(
    '/src/assets/dr-girish.jpg',
    `../assets/${doctorPhotoFile}`,
  )
  const prerenderedProfile = profileHtml.replace(
    '<div id="root"></div>',
    `<div id="root">${profileAppHtml}</div>`,
  )

  await writeFile(outputFile, prerenderedHomepage)
  await mkdir(resolve(root, 'dist', 'profile'), { recursive: true })
  await writeFile(resolve(root, 'dist', 'profile', 'index.html'), prerenderedProfile)
  console.log('Prerendered the homepage and profile page')
} finally {
  await vite.close()
}
