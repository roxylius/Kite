# Usage Guide: Order Placement Timing

## Understanding How the Agent Works

### Does the code run constantly?

**YES** - The agent runs continuously in the background, similar to how an alarm clock stays on 24/7.

Here's what happens:

1. **You start the agent**: `npm start` or `node sellingAgent.js`
2. **Agent keeps running**: It doesn't stop or exit after starting
3. **Continuously monitors time**: Checks if it's 9:30 AM on a weekday
4. **Triggers at scheduled time**: When 9:30 AM hits, it executes the sell order
5. **Continues running**: After placing the order, it keeps running for the next day

Think of it like a digital alarm clock:
- The clock stays on continuously
- It monitors the time constantly
- When the alarm time arrives, it rings
- After ringing, it's still on and ready for the next alarm

### Does it place order once or multiple times?

**You have full control** over this behavior with configuration options:

## Configuration Modes

### Mode 1: Daily Recurring Orders (Default Behavior)

**Configuration:**
```env
RUN_ONCE=false          # or don't set it (false is default)
PREVENT_DUPLICATES=true # or don't set it (true is default)
```

**Behavior:**
- Agent runs continuously, 24/7
- Places order at 9:30 AM **every weekday**
- Maximum one order per calendar day (duplicate prevention)
- Never stops on its own - runs indefinitely

**Use Case:**
- Daily automated trading
- Recurring sell strategy
- Set-it-and-forget-it operation

**Example Timeline:**
```
Monday 9:30 AM    → Order placed ✓
Tuesday 9:30 AM   → Order placed ✓
Wednesday 9:30 AM → Order placed ✓
Thursday 9:30 AM  → Order placed ✓
Friday 9:30 AM    → Order placed ✓
(continues next week...)
```

---

### Mode 2: One-Time Order Only

**Configuration:**
```env
RUN_ONCE=true
```

**Behavior:**
- Agent runs continuously until trigger time
- Places order **once** when 9:30 AM hits
- **Automatically stops** after placing the order
- Program exits after successful execution

**Use Case:**
- Single automated trade
- One-off selling event
- Testing in production with automatic cleanup

**Example Timeline:**
```
Agent starts       → Waiting...
Monday 9:25 AM     → Still waiting...
Monday 9:30 AM     → Order placed ✓ → Agent stops ✓
```

---

### Mode 3: Multiple Orders Per Day (Advanced)

**Configuration:**
```env
RUN_ONCE=false
PREVENT_DUPLICATES=false
```

**Behavior:**
- Agent runs continuously, 24/7
- Can place multiple orders on the same day
- No duplicate prevention safety
- Places order every time 9:30 AM trigger occurs

**Use Case:**
- Special testing scenarios
- Multiple intraday trades
- Advanced trading strategies

⚠️ **Warning:** This mode can place multiple orders if the agent is restarted or triggered multiple times on the same day.

---

## Detailed Scenarios

### Scenario 1: "I want to sell shares once a day, every weekday"

**Configuration:**
```env
DRY_RUN=false
RUN_ONCE=false
PREVENT_DUPLICATES=true
```

**What happens:**
- Start agent once (e.g., Monday morning)
- Agent stays running all week
- Automatically places order at 9:30 AM each weekday
- One order per day maximum
- You never need to restart it

---

### Scenario 2: "I want to sell shares just once, this Friday"

**Configuration:**
```env
DRY_RUN=false
RUN_ONCE=true
```

**What happens:**
- Start agent anytime before Friday 9:30 AM
- Agent waits for Friday 9:30 AM
- Places order exactly once
- Automatically stops after order is placed
- You're done!

---

### Scenario 3: "I want to test without placing real orders"

**Configuration:**
```env
DRY_RUN=true
RUN_ONCE=false  # or true, depending on what you're testing
```

**What happens:**
- Agent shows what it would do
- Logs order details to console
- Never places actual orders with Kite API
- Safe for testing configuration

---

## Preventing Duplicate Orders

### Why duplicate prevention matters

If your agent restarts during the day (server reboot, crash recovery, manual restart), without duplicate prevention it might place another order at 9:30 AM if it's still the same day.

### How duplicate prevention works

```javascript
// Agent tracks the date of the last order
lastOrderDate = "2025-10-26"

// At 9:30 AM on 2025-10-26
if (lastOrderDate === "2025-10-26") {
  console.log("Already placed order today, skipping")
  return
}
```

**Note:** The tracking resets when you restart the agent. For persistent tracking across restarts, consider implementing a file-based or database tracking system.

---

## Common Questions

### Q: If I start the agent at 10:00 AM, will it place an order immediately?

**A:** No. The agent only triggers at 9:30 AM. If you start it after 9:30 AM, it will wait until 9:30 AM the next weekday.

---

### Q: Does the agent work on weekends?

**A:** No. The cron schedule `30 9 * * 1-5` means Monday-Friday only. The agent will not trigger on Saturday or Sunday.

---

### Q: What happens if the market is closed when the agent triggers?

**A:** The agent will attempt to place the order, but the Kite API will reject it. The agent will log the error and continue running (in recurring mode) or stop (in RUN_ONCE mode).

---

### Q: Can I manually trigger an order for testing?

**A:** Yes! Uncomment line 150 in `sellingAgent.js`:

```javascript
// Optional: Manual trigger for testing (uncomment to test immediately)
placeSellOrder();
```

Then run: `node sellingAgent.js`

Don't forget to comment it back out for production use!

---

### Q: How do I stop the recurring agent?

**A:** 
```bash
# If using PM2:
npm run stop

# If running directly:
Press Ctrl+C
```

---

### Q: Does the agent need internet connection all the time?

**A:** The agent needs internet at the moment it places the order (9:30 AM). If internet is down at that exact moment, the order will fail. For reliable operation, ensure stable internet connectivity.

---

## Best Practices

### For Production Use

1. **Use PM2 for reliability:**
   ```bash
   npm start  # Uses PM2 for auto-restart on crashes
   ```

2. **Enable duplicate prevention:**
   ```env
   PREVENT_DUPLICATES=true
   ```

3. **Monitor logs regularly:**
   ```bash
   npm run logs
   ```

4. **Set up system auto-start:**
   ```bash
   pm2 startup
   pm2 save
   ```

### For Testing

1. **Always test in DRY_RUN mode first:**
   ```env
   DRY_RUN=true
   ```

2. **Use manual trigger for immediate testing:**
   ```javascript
   // Uncomment in sellingAgent.js:
   placeSellOrder();
   ```

3. **Test with small quantities:**
   ```env
   QUANTITY=1
   ```

### For One-Time Events

1. **Use RUN_ONCE mode:**
   ```env
   RUN_ONCE=true
   ```

2. **Start agent well before 9:30 AM:**
   - Give yourself buffer time
   - Verify it's running: `npm run status`

3. **Monitor logs until execution:**
   ```bash
   npm run logs -f  # Follow logs in real-time
   ```

---

## Troubleshooting

### Issue: "Agent placed order twice on the same day"

**Cause:** PREVENT_DUPLICATES is disabled or agent was restarted with tracking lost

**Solution:**
```env
PREVENT_DUPLICATES=true
```

For persistent tracking, implement file-based logging.

---

### Issue: "Agent didn't place order at 9:30 AM"

**Possible causes:**
1. Agent wasn't running at 9:30 AM
2. System time is incorrect
3. Weekend (markets closed)
4. Access token expired

**Solutions:**
- Check agent status: `npm run status`
- Verify system time: `date`
- Check logs: `npm run logs`
- Regenerate access token: `node generateToken.js`

---

### Issue: "How do I know if the agent is working?"

**Check these:**

1. **Is it running?**
   ```bash
   npm run status
   ```

2. **What's it doing?**
   ```bash
   npm run logs
   ```

3. **Did it place orders?**
   Check logs for timestamps and order IDs

---

## Summary

| Question | Answer |
|----------|--------|
| Does it run constantly? | Yes, runs 24/7 in the background |
| Does it check time constantly? | Yes, uses cron scheduler to monitor time |
| Does it place order once? | Configurable: use `RUN_ONCE=true` for once, `RUN_ONCE=false` for recurring |
| Can it place multiple orders per day? | Only if `PREVENT_DUPLICATES=false` (not recommended) |
| When does it trigger? | 9:30 AM IST on weekdays only |
| Does it stop after placing order? | Only if `RUN_ONCE=true`, otherwise continues running |

---

## Quick Reference

**For daily automated trading:**
```env
DRY_RUN=false
RUN_ONCE=false
PREVENT_DUPLICATES=true
```

**For one-time trade:**
```env
DRY_RUN=false
RUN_ONCE=true
```

**For safe testing:**
```env
DRY_RUN=true
```

---

For more details, see:
- `README.md` - Quick start guide
- `DETAILS.txt` - Plain text explanation of code
- `PROGRESS.md` - Technical implementation details
