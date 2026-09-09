const https = require('https');
const fs = require('fs');
const path = require('path');

const dir = 'client/public/vehicles';
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

const images = [
  { url: 'https://upload.wikimedia.org/wikipedia/commons/1/14/2018_Tesla_Model_S_75D.jpg', name: 'tesla.jpg' },
  { url: 'https://upload.wikimedia.org/wikipedia/commons/3/30/2020_Mahindra_Thar_LX.jpg', name: 'thar.jpg' },
  { url: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/2016_Toyota_Innova_2.0_G_wagon_%282017-09-29%29.jpg', name: 'innova.jpg' },
  { url: 'https://upload.wikimedia.org/wikipedia/commons/1/11/BMW_X5_xDrive40i_G05_IMG_0392.jpg', name: 'bmw.jpg' },
  { url: 'https://upload.wikimedia.org/wikipedia/commons/2/20/2020_Honda_City_1.5_RS_sedan_%28GN5%2C_20210214%29.jpg', name: 'honda.jpg' },
  { url: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Royal_Enfield_Classic_350.jpg', name: 'enfield.jpg' }
];

const download = (url, dest) => new Promise((resolve, reject) => {
  https.get(url, { headers: { 'User-Agent': 'CoolBot/1.0 (test@example.com)' } }, (res) => {
    if (res.statusCode === 301 || res.statusCode === 302) {
      return download(res.headers.location, dest).then(resolve).catch(reject);
    }
    if (res.statusCode !== 200) {
      return reject(new Error(`Status ${res.statusCode}`));
    }
    const file = fs.createWriteStream(dest);
    res.pipe(file);
    file.on('finish', () => { file.close(); resolve(); });
  }).on('error', reject);
});

async function run() {
  for (const img of images) {
    console.log(`Downloading ${img.name}...`);
    try {
      await download(img.url, path.join(dir, img.name));
    } catch (e) {
      console.error(`Failed ${img.name}:`, e);
    }
    await new Promise(r => setTimeout(r, 2000));
  }
}
run();
