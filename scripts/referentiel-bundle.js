#!/usr/bin/env node
/*
 * Concatène les fichiers Markdown d'un référentiel (RAWeb 2, RAAM 2…) pour la
 * traduction : un fichier pour les critères, un fichier pour le glossaire.
 * Fait aussi l'opération inverse.
 *
 * Usage :
 *   node scripts/referentiel-bundle.js concat <dossier-référentiel> <criteres.md> <glossaire.md>
 *   node scripts/referentiel-bundle.js split  <fichier.md> <dossier-destination> [--dry-run]
 *
 * Exemples :
 *   node scripts/referentiel-bundle.js concat content/fr/raweb2 raweb2-criteres-fr.md raweb2-glossaire-fr.md
 *   node scripts/referentiel-bundle.js split  raweb2-criteres-en.md content/en/raweb2
 *   node scripts/referentiel-bundle.js split  raweb2-glossaire-en.md content/en/raweb2
 *
 * Ordre (celui du site, cf. scripts/genNewRGAA.js) :
 *   - critères par thématique puis numéro ; dans un critère : index.md (énoncé),
 *     tests/1.md…tests/n.md, methodo.md (RAAM), annexe.md (notes et références) ;
 *   - glossaire par ordre alphabétique du titre de l'entrée, sans tenir compte
 *     des accents.
 *
 * Chaque fichier est encadré par des marqueurs (commentaires HTML, conservés par
 * les outils de traduction) contenant son chemin relatif au dossier du référentiel :
 *
 *   <!-- DEBUT FICHIER : rgaa/criteres/1.1/index.md -->
 *   …contenu…
 *   <!-- FIN FICHIER : rgaa/criteres/1.1/index.md -->
 *
 * L'attribut « sans-fin-de-ligne » sur le marqueur de début indique que le fichier
 * d'origine ne se termine pas par un saut de ligne : l'aller-retour est exact.
 */
'use strict'

const fs = require('fs')
const path = require('path')
const yaml = require('js-yaml')

const BEGIN = 'DEBUT FICHIER'
const END = 'FIN FICHIER'
const NOEOL = 'sans-fin-de-ligne'
const MARKER_RE = /^<!-- (DEBUT FICHIER|FIN FICHIER) : (\S+)( sans-fin-de-ligne)? -->$/

// Tri naturel : 1.2 avant 1.10, tests/2.md avant tests/10.md
const collator = new Intl.Collator('fr', { numeric: true, sensitivity: 'base' })

// Ordre des fichiers au sein d'un critère, comme sur le site
function rank (rel) {
  const base = path.basename(rel)
  if (path.basename(path.dirname(rel)) === 'tests') return 1
  return { 'index.md': 0, 'methodo.md': 2, 'annexe.md': 3 }[base] ?? 4
}

function walk (dir) {
  const out = []
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) out.push(...walk(p))
    else if (e.isFile() && e.name.endsWith('.md')) out.push(p)
  }
  return out
}

function compareCriteria (a, b) {
  // a, b : chemins relatifs « rgaa/criteres/<n.m>/… »
  const ca = a.split('/')[2]
  const cb = b.split('/')[2]
  if (ca !== cb) return collator.compare(ca, cb)
  const ra = rank(a)
  const rb = rank(b)
  if (ra !== rb) return ra - rb
  return collator.compare(a, b)
}

// Titre d'une entrée du glossaire, sans balises, accents ni guillemets
// (même clé que l'identifiant calculé par generateGlossary)
function glossaryKey (root, rel) {
  const content = fs.readFileSync(path.join(root, rel), 'utf8')
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(content)
  const title = m && (yaml.load(m[1]) || {}).title
  if (!title) fail(`Titre manquant dans ${rel}`)
  return String(title).replace(/<[^>]*>/g, '').trim()
    .normalize('NFD').replace(/[\u0300-\u036f“”"]/g, '')
}

function concat (root, criteriaOutput, glossaryOutput) {
  const rgaa = path.join(root, 'rgaa')
  for (const d of ['criteres', 'glossaire']) {
    if (!fs.existsSync(path.join(rgaa, d))) fail(`Dossier introuvable : ${path.join(rgaa, d)}`)
  }
  const rel = p => path.relative(root, p).split(path.sep).join('/')

  const criteria = walk(path.join(rgaa, 'criteres')).map(rel).sort(compareCriteria)
  writeBundle(root, criteria, criteriaOutput)

  const keys = new Map(walk(path.join(rgaa, 'glossaire')).map(rel).map(f => [f, glossaryKey(root, f)]))
  const glossary = [...keys.keys()].sort((a, b) =>
    keys.get(a).localeCompare(keys.get(b), 'fr', { sensitivity: 'base' }) || collator.compare(a, b))
  writeBundle(root, glossary, glossaryOutput)
}

function writeBundle (root, files, output) {
  const parts = []
  for (const f of files) {
    if (/\s/.test(f)) fail(`Chemin avec espace non pris en charge : ${f}`)
    let content = fs.readFileSync(path.join(root, f), 'utf8')
    if (content.split('\n').some(l => MARKER_RE.test(l.trim()))) {
      fail(`Le fichier contient déjà un marqueur : ${f}`)
    }
    const eol = content.endsWith('\n')
    if (!eol) content += '\n'
    parts.push(`<!-- ${BEGIN} : ${f}${eol ? '' : ' ' + NOEOL} -->\n${content}<!-- ${END} : ${f} -->\n`)
  }
  fs.writeFileSync(output, parts.join('\n'))
  console.log(`${files.length} fichiers concaténés dans ${output}`)
}

function split (input, dest, dryRun) {
  const lines = fs.readFileSync(input, 'utf8').split('\n')
  const files = []
  let current = null

  lines.forEach((line, i) => {
    const m = MARKER_RE.exec(line.trim())
    const where = `${input}:${i + 1}`
    if (!m) {
      if (current) current.lines.push(line)
      else if (line.trim() !== '') fail(`${where} : texte hors d'un bloc de fichier`)
      return
    }
    const [, kind, file, noeol] = m
    if (kind === BEGIN) {
      if (current) fail(`${where} : début de « ${file} » alors que « ${current.file} » n'est pas fermé`)
      current = { file, noeol: Boolean(noeol), lines: [] }
    } else {
      if (!current) fail(`${where} : fin de « ${file} » sans début`)
      if (current.file !== file) fail(`${where} : fin de « ${file} » mais « ${current.file} » est ouvert`)
      files.push(current)
      current = null
    }
  })
  if (current) fail(`Fin de fichier atteinte, « ${current.file} » n'est pas fermé`)

  const seen = new Set()
  for (const f of files) {
    const norm = path.posix.normalize(f.file)
    if (norm.startsWith('../') || path.posix.isAbsolute(norm)) fail(`Chemin hors du dossier : ${f.file}`)
    if (seen.has(norm)) fail(`Fichier présent deux fois : ${f.file}`)
    seen.add(norm)
  }

  for (const f of files) {
    let content = f.lines.join('\n') + '\n'
    if (f.noeol) content = content.slice(0, -1)
    const target = path.join(dest, ...f.file.split('/'))
    if (!dryRun) {
      fs.mkdirSync(path.dirname(target), { recursive: true })
      fs.writeFileSync(target, content)
    }
  }
  console.log(`${files.length} fichiers ${dryRun ? 'à écrire (simulation)' : 'écrits'} dans ${dest}`)
}

function fail (msg) {
  console.error(`Erreur : ${msg}`)
  process.exit(1)
}

function usage () {
  console.error(`Usage :
  node scripts/referentiel-bundle.js concat <dossier-référentiel> <criteres.md> <glossaire.md>
  node scripts/referentiel-bundle.js split  <fichier.md> <dossier-destination> [--dry-run]`)
  process.exit(1)
}

const args = process.argv.slice(2)
const flags = new Set(args.filter(a => a.startsWith('--')))
const [cmd, a, b, c] = args.filter(a => !a.startsWith('--'))
if (!a || !b) usage()
if (cmd === 'concat' && c) concat(a, b, c)
else if (cmd === 'split') split(a, b, flags.has('--dry-run'))
else usage()
