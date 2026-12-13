import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { createServer } from 'vite'

const root = resolve(process.cwd())
const outputFile = resolve(root, 'dist', 'index.html')
const profileOutputFile = resolve(root, 'dist', 'profile.html')

const vite = await createServer({
  root,
  server: {
    middlewareMode: true,
  },
  appType: 'custom',
})

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx')
  const homepageHtml = await readFile(outputFile, 'utf8')
  const homepageAppHtml = render('/')
  const prerenderedHomepage = homepageHtml.replace(
    '<div id="root"></div>',
    `<div id="root">${homepageAppHtml}</div>`,
  )

  const profileHtml = (await readFile(profileOutputFile, 'utf8'))
    .replaceAll('./assets/', '../assets/')
    .replaceAll('href="./favicon.svg"', 'href="../favicon.svg"')
    .replaceAll('href="./site.webmanifest"', 'href="../site.webmanifest"')
  const profileAppHtml = render('/profile/')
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
