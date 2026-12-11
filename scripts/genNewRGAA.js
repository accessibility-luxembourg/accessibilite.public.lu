/* 
 * The RGAA source format is markdown since RGAA 4.1.1
 * this module reads the source files and transform it into JSON data which then can be used by our templates
 * Derived from https://github.com/DISIC/accessibilite.numerique.gouv.fr/tree/main/scripts 
 */

const fs = require('fs')
const MarkdownIt = require('markdown-it')
const yaml = require('yaml')
const cheerio = require('cheerio')
const en301549 = require('en301549-links')
const { slugify, slugifyRaweb2 } = require('./common.js')

const sortObject = o => Object.keys(o).sort().reduce((r, k) => (r[k] = o[k], r), {})

function parse(file, rgaaPath) {
    let meta = {}
	const data = fs.readFileSync(file, "utf-8")
    const content = mdCriteres((fm) => {meta = {... meta, ...fm}}, rgaaPath).render(data)

	return {'meta': meta, 'content': content}    
}

function shortCodes(content, criterion_label) {
    // internal function to be applied only to strings
    function _shortCodes(content) {
        // Handle shortcodes
        const critRegex = /\{% crit (?<topic>\d{1,2}).(?<crit>\d{1,2})\s+%\}/g // {% crit 12.10 %}
        const testRegex = /\{% test '(?<topic>\d{1,2}).(?<crit>\d{1,2}).(?<test>\d{1,2})'\s+%\}/g // {% test 2.10.3 %}
        const url = `criteres.html`
        const cleanedContent = content
        .replace(critRegex, `<a href="${url}#crit-$<topic>-$<crit>">${criterion_label} $<topic>.$<crit></a>`)
        .replace(testRegex, `<a href="${url}#test-$<topic>-$<crit>-$<test>">test $<topic>.$<crit>.$<test></a>`)
        return cleanedContent;
    }

    if (typeof content === 'object' && !Array.isArray(content) && content !== null) { // if content is an object
        for (key of Object.keys(content)) {
            content[key] = _shortCodes(content[key])
        }
    } else if (Array.isArray(content) && content !== null) { // if content is an array
        content = content.map(_shortCodes)
    } else if (typeof content === 'string') { // if content is a string
        content = _shortCodes(content)
    }
    return content
}

function parseTitle(file, rgaaPath) {
	return parse(file, rgaaPath).meta.title
}

function parseReferences(file, rgaaPath, folder, topicTitle) {
    const data = parse(file, rgaaPath)
    let wcag = []
    let norm = []
    if ('EN301549-V4' in data.meta || 'EN301549-V4' in data.meta || file.indexOf('raam2') !== -1) { // new references format
/*    example
EN301549-V4: 9.1.1.1
WCAG: 1.1.1
RAWEB1.1: 1.2
Techniques:
  - C9
  - F38
  - F39
  - G196
  - H67
ACT: 1
*/      
        let normCriterion = String(data.meta['EN301549-V4']).match(/\d{1,2}(?:\.\d{1,2}){0,3}/)[0];
        const norm = en301549.getTitle('4.1.1', normCriterion)
        let previous = ''
        let appt = false
        if (data.meta['RAWEB1.1'] != undefined) {
            previous = '' + data.meta['RAWEB1.1']
        } else {
            previous = '' + data.meta['RAAM1.1']
            appt = ''+data.meta['APPT']
        }
        result = {'refs': { wcag: data.meta.WCAG, techniques: data.meta.Techniques, standard: ''+normCriterion, norm: norm, RAWeb2: folder, RAWeb2TopicTitle: topicTitle, previous: previous, act: ''+data.meta['ACT'], appt: appt}, 'notes': shiftHeadingHierarchy(data.content, 1) }
    } else { // old references format
/* example 
WCAG:
  - successCriterion: 1.1.1
    title: Non-text Content
    level: A
  - successCriterion: 4.1.2
    title: Name, Role, Value
    level: A
Techniques:
  - ARIA4
  - C9
  - F38
  - F39
  - G196
  - H67
Norm:
  - criterion: 9.1.1.1
    title: Non-text Content
  - criterion: 9.4.1.2
    title: Name, Role, Value
*/
        if (Array.isArray(data.meta.WCAG)) {
            wcag = data.meta.WCAG.map((w) => {
                return `${w.successCriterion} ${w.title} (${w.level})`;
            });
        } 

        if (data.meta.Norm !== undefined) {
            if (Array.isArray(data.meta.Norm)) {
                norm = data.meta.Norm.map((w) => {
                    if (w.criterion === undefined) {
                        console.log(`EN criterion not found: ${w.criterion} ${file}`)
                    }
                    return `${w.criterion} ${w.title}`;
                });
            } else {
                norm = data.meta.Norm
            }
        }

        result = {'refs': { wcag, techniques: data.meta.Techniques, norm, previous: ''+data.meta['RAWEB1.1'] }, 'notes': shiftHeadingHierarchy(data.content, 1) }
    }
	return result
}

function parseTests(folderPath, rgaaPath) {
	const tests = {}
    const metho = {}

	const folders = fs.readdirSync(folderPath).filter(e => {return e.endsWith('.md')})
    //console.log(folders)
	folders.forEach((f, i) => {
        const data = parse(`${folderPath}/${i + 1}.md`, rgaaPath)
        if (data.meta.title === undefined) {
            console.error('Missing title in', `${folderPath}/${i + 1}.md`)
        }
        tests[i + 1] = data.meta.steps
            ? [data.meta.title, ...data.meta.steps]
            : [data.meta.title]
        metho[i + 1] = data.content.replace(/<hr\s*\/?>\s*<p>\s*RAWEB1\.1:[\s\S]*$/i, '').trim();
	});

	return {'tests':tests, 'metho': metho};
}

function mdCriteres(cbFM, rgaaPath) {
    return MarkdownIt({
        'html': true,
        'linkify': true,
        replaceLink: function (link, env) {
            if (!link.match(/^#test-\d|#crit-|https?:\/\/|\.\.|\./)) {
                return `${rgaaPath}glossaire.html${link}`
            }
            return link
        }
    }).use(require('markdown-it-replace-link')).use(require('markdown-it-attrs')).use(require('markdown-it-front-matter'), function(fm) { cbFM(yaml.parse(fm))})
}

function mdGlossary(cbFM) {
    return MarkdownIt({
    'html': true,
    'linkify': false,
    replaceLink: function (link, env) {
            if (link.match(/^#test-\d|^#crit-/)) {
                return 'criteres.html'+link
            }
            return link
        }
    }).use(require('markdown-it-replace-link')).use(require('markdown-it-attrs')).use(require('markdown-it-front-matter'), function(fm) { cbFM(yaml.parse(fm))})
}

function shiftHeadingHierarchy(html, shift) {
    const $ = cheerio.load(html)
    $('h1, h2, h3, h4, h5, h6').each((i,v) => {
        const newLevel = parseInt($(v).prop('tagName').substring(1)) + shift
        if (newLevel < 1 || newLevel > 6) {
            console.error(`shiftTitleHierarchy: inconsistent heading level: ${newLevel}`)
        }
        $(v).prop('tagName', `H${newLevel}`)
    })
    return $('body').html() 
}

function checkHeading(html) {
    if (html !== '') {
        const headings = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']
        const $ = cheerio.load(html)
        const firstTag = $('body > *:first-child').prop('tagName').toLowerCase()
        if (! headings.includes(firstTag)) {
            console.error('Warning: note should start with a heading', firstTag)
        }
    }
}

function generateCriteria(path, rgaaPath = '', sortBy = 'raweb', criterion_label = "critère") {
    // Init JSON data
    let jsonData = { topics: [] };
    const criteria = [];

    const CRITERIA_SOURCE = path + "/rgaa/criteres";

    const folders = fs.readdirSync(CRITERIA_SOURCE);

    // Order folders by topic + criterion number
    folders.sort((a, b) => {
        const [topicA, criteriumA] = a.split(".").map(Number);
        const [topicB, criteriumB] = b.split(".").map(Number);

        if (topicA == topicB) {
            return criteriumA - criteriumB;
        }

        return topicA - topicB;
    });

    // Clean unwanted files (`.DS_Store`...)
    const filteredFolders = folders.filter((f) => {
        return f.match(/\d\.\d/); // "X.X" where X are numbers
    });

    for (const folder of filteredFolders) {
        const testsPath = `${CRITERIA_SOURCE}/${folder}/tests`;
        let testData = { tests: [], metho: [] };
        if (fs.existsSync(testsPath)) { // tous les critères RAAM2 n'ont pas de tests, donc on ne peut pas parser les tests si le dossier n'existe pas
            testData = parseTests(`${CRITERIA_SOURCE}/${folder}/tests`, rgaaPath)
        }
        const RAWeb2topicTitle = Object.entries(require('../' + path + "/themes.json"))[parseInt(folder.split(".")[0]) - 1]
        const refData = parseReferences(`${CRITERIA_SOURCE}/${folder}/annexe.md`, rgaaPath, folder, RAWeb2topicTitle[1].title)
        checkHeading(refData.notes)
        refData.notes = shortCodes(refData.notes, criterion_label)
        testData.metho = shortCodes(testData.metho, criterion_label)
        let methoRAAM2 = '';
        if (testsPath.indexOf('raam2') !== -1) {
            methoRAAM2 = parse(`${CRITERIA_SOURCE}/${folder}/methodo.md`, rgaaPath)
            methoRAAM2.content = shortCodes(methoRAAM2.content, criterion_label)
        }
        // Build all criterion properties
        const criterionObject = {
            criterium: {
                number: folder,
                title: parseTitle(`${CRITERIA_SOURCE}/${folder}/index.md`, rgaaPath),
                tests: testData.tests,
                metho: testData.metho,
                references: refData.refs,
                notes: refData.notes,
                methodoRAAM2: methoRAAM2
            },
        };

        // Push to JSON data
        criteria.push(criterionObject);
    }

    if (sortBy == 'raweb') {
        // Organize criteria by RAWeb topic
        const topics = Object.entries(require('../' + path + "/themes.json")).map((t) => {
            const topicNumber = t[0];
            return {
                topic: t[1].title,
                number: Number(topicNumber),
                criteria: criteria
                    .filter((c) => {
                        return c.criterium.number.split(".")[0] === topicNumber;
                    })
                    .map((c) => {
                        return {
                            criterium: {
                                ...c.criterium,
                                number: Number(c.criterium.number.split(".")[1]),
                            },
                        };
                    }),
            };
        });
        jsonData.topics = topics;
    } else if (sortBy == 'EN') {
        // Organize criteria by topic from EN301549
        let enTopics = criteria.map(c => {
            if (c.criterium.references.standard !== undefined) {
                return parseInt(c.criterium.references.standard.split('.')[0]) // get the first number of the criterion id
            } else {
                console.log('EN301549 reference not found in ' + c.criterium.number)
                return 1
            }
        }) 
        enTopics = [...new Set(enTopics)] // remove duplicates
        enTopics = enTopics.sort((a,b) =>  a-b).map(t => ''+t) // convert to string
        let topics = {}
        enTopics.forEach(t =>  {topics[t] = en301549.getTitle('4.1.1', t)})

        topics = Object.entries(topics).map((t) => {
            const topicNumber = t[0];
            return {
                topic: t[1].replace(/^\d{1,2} /, ''), // we remove the topic number from the title
                number: Number(topicNumber),
                criteria: criteria
                    .filter((c) => {
                        if (c.criterium.references.standard !== undefined) {
                            return c.criterium.references.standard.split('.')[0] === topicNumber
                        } else {
                            return 0
                        }
                    }).sort((a, b) => a.criterium.references.standard.localeCompare(
                        b.criterium.references.standard,
                        undefined,
                        { numeric: true }
                    ))
                    .map((c) => {
                        return {
                            criterium: {
                                ...c.criterium,
                                number: c.criterium.references.standard.replace(/^\d{1,2}./, ''),
                            },
                        };
                    }),
            };
        });
        jsonData.topics = topics;        

    } else {
        console.error('unknown sort option')
    }

    return jsonData
}

/**
 * Builds a reverse index of the glossary links found in the criteria sources:
 * for each glossary anchor, the list of criteria (e.g. "1.1") whose markdown
 * (title, tests, methodology, notes) links to it.
 * @param {string} path - framework content path (e.g. ./content/fr/raweb2)
 * @returns {Object} map anchor => sorted array of criterion numbers
 */
function glossaryAnchors(markdown) {
    // markdown links to a local anchor: [text](#anchor) or [text](#anchor "title")
    // links to criteria / tests (#crit-…, #test-…) are not glossary links
    return [...markdown.matchAll(/\]\(\s*<?#([^)\s>]+)/g)]
        .map(m => m[1])
        .filter(anchor => !anchor.match(/^(crit|test)-\d/))
}

function glossaryCriteriaIndex(path) {
    const CRITERIA_SOURCE = path + "/rgaa/criteres"
    const index = {}
    if (!fs.existsSync(CRITERIA_SOURCE)) {
        return index
    }

    function collect(dir, criterion) {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const entryPath = `${dir}/${entry.name}`
            if (entry.isDirectory()) {
                collect(entryPath, criterion)
            } else if (entry.name.endsWith('.md')) {
                for (const anchor of glossaryAnchors(fs.readFileSync(entryPath, "utf-8"))) {
                    if (index[anchor] === undefined) {
                        index[anchor] = new Set()
                    }
                    index[anchor].add(criterion)
                }
            }
        }
    }

    fs.readdirSync(CRITERIA_SOURCE)
        .filter(f => f.match(/^\d{1,2}\.\d{1,2}$/))
        .forEach(f => collect(`${CRITERIA_SOURCE}/${f}`, f))

    const compare = (a, b) => a.localeCompare(b, undefined, { numeric: true })
    for (const anchor of Object.keys(index)) {
        index[anchor] = [...index[anchor]].sort(compare)
    }
    return index
}

function generateGlossary(path, criterion_label) {
    let meta = {}
    function cbfm(fm) {
        meta = {... meta, ...fm}
    }

    const GLOSSARY_SOURCE = path+"/rgaa/glossaire";

      // Init JSON
      let jsonData = {}

      // criteria referencing each glossary entry
      const criteriaIndex = glossaryCriteriaIndex(path)
      const usedAnchors = new Set()

      // Loop over files
      const files = fs.readdirSync(GLOSSARY_SOURCE);

      for (const file of files) {
        if (file.endsWith(".md")) {
          // console.log(`${GLOSSARY_SOURCE}/${file}`)
          const data = fs.readFileSync(`${GLOSSARY_SOURCE}/${file}`, "utf-8");
          const content = mdGlossary(cbfm).render(data)

          const title = meta.title
          // cleaning title from HTML
          const $ = cheerio.load(title)
          const id = $.text().trim().normalize("NFD").replace(/[\u0300-\u036f“”"]/g, "")

          cleanedContent = shortCodes(content, criterion_label)

        
          index = id[0]

          // Push to JSON data
          //console.log(index, id, title)
          if (jsonData[index] == undefined) {
            jsonData[index] = []
          }
          let anchor = ''
          if (path.includes('raweb1')) {
            anchor = slugify(id)
          } else {
            anchor = slugifyRaweb2(id)
          }
          
          usedAnchors.add(anchor)
          const criteria = criteriaIndex[anchor] || []
          // glossary entries this definition links to (used below to compute the reverse references)
          const links = [...new Set(glossaryAnchors(data))].filter(a => a !== anchor)
          jsonData[index].push({ id: id, anchor: anchor, title: title, body: cleanedContent, criteria: criteria, links: links, definitions: [] })
        }
      }

      Object.keys(criteriaIndex).filter(a => !usedAnchors.has(a)).forEach(a => {
        console.log(`Glossary anchor not found in ${GLOSSARY_SOURCE}: #${a} (criteria ${criteriaIndex[a].join(', ')})`)
      })

      // cross references between glossary entries: for each entry, the definitions which link to it
      const entries = Object.values(jsonData).flat()
      const byAnchor = Object.fromEntries(entries.map(e => [e.anchor, e]))
      for (const source of entries) {
        for (const a of source.links) {
          if (byAnchor[a] === undefined) {
            console.log(`Glossary anchor not found in ${GLOSSARY_SOURCE}: #${a} (definition "${source.id}")`)
          } else {
            byAnchor[a].definitions.push({ id: source.id, anchor: source.anchor, title: source.title })
          }
        }
      }
      for (const e of entries) {
        e.definitions.sort((a, b) => a.id.localeCompare(b.id))
        delete e.links
      }

  jsonData = sortObject(jsonData)
  Object.keys(jsonData).forEach(e => {
    jsonData[e] = jsonData[e].sort((a,b) => { return a.id.localeCompare(b.id)})
  })
  return jsonData
}

exports.generateCriteria = generateCriteria
exports.generateGlossary = generateGlossary