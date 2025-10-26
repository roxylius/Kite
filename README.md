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

See `PROGRESS.md` for detailed documentation.
