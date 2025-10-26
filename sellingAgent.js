require('dotenv').config();
const cron = require('node-cron');
const KiteConnect = require('kiteconnect').KiteConnect;

// Initialize Kite Connect
const kite = new KiteConnect({
  api_key: process.env.KITE_API_KEY
});

// Configuration
const CONFIG = {
  exchange: process.env.EXCHANGE || 'BSE',
  bseScripCode: process.env.BSE_SCRIP_CODE || '512149',
  stockName: process.env.STOCK_NAME || 'Avance Technologies Ltd',
  quantity: parseInt(process.env.QUANTITY) || 1000,
  product: process.env.PRODUCT || 'CNC',
  orderType: process.env.ORDER_TYPE || 'MARKET',
  variety: process.env.VARIETY || 'regular',
  sellTime: '30 9 * * 1-5', // 9:30 AM, Monday to Friday
  dryRun: process.env.DRY_RUN === 'true'
};

// Set access token (you'll need to generate this via login flow)
if (process.env.KITE_ACCESS_TOKEN) {
  kite.setAccessToken(process.env.KITE_ACCESS_TOKEN);
}

// Function to place sell order
async function placeSellOrder() {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] Initiating sell order for ${CONFIG.stockName}`);

  if (CONFIG.dryRun) {
    console.log('[DRY RUN] Order details:');
    console.log({
      exchange: CONFIG.exchange,
      tradingsymbol: CONFIG.bseScripCode,
      transaction_type: 'SELL',
      quantity: CONFIG.quantity,
      product: CONFIG.product,
      order_type: CONFIG.orderType,
      variety: CONFIG.variety
    });
    return;
  }

  try {
    // Verify access token exists
    if (!process.env.KITE_ACCESS_TOKEN) {
      throw new Error('Access token not set. Please generate access token via login flow.');
    }

    // Place market sell order
    const order = await kite.placeOrder(CONFIG.variety, {
      exchange: CONFIG.exchange,
      tradingsymbol: CONFIG.bseScripCode,
      transaction_type: kite.TRANSACTION_TYPE_SELL,
      quantity: CONFIG.quantity,
      product: kite.PRODUCT_CNC,
      order_type: kite.ORDER_TYPE_MARKET
    });

    console.log(`[${new Date().toISOString()}] ✓ Order placed successfully!`);
    console.log('Order ID:', order.order_id);
    console.log('Details:', order);

  } catch (error) {
    console.error(`[${new Date().toISOString()}] ✗ Order failed:`, error.message);
    if (error.response) {
      console.error('Error details:', error.response);
    }
  }
}

// Schedule job for 9:30 AM IST (Monday to Friday)
console.log('═══════════════════════════════════════════════════════════');
console.log('BSE Automated Selling Agent');
console.log('═══════════════════════════════════════════════════════════');
console.log(`Stock: ${CONFIG.stockName} (${CONFIG.bseScripCode})`);
console.log(`Exchange: ${CONFIG.exchange}`);
console.log(`Quantity: ${CONFIG.quantity} shares`);
console.log(`Scheduled: 9:30 AM IST (Monday-Friday)`);
console.log(`Mode: ${CONFIG.dryRun ? 'DRY RUN' : 'LIVE'}`);
console.log('═══════════════════════════════════════════════════════════');
console.log(`Agent started at: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}`);
console.log('Waiting for scheduled time...\n');

// Cron format: minute hour day month weekday
// 30 9 * * 1-5 = 9:30 AM, Monday to Friday
const job = cron.schedule(CONFIG.sellTime, () => {
  placeSellOrder();
}, {
  scheduled: true,
  timezone: "Asia/Kolkata"
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n\nShutting down agent...');
  job.stop();
  process.exit(0);
});

// Optional: Manual trigger for testing (uncomment to test immediately)
// placeSellOrder();
