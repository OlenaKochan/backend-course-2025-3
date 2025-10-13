const { program } = require('commander');
const fs = require('fs');

program 
     .option('-i, --input <path>', 'path to input JSON file')
     .option('-o, --output <path>', 'path to output file')
     .option('-d, --display', 'display result in console')
     .option('-D, --date', 'show date before distance and airtime')
     .option('-a, --airtime <min>', 'show only records with AIR_TIME > min', parseFloat);

program.parse();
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
lines = lines.slice(0, 10000);

let data = lines.map(line => JSON.parse(line));

if (options.airtime) {
  data = data.filter(rec => rec.AIR_TIME > options.airtime);
}

let result = data.map(rec =>
  (options.date ? rec.FL_DATE + ' ' : '') + rec.AIR_TIME + ' ' + rec.DISTANCE
);

result = result.join('\n');

if (options.output) {
    fs.writeFileSync(options.output, result)
}

if (options.display) {
    console.log(result)
}
