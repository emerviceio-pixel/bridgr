import { copyFile, mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectDirectory = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outputDirectory = resolve(projectDirectory, 'dist')
const shellFile = resolve(outputDirectory, 'index.html')
const routes = ['about', 'services', 'projects', 'contact']

for (const route of routes) {
  const routeDirectory = resolve(outputDirectory, route)
  await mkdir(routeDirectory, { recursive: true })
  await Promise.all([
    copyFile(shellFile, resolve(outputDirectory, `${route}.html`)),
    copyFile(shellFile, resolve(routeDirectory, 'index.html')),
  ])
}