'use strict';

let msg;

const fetch_headers = {
    'Accept': 'application/json',
    'Content-Type': 'application/x-www-form-urlencoded'
}

function findRule(sheet, selector) {
    return [...sheet.cssRules].find(r => r.selectorText === selector);
}

function addelt (type, appendTo, textNode, attrType, attrValue) {    // generic function to create new DOM elements
  const newElement = document.createElement(type);
  appendTo.appendChild(newElement);
  if (arguments.length > 4) {
    Object.keys(attrType).forEach(function (key) {
      newElement.setAttribute(attrType[key], attrValue[key]);
    });
  }
  if (textNode !== null && arguments.length > 2) { newElement.textContent = textNode; }
}

function getEvolution () {
    fetch('https://observatoire.accessibilite.public.lu/api/1/compliance_evolution', {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/x-www-form-urlencoded'
            }
    })
    .then(response => response.json())
    .then(response => displayEvolution(response))
}

function displayEvolution (output) {
    const sheet = document.querySelector('style[id="evolutionStyle"]').sheet;
    const chartCats = ['inDepth', 'simplified', 'mobile'];
    const distinctYears = [...new Set(output.map(year => year.AuditYear))];
    const rule = findRule(sheet, '#evoResults');
    document.getElementById("evoResults-title").textContent = msg['Home.evolution.title'];
    const output_box = document.getElementById("evoResults");
    rule.style.setProperty('--years', distinctYears.length);
    output_box.innerHTML = '';
    addelt("caption", output_box, msg['Home.evolution.caption'], ['id'], ['linechart-caption']);
    addelt("thead", output_box);
    addelt("tr", output_box.lastChild);
    addelt("th", output_box.lastChild.lastChild, msg['Home.evolution.auditType'], ['scope'], ['col']);
    distinctYears.forEach((year) => {
        addelt("th", output_box.lastChild.lastChild, year, ['scope'], ['col']);
    });
    addelt("tbody", output_box);
    chartCats.forEach((cat) => {
        addelt("tr", output_box.lastChild);
        addelt("th", output_box.lastChild.lastChild, null, ['scope'], ['row']);
        addelt("button", output_box.lastChild.lastChild.lastChild, msg['Home.evolution.' + cat], ['id', 'aria-checked', 'role'], ['linechart-' + cat, 'true', 'switch']);
        distinctYears.forEach((year) => {
            const chartValue = output.find((item) => item.AuditYear === year && item.AuditType === chartCats.indexOf(cat) + 1)?.AvgComplianceRate ?? '';
            addelt("td", output_box.lastChild.lastChild, chartValue, ['data-pct'], [chartValue]);
            const rule = findRule(sheet, '#evoResults tbody tr:nth-of-type(' + (chartCats.indexOf(cat) + 1) + ')');
            rule.style.setProperty('--' + (distinctYears.indexOf(year) + 1), chartValue);
        });
        document.getElementById("linechart-" + cat).addEventListener("click", (elt) => {
            document.querySelector(".linechart tbody tr:nth-of-type(" + (chartCats.indexOf(cat) + 1) + ")").classList.toggle("off");
        });
    });
}

function getTop10 (year_in, year_out, audit_type) {
    const data = new URLSearchParams();
    data.append('in', year_in);
    data.append('out', year_out);
    data.append('type', audit_type);
    fetch('https://observatoire.accessibilite.public.lu/api/1/audits.php?' + data, {
            method: 'GET',
            headers: fetch_headers
    })
    .then(response => response.json())
    .then(response => displayTop10(response, audit_type))
}

function displayTop10 (output, audit_type) {
    const output_box = document.getElementById("top10results-" + audit_type);
    output_box.innerHTML = '';
    let counter = 1;
    output.forEach (function (elt) {
        addelt("tr", output_box);
        output_box.lastChild.style.setProperty('--ratio', elt.ComplianceRate / 100);
        addelt("td", output_box.lastChild, counter++);
        addelt("td", output_box.lastChild);
        addelt("a", output_box.lastChild.lastChild, elt["Inventory.NameFr"], ["href", "lang"], ["https://observatoire.accessibilite.public.lu/fr/details_" + elt.AuditId, elt["Inventory.Lang"]]);
        addelt("td", output_box.lastChild, Math.round(elt.ComplianceRate) + '\u00A0%');
    });
}

function getAL (year_in, year_out, audit_type) {
    const data = new URLSearchParams();
    data.append('in', year_in);
    data.append('out', year_out);
    data.append('type', audit_type);
    fetch('https://observatoire.accessibilite.public.lu/api/1/compliance_admin_level.php?' + data, {
            method: 'GET',
            headers: fetch_headers
    })
    .then(response => response.json())
    .then(response => displayAL(response))
}

function displayAL (output) {
    const output_box = document.getElementById("ALresults");
    let stateValue, citiesValue, othersValue, stateData, citiesData, othersData;
    output_box.innerHTML = '';
    addelt("tr", output_box);
    if (output.state == null) {
        stateValue = "NA";
        stateData = 10;
    } else {
        stateValue = Math.round(output.state) + "%";
        stateData = Math.round(output.state);
    }
    if (output.cities == null) {
        citiesValue = "NA";
        citiesData = 10;
    } else {
        citiesValue = Math.round(output.cities) + "%";
        citiesData = Math.round(output.cities);
    }
    if (output.others == null) {
        othersValue = "NA";
        othersData = 10;
    } else {
        othersValue = Math.round(output.others) + "%";
        othersData = Math.round(output.others);
    }
    addelt("td", output_box.lastChild, stateValue);
    output_box.lastChild.lastChild.style.setProperty('--value', stateData);
    addelt("td", output_box.lastChild, citiesValue);
    output_box.lastChild.lastChild.style.setProperty('--value', citiesData);
    addelt("td", output_box.lastChild, othersValue);
    output_box.lastChild.lastChild.style.setProperty('--value', othersData);
}

document.addEventListener("DOMContentLoaded", () => {
  window.langPackPromise = fetch('https://observatoire.accessibilite.public.lu/resources/lang-' + document.documentElement.lang.slice(0,2) + '.json', {
          method: 'GET',
          headers: fetch_headers
  })
  .then(response => response.json())
  .then(data => {
    msg = data;
    document.dispatchEvent(new Event('langPackLoaded'));
  })
  window.langPackPromise.then(() => {
    getEvolution();
    getTop10(2026, 2026, 1);
    getTop10(2026, 2026, 3);
    getAL(2026, 2026, 1);
  });
});