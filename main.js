const { program } = require('commander');
const fs = require('fs');

program 
     .option('-i, --input <path>', 'path to input JSON file')
     .option('-o, --output <path>', 'path to output file')
     .option('-d, --display', 'display result in console')
     .option('--date', 'show date before distance and airtime')
     .option('--airtime <min>', 'show only records with AIR_TIME > min', parseFloat);


program.parse(process.argv);
const options = program.opts();

if (!options.input) {
    console.error('Please, specify input file');
    process.exit(1);
}

if (!fs.existsSync(options.input)) {
    console.error('Cannot find input file');
    process.exit(1);
}

let lines = fs.readFileSync(options.input, 'utf-8').split('\n');
lines = lines.slice(0, 1000);
let data = lines
  .filter(line => line.trim() !== '')
  .map(line => JSON.parse(line));

if (options.airtime) {
  data = data.filter(rec => rec.AIR_TIME > options.airtime);
}

const outputLines = data.map(rec => {
  const parts = [];
  if (options.date) parts.push(rec.FL_DATE);
  parts.push(rec.AIR_TIME, rec.DISTANCE);
  return parts.join(' ');
});

const result = outputLines.join('\n');

if (options.output) {
    fs.writeFileSync(options.output, result)
}

if (options.display) {
    console.log(result)
}
