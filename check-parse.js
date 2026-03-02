// Run this to test babel parsing
const fs = require('fs');
const path = require('path');

// Try to parse each source file
const files = [
    'src/App.js',
    'src/pages/Home.js',
    'src/components/home/HeroSection.js',
    'src/components/home/FeaturesSection.js',
    'src/components/home/StatsSection.js',
    'src/components/home/TestimonialsSection.js',
    'src/components/home/PricingSection.js',
    'src/__tests__/Home.test.js',
    'src/App.test.js',
];

const babelPath = path.join(process.cwd(), 'node_modules/@babel/parser');
const parser = require(babelPath);

files.forEach(f => {
    try {
        const src = fs.readFileSync(path.join(process.cwd(), f), 'utf8');
        parser.parse(src, {
            sourceType: 'module',
            plugins: ['jsx'],
        });
        console.log(`OK: ${f}`);
    } catch (e) {
        console.log(`FAIL: ${f}`);
        console.log(`  Error: ${e.message}`);
    }
});
