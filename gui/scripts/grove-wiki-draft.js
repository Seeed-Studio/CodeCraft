/**
 * Legge le pagine Grove della wiki Seeed e scrive una bozza di catalogo.
 * Non tocca la paletta: le schede confermate stanno in src/lib/grove-catalog.js.
 *
 *   node scripts/grove-wiki-draft.js
 */

const fs = require('fs');
const path = require('path');

const WIKI = 'https://wiki.seeedstudio.com/';

const PAGES = [
    'Grove-Button',
    'Grove-Red_LED',
    'Grove-Relay',
    'Grove-Touch_Sensor',
    'Grove-Magnetic_Switch',
    'Grove-Tilt_Switch',
    'Grove-Rotary_Angle_Sensor',
    'Grove-Light_Sensor',
    'Grove-Sound_Sensor',
    'Grove-Temperature_Sensor',
    'Grove-Buzzer',
    'Grove-Vibration_Motor'
];

const CHECK = [
    'Grove-Servo',
    'Grove-Chainable_RGB_LED',
    'Grove-Mini_Fan',
    'Grove-Line_Finder',
    'Grove-Ultrasonic_Ranger',
    'Grove-PIR_Motion_Sensor',
    'Grove-TemperatureAndHumidity_Sensor',
    'Grove-Water_Sensor',
    'Grove-Temperature-Humidity-Sensor-DH20',
    'Grove-RTC'
];

function textOf (html) {
    return html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
}

function titleOf (html) {
    const match = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    if (!match) return '';
    return match[1].replace(/\s*\|\s*Seeed Studio Wiki\s*$/i, '').trim();
}

function sentenceOf (html) {
    const re = /<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/gi;
    let match;
    while ((match = re.exec(html))) {
        const plain = textOf(match[1]);
        if (plain.length > 40 && !/^step\s+\d/i.test(plain)) return plain.slice(0, 280);
    }
    return '';
}

function codeBlocks (html) {
    const blocks = [];
    const re = /<pre[\s\S]*?<\/pre>/gi;
    let match;
    while ((match = re.exec(html))) {
        const plain = textOf(match[0]);
        if (plain.length > 40) blocks.push(plain);
    }
    return blocks;
}

function guessModel (title, code) {
    const blob = (code || '').toLowerCase();
    const name = (title || '').toLowerCase();
    const outputName = /led|relay|buzzer|fan|motor|vibrator|vibration/.test(name);
    const inputName = /button|switch|touch|tilt|magnetic|pir|sensor|finder/.test(name);
    if (blob.includes('analogread')) return 'analog-in';
    if (blob.includes('wire.begin') && !blob.includes('digitalread') && !blob.includes('analogread')) return 'i2c';
    if (blob.includes('digitalread') && blob.includes('digitalwrite')) {
        if (outputName && !inputName) return 'digital-out';
        if (inputName) return 'digital-in';
    }
    if (blob.includes('digitalread')) return 'digital-in';
    if (blob.includes('digitalwrite')) return 'digital-out';
    return 'unknown';
}

function portFor (model) {
    if (model === 'analog-in') return {need: 'analog', wires: 1, port: 'Ingresso analogico'};
    if (model === 'digital-out') return {need: 'gpio', wires: 1, port: 'Uscita digitale, un filo'};
    if (model === 'digital-in') return {need: 'gpio', wires: 1, port: 'Ingresso digitale, un filo'};
    if (model === 'i2c') return {need: 'i2c', wires: 0, port: 'I2C, una presa'};
    return {need: null, wires: 0, port: ''};
}

async function load (slug) {
    const url = WIKI + slug + '/';
    const response = await fetch(url);
    if (!response.ok) return {slug, url, status: response.status};
    const html = await response.text();
    const title = titleOf(html);
    const codes = codeBlocks(html);
    const code = codes.join('\n');
    const model = guessModel(title, code);
    const port = portFor(model);
    return {
        slug,
        url,
        status: response.status,
        title,
        sentence: sentenceOf(html),
        model,
        need: port.need,
        wires: port.wires,
        port: port.port,
        hasCode: Boolean(code)
    };
}

async function main () {
    const drafts = [];
    for (const slug of PAGES) {
        const draft = await load(slug);
        drafts.push(draft);
        console.log(draft.status, draft.model, draft.title || draft.slug);
    }
    const outDir = path.join(__dirname, 'out');
    fs.mkdirSync(outDir, {recursive: true});
    const outFile = path.join(outDir, 'grove-drafts.json');
    fs.writeFileSync(outFile, JSON.stringify(drafts, null, 2));
    console.log('wrote', outFile);

    console.log('-- schede già in paletta --');
    for (const slug of CHECK) {
        const response = await fetch(WIKI + slug + '/');
        console.log(response.status, slug);
    }
}

main().catch(error => {
    console.error(error);
    process.exit(1);
});
