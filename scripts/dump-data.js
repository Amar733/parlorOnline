const fs = require('fs');
const path = require('path');

const API_BASE_URL = 'http://localhost:5002/api/cms';

const endpoints = [
  { name: 'services', url: '/home/services' },
  { name: 'testimonials', url: '/home/testimonials' },
  { name: 'faqs', url: '/home/faqs' },
  { name: 'beforeAfter', url: '/home/before_after' },
  { name: 'teamMembers', url: '/about/teamMembers' },
  { name: 'carousel', url: '/home/carousel' },
  { name: 'blog', url: '/home/blog' },
  { name: 'topbar', url: '/home/topbar' },
  { name: 'navbar', url: '/home/navbar' },
  { name: 'footer', url: '/home/footer' },
  { name: 'whyChooseUs', url: '/home/whyChooseUs' },
  { name: 'whyChooseUsHeader', url: '/home/whyChooseUsHeader' },
  { name: 'homepageAbout', url: '/home/homepage_about' },
  { name: 'newAbout', url: '/home/newAbout' },
  { name: 'settings', url: '/home/settings' },
];

async function dumpData() {
  const outputDir = path.join(__dirname, '..', 'data-dump');
  
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log('Starting data dump...\n');

  for (const endpoint of endpoints) {
    try {
      const url = `${API_BASE_URL}${endpoint.url}`;
      console.log(`Fetching: ${endpoint.name} from ${url}`);
      
      const response = await fetch(url);
      const data = await response.json();
      
      const filePath = path.join(outputDir, `${endpoint.name}.json`);
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
      
      console.log(`✓ Saved: ${endpoint.name}.json\n`);
    } catch (error) {
      console.error(`✗ Failed: ${endpoint.name} - ${error.message}\n`);
    }
  }

  console.log('Data dump completed!');
  console.log(`Files saved to: ${outputDir}`);
}

dumpData();
