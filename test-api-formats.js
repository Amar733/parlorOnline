const API_BASE_URL = 'https://apis.99clinix.com/api/cms';

const apis = [
  { name: 'carousel', url: `${API_BASE_URL}/home/carousel` },
  { name: 'services', url: `${API_BASE_URL}/home/services` },
  { name: 'whatWeDo', url: `${API_BASE_URL}/home/whatWeDo` },
  { name: 'testimonials', url: `${API_BASE_URL}/home/testimonials` },
  { name: 'testimonialsHeader', url: `${API_BASE_URL}/home/testimonialsHeader` },
  { name: 'teamMembers', url: `${API_BASE_URL}/about/teamMembers` },
  { name: 'teamHeader', url: `${API_BASE_URL}/about/teamHeader` },
  { name: 'faqs', url: `${API_BASE_URL}/home/faqs` },
  { name: 'faqHeader', url: `${API_BASE_URL}/home/faqHeader` },
  { name: 'beforeAfter', url: `${API_BASE_URL}/home/before_after` },
  { name: 'beforeAfterHeader', url: `${API_BASE_URL}/home/beforeAfterHeader` },
  { name: 'blog', url: `${API_BASE_URL}/home/blog` },
  { name: 'blogHeader', url: `${API_BASE_URL}/home/blogHeader` },
  { name: 'whyChooseUsHeader', url: `${API_BASE_URL}/home/whyChooseUsHeader` },
  { name: 'whyChooseUs', url: `${API_BASE_URL}/home/whyChooseUs` },
  { name: 'homepageAbout', url: `${API_BASE_URL}/home/homepage_about` },
];

async function testAPI(api) {
  try {
    const response = await fetch(api.url);
    const data = await response.json();
    
    console.log(`\n${'='.repeat(60)}`);
    console.log(`API: ${api.name}`);
    console.log(`URL: ${api.url}`);
    console.log(`Status: ${response.status}`);
    console.log(`Data Type: ${typeof data.data}`);
    console.log(`Is Array: ${Array.isArray(data.data)}`);
    console.log(`Data Structure:`, JSON.stringify(data, null, 2).substring(0, 500));
    
    if (data.data) {
      if (Array.isArray(data.data)) {
        console.log(`Array Length: ${data.data.length}`);
        if (data.data.length > 0) {
          console.log(`First Item Keys:`, Object.keys(data.data[0]));
        }
      } else if (typeof data.data === 'object') {
        console.log(`Object Keys:`, Object.keys(data.data));
        if (data.data.slides) {
          console.log(`Has slides array: ${Array.isArray(data.data.slides)}, Length: ${data.data.slides?.length}`);
        }
        if (data.data.services) {
          console.log(`Has services array: ${Array.isArray(data.data.services)}, Length: ${data.data.services?.length}`);
        }
      }
    }
    
    return { name: api.name, success: true, data };
  } catch (error) {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`API: ${api.name}`);
    console.log(`URL: ${api.url}`);
    console.log(`ERROR:`, error.message);
    return { name: api.name, success: false, error: error.message };
  }
}

async function testAllAPIs() {
  console.log('Testing all API endpoints...\n');
  
  const results = [];
  for (const api of apis) {
    const result = await testAPI(api);
    results.push(result);
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  
  console.log(`\n${'='.repeat(60)}`);
  console.log('SUMMARY');
  console.log(`${'='.repeat(60)}`);
  results.forEach(r => {
    console.log(`${r.name}: ${r.success ? '✓ SUCCESS' : '✗ FAILED'}`);
  });
}

testAllAPIs();
