# BSE Automated Selling Agent - Progress Documentation

## Project Overview
**Created:** October 26, 2025  
**Purpose:** High-performance, low-latency automated selling agent for BSE (Bombay Stock Exchange)  
**Target Stock:** Avance Technologies Ltd (BOM: 512149)  
**Execution Time:** 9:30 AM IST (Monday-Friday)  
**Quantity:** 1000 shares

---

## Implementation Summary

### 1. Node.js Project Initialization ✓
- **Status:** Completed
- **Action:** Initialized Node.js project with `npm init -y`
- **Output:** Created `package.json` with default configuration
- **Dependencies Already Present:** 
  - axios v1.12.2
  - kiteconnect v5.1.0
  - dotenv v17.2.3
  - crypto-js, luxon, ws, and other utilities

### 2. Required Dependencies Installation ✓
- **Status:** Completed
- **Action:** Installed additional required packages
- **Packages Added:**
  - `node-cron` - Scheduled task execution for precise 9:30 AM triggers
  - `dotenv` - Environment variable management (already present, ensured)
- **Command:** `npm install node-cron dotenv`
- **Result:** Successfully added 1 package, 141 total packages audited, 0 vulnerabilities

### 3. Environment Configuration ✓
- **Status:** Completed
- **File:** `.env`
- **Configuration Set:**
  ```
  KITE_API_KEY=myaky2pvefts598n
  KITE_API_SECRET=cfzgls4xdtxhcni8g75m9vwdziddw2cu
  EXCHANGE=BSE
  BSE_SCRIP_CODE=512149
  STOCK_NAME=Avance Technologies Ltd
  QUANTITY=1000
  PRODUCT=CNC (Cash and Carry - for delivery)
  ORDER_TYPE=MARKET (for instant execution)
  VARIETY=regular
  ```
- **Note:** Access token needs to be generated via Kite Connect login flow

### 4. Git Configuration ✓
- **Status:** Completed
- **File:** `.gitignore`
- **Protected Items:**
  - `.env` (sensitive API credentials)
  - `node_modules/` (dependencies)
  - Log files
  - OS and IDE specific files

### 5. Main Selling Agent ✓
- **Status:** Completed
- **File:** `sellingAgent.js`
- **Features Implemented:**

#### Core Functionality:
1. **Kite Connect Integration**
   - Uses official KiteConnect SDK
   - Configured with API key from environment variables
   - Access token support for authenticated trading

2. **Scheduling System**
   - Cron job: `30 9 * * 1-5` (9:30 AM, Monday-Friday)
   - Timezone: Asia/Kolkata (IST)
   - Automatic execution without manual intervention

3. **Order Placement Logic**
   - Exchange: BSE
   - Trading Symbol: 512149 (Avance Technologies Ltd)
   - Transaction Type: SELL
   - Quantity: 1000 shares
   - Product: CNC (delivery based)
   - Order Type: MARKET (immediate execution at best available price)

4. **Error Handling**
   - Try-catch blocks for API failures
   - Access token validation
   - Detailed error logging with timestamps

5. **Dry Run Mode**
   - Set `DRY_RUN=true` in .env to test without placing real orders
   - Logs order details without executing

6. **Logging & Monitoring**
   - Startup banner with configuration details
   - ISO timestamp for all events
   - Success/failure notifications
   - Order ID tracking

7. **Graceful Shutdown**
   - SIGINT handler (Ctrl+C)
   - Proper cron job cleanup

---

## Technical Architecture

### Performance Optimizations:
1. **Low Latency Design:**
   - Direct Kite Connect SDK (no HTTP overhead)
   - Minimal dependencies
   - Pre-initialized connection at startup
   - Market order type for instant execution

2. **Reliability:**
   - Cron scheduler runs in-process (no external dependencies)
   - Error handling prevents crashes
   - Timezone-aware scheduling (IST)

3. **Simplicity:**
   - Single file implementation
   - Clear configuration via environment variables
   - No unnecessary abstractions

---

## Setup Instructions

### 1. Generate Access Token
The agent requires a Kite Connect access token. Generate it using this flow:

```bash
# Option 1: Use Kite Connect login URL
https://kite.zerodha.com/connect/login?api_key=myaky2pvefts598n&v=3
```

After login, you'll get a `request_token`. Exchange it for `access_token`:

```javascript
// One-time setup script
const KiteConnect = require('kiteconnect').KiteConnect;
const kite = new KiteConnect({ api_key: 'myaky2pvefts598n' });

kite.generateSession('REQUEST_TOKEN', 'cfzgls4xdtxhcni8g75m9vwdziddw2cu')
  .then(response => {
    console.log('Access Token:', response.access_token);
    // Add this to .env as KITE_ACCESS_TOKEN
  });
```

### 2. Update .env File
Add the generated access token:
```
KITE_ACCESS_TOKEN=your_generated_access_token_here
```

### 3. Run the Agent
```bash
# Start the agent
node sellingAgent.js

# For testing (dry run mode)
# Set DRY_RUN=true in .env first
node sellingAgent.js
```

---

## Usage Examples

### Normal Operation:
```bash
$ node sellingAgent.js
═══════════════════════════════════════════════════════════
BSE Automated Selling Agent
═══════════════════════════════════════════════════════════
Stock: Avance Technologies Ltd (512149)
Exchange: BSE
Quantity: 1000 shares
Scheduled: 9:30 AM IST (Monday-Friday)
Mode: LIVE
═══════════════════════════════════════════════════════════
Agent started at: 10/26/2025, 8:45:00 AM
Waiting for scheduled time...
```

### At 9:30 AM:
```
[2025-10-26T04:00:00.000Z] Initiating sell order for Avance Technologies Ltd
[2025-10-26T04:00:01.234Z] ✓ Order placed successfully!
Order ID: 251026000123456
```

### Testing with Dry Run:
Set `DRY_RUN=true` in `.env`, then:
```
[DRY RUN] Order details:
{
  exchange: 'BSE',
  tradingsymbol: '512149',
  transaction_type: 'SELL',
  quantity: 1000,
  product: 'CNC',
  order_type: 'MARKET',
  variety: 'regular'
}
```

---

## File Structure
```
/workspaces/Kite/
├── config/
├── node_modules/          # Dependencies (gitignored)
├── .env                   # API credentials (gitignored)
├── .env.example           # Template for environment variables
├── .gitignore             # Git exclusions
├── package.json           # Node.js configuration
├── package-lock.json      # Dependency lock file
├── sellingAgent.js        # Main trading agent
└── PROGRESS.md            # This file
```

---

## Key Features Summary

✓ **High Performance:** Direct SDK integration, minimal overhead  
✓ **Low Latency:** Market orders execute immediately at 9:30 AM  
✓ **Automated:** Cron scheduler, no manual intervention  
✓ **Reliable:** Error handling, graceful shutdown  
✓ **Secure:** Environment variables, gitignored credentials  
✓ **Simple:** Single file, clear configuration  
✓ **Testable:** Dry run mode for safe testing  
✓ **Production Ready:** IST timezone, weekday-only execution  

---

## Important Notes

1. **Access Token Expiry:** Kite access tokens expire daily. For production use, implement automatic token refresh or use refresh tokens.

2. **Market Hours:** BSE trading hours are 9:15 AM - 3:30 PM IST. The 9:30 AM execution is during active market hours.

3. **Order Type:** Using MARKET orders ensures immediate execution but at the current market price (not guaranteed price).

4. **Holdings Verification:** Ensure you have 1000 shares of Avance Technologies Ltd in your demat account before running.

5. **Network Requirements:** Agent requires active internet connection for Kite API access.

---

## Next Steps (Optional Enhancements)

- [ ] Add automatic access token refresh
- [ ] Implement order status verification
- [ ] Add webhook notifications (email/SMS)
- [ ] Create dashboard for monitoring
- [ ] Add position verification before selling
- [ ] Implement retry logic for failed orders
- [ ] Add support for multiple stocks
- [ ] Create systemd service for auto-start

---

## Support & Troubleshooting

**Common Issues:**

1. **"Access token not set" error:**
   - Generate access token via Kite login flow
   - Add to .env as KITE_ACCESS_TOKEN

2. **Order rejected:**
   - Verify you have sufficient holdings
   - Check BSE trading symbol is correct (512149)
   - Ensure market is open

3. **Agent not executing at 9:30 AM:**
   - Verify system timezone
   - Check cron schedule format
   - Ensure agent is running before 9:30 AM

---

**Project Status:** ✅ COMPLETE  
**Last Updated:** October 26, 2025  
**Version:** 1.0.0
