require('dotenv').config();
const KiteConnect = require('kiteconnect').KiteConnect;

const kite = new KiteConnect({
  api_key: process.env.KITE_API_KEY
});

console.log('==============================================');
console.log('Kite Connect - Access Token Generator');
console.log('==============================================\n');

// Step 1: Show login URL
console.log('STEP 1: Open this URL in your browser and login:\n');
const loginURL = kite.getLoginURL();
console.log(loginURL);
console.log('\n==============================================\n');

// Step 2: Instructions
console.log('STEP 2: After login, you will be redirected to a URL like:');
console.log('http://127.0.0.1/?request_token=XXXXX&action=login&status=success\n');
console.log('Copy the request_token value from that URL\n');
console.log('==============================================\n');

// Step 3: Generate session
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('STEP 3: Paste the request_token here: ', async (requestToken) => {
  try {
    console.log('\nGenerating access token...\n');
    
    const session = await kite.generateSession(requestToken, process.env.KITE_API_SECRET);
    
    console.log('==============================================');
    console.log('SUCCESS! Your tokens:');
    console.log('==============================================\n');
    console.log('Access Token:', session.access_token);
    console.log('\n==============================================\n');
    console.log('Add this to your .env file:');
    console.log(`KITE_ACCESS_TOKEN=${session.access_token}\n`);
    console.log('==============================================\n');
    
    // Save to .env file automatically
    const fs = require('fs');
    const envPath = '.env';
    let envContent = fs.readFileSync(envPath, 'utf8');
    
    if (envContent.includes('KITE_ACCESS_TOKEN=')) {
      envContent = envContent.replace(/KITE_ACCESS_TOKEN=.*/, `KITE_ACCESS_TOKEN=${session.access_token}`);
    } else {
      envContent += `\nKITE_ACCESS_TOKEN=${session.access_token}\n`;
    }
    
    fs.writeFileSync(envPath, envContent);
    console.log('✓ Access token automatically saved to .env file!\n');
    
  } catch (error) {
    console.error('\n✗ Error:', error.message);
  }
  
  readline.close();
});
