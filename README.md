# BSE Automated Selling Agent

High-performance automated trading agent for BSE that sells shares at 9:30 AM IST.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Copy `.env.example` to `.env` and add your credentials:
```bash
KITE_API_KEY=myaky2pvefts598n
KITE_API_SECRET=cfzgls4xdtxhcni8g75m9vwdziddw2cu
KITE_ACCESS_TOKEN=your_access_token_here

# Optional configurations:
RUN_ONCE=false          # Set to 'true' to place only one order then stop
PREVENT_DUPLICATES=true # Set to 'false' to allow multiple orders per day
DRY_RUN=false          # Set to 'true' for testing without real orders
```

### 3. Generate Access Token
Visit: `https://kite.zerodha.com/connect/login?api_key=myaky2pvefts598n&v=3`

### 4. Start with PM2
```bash
npm start           # Start the agent
npm run logs        # View logs
npm run status      # Check status
npm run stop        # Stop the agent
npm run restart     # Restart the agent
```

## 📋 Configuration

- **Stock:** Avance Technologies Ltd (BOM: 512149)
- **Quantity:** 1000 shares
- **Time:** 9:30 AM IST (Monday-Friday)
- **Order Type:** Market (immediate execution)

### 🤔 How Does the Timing Work?

**The agent runs continuously in the background**, checking the time and waiting for 9:30 AM. When the scheduled time hits on a weekday, it automatically places the sell order.

**Think of it like an alarm clock:**
- The agent stays running 24/7 (like an alarm clock that's always plugged in)
- It constantly monitors the time
- When 9:30 AM arrives on a weekday, it triggers the order
- Then continues running for the next day

### 🔄 Order Placement Modes

You can control whether orders are placed once or repeatedly:

#### Mode 1: Daily Recurring (Default)
```bash
# In .env file:
RUN_ONCE=false
PREVENT_DUPLICATES=true
```
Places one order **every weekday** at 9:30 AM. The agent runs indefinitely.

#### Mode 2: One-Time Only
```bash
# In .env file:
RUN_ONCE=true
```
Places **one order** the first time 9:30 AM hits, then stops the agent.

#### Mode 3: Testing (Dry Run)
```bash
# In .env file:
DRY_RUN=true
```
Logs what it would do but **doesn't place real orders**.

## 🛡️ PM2 Benefits

✓ Auto-restart on crashes  
✓ Process monitoring  
✓ Log management  
✓ Zero-downtime restarts  
✓ Startup script support  

## 📊 Enable Auto-Start on System Boot

```bash
pm2 startup
pm2 save
```

## 📝 View Logs

```bash
pm2 logs bse-selling-agent --lines 100
```

## 📖 Documentation

- **[USAGE_GUIDE.md](USAGE_GUIDE.md)** - Comprehensive guide answering timing and order placement questions
- **[DETAILS.txt](DETAILS.txt)** - Plain text explanation of how the code works
- **[PROGRESS.md](PROGRESS.md)** - Detailed technical implementation documentation

## ❓ Frequently Asked Questions

**Q: Does the code run constantly or only at 9:30 AM?**  
A: The agent runs continuously in the background (24/7), monitoring the time. It only places orders when 9:30 AM hits on weekdays. See [USAGE_GUIDE.md](USAGE_GUIDE.md) for details.

**Q: Does it place order once or multiple times?**  
A: Configurable! Set `RUN_ONCE=true` for one-time execution or `RUN_ONCE=false` for daily recurring orders. See [USAGE_GUIDE.md](USAGE_GUIDE.md) for all modes.

See `PROGRESS.md` for detailed documentation.
