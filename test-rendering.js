const http = require('http');

// Test different user agents to verify SSR/CSR behavior
const testCases = [
  {
    name: 'Google Bot',
    userAgent: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
    expectedRender: 'ssr'
  },
  {
    name: 'Facebook Bot',
    userAgent: 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)',
    expectedRender: 'ssr'
  },
  {
    name: 'Regular Chrome',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
    expectedRender: 'csr'
  },
  {
    name: 'LinkedIn Bot',
    userAgent: 'LinkedInBot/1.0 (compatible; Mozilla/5.0; Apache-HttpClient +http://www.linkedin.com)',
    expectedRender: 'ssr'
  }
];

const host = 'localhost';
const port = 3000;

async function testRendering() {
  console.log('🧪 Testing SSR/CSR Rendering Strategy\n');

  for (const testCase of testCases) {
    console.log(`Testing: ${testCase.name}`);
    console.log(`User Agent: ${testCase.userAgent.substring(0, 60)}...`);
    
    try {
      const response = await makeRequest(testCase.userAgent);
      
      // Check for render strategy indicators
      const hasSSRContent = response.includes('Server-Side Rendered') || 
                           response.includes('SEO Optimized: Yes');
      const hasCSRContent = response.includes('Client-Side Rendered') || 
                           response.includes('hydration');
      
      const actualRender = hasSSRContent ? 'ssr' : 'csr';
      const passed = actualRender === testCase.expectedRender;
      
      console.log(`Expected: ${testCase.expectedRender.toUpperCase()}`);
      console.log(`Actual: ${actualRender.toUpperCase()}`);
      console.log(`Status: ${passed ? '✅ PASS' : '❌ FAIL'}`);
      console.log('---\n');
      
    } catch (error) {
      console.log(`❌ ERROR: ${error.message}\n`);
    }
  }
}

function makeRequest(userAgent) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: host,
      port: port,
      path: '/',
      method: 'GET',
      headers: {
        'User-Agent': userAgent,
        'Host': 'site-a.com'
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        resolve(data);
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.end();
  });
}

// Run tests if server is available
testRendering().catch(console.error); 