/**
 * push-to-github.mjs
 * Uses isomorphic-git (pure JS) to push the project to GitHub
 * without requiring system Git to be installed.
 *
 * Usage: node push-to-github.mjs <github-token>
 */

import { createRequire } from 'module'
import { fileURLToPath } from 'url'
import path from 'path'
import fs from 'fs'

const require = createRequire(import.meta.url)
const __dirname = path.dirname(fileURLToPath(import.meta.url))

// ── Install deps inline if missing ──────────────────────────────────────────
import { execSync } from 'child_process'

function ensurePackage(pkg) {
  try {
    require.resolve(pkg)
  } catch {
    console.log(`Installing ${pkg}...`)
    execSync(`npm install ${pkg}`, { stdio: 'inherit', cwd: __dirname })
  }
}

ensurePackage('isomorphic-git')
ensurePackage('isomorphic-git/http/node')

const git  = require('isomorphic-git')
const http = require('isomorphic-git/http/node')

// ── Config ────────────────────────────────────────────────────────────────────
const TOKEN  = process.argv[2]
const REMOTE = 'https://github.com/rafflimasrichan25-bit/DesaSarimukti.git'
const DIR    = path.resolve(path.dirname(fileURLToPath(import.meta.url)))

if (!TOKEN) {
  console.error('Usage: node push-to-github.mjs <github-personal-access-token>')
  process.exit(1)
}

async function main() {
  console.log('📁 Project dir:', DIR)

  // Init repo if .git does not exist
  if (!fs.existsSync(path.join(DIR, '.git'))) {
    console.log('🔧 Initializing git repository...')
    await git.init({ fs, dir: DIR, defaultBranch: 'main' })
  } else {
    console.log('✅ Git repo already initialized.')
  }

  // Set remote
  const remotes = await git.listRemotes({ fs, dir: DIR })
  if (!remotes.find(r => r.remote === 'origin')) {
    console.log('🔗 Adding remote origin...')
    await git.addRemote({ fs, dir: DIR, remote: 'origin', url: REMOTE })
  } else {
    await git.setConfig({ fs, dir: DIR, path: 'remote.origin.url', value: REMOTE })
    console.log('✅ Remote origin updated.')
  }

  // Stage all files
  console.log('📦 Staging all files...')
  await git.add({ fs, dir: DIR, filepath: '.' })

  const statusMatrix = await git.statusMatrix({ fs, dir: DIR })
  const staged = statusMatrix.filter(([, , ws]) => ws !== 1)
  console.log('✅ Files staged:', staged.length)

  // Commit
  console.log('💾 Creating commit...')
  const sha = await git.commit({
    fs,
    dir: DIR,
    message: 'feat: production deployment — EcoSari Village v1.0.0',
    author: {
      name: 'Pemerintah Desa Sarimukti',
      email: 'dev@sarimukti.desa.id',
    },
  })
  console.log('✅ Commit SHA:', sha)

  // Push
  console.log('🚀 Pushing to GitHub...')
  const result = await git.push({
    fs,
    http,
    dir: DIR,
    remote: 'origin',
    ref: 'main',
    onAuth: () => ({ username: TOKEN, password: TOKEN }),
    force: false,
  })

  if (result.ok) {
    console.log('')
    console.log('🎉 Successfully pushed to GitHub!')
    console.log('🔗 Repo: https://github.com/rafflimasrichan25-bit/DesaSarimukti')
  } else {
    console.error('❌ Push failed:', result.error)
    process.exit(1)
  }
}

main().catch(err => {
  console.error('❌ Error:', err.message)
  process.exit(1)
})
