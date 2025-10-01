# 📁 File Guide - AIChain Advisor

## 🚀 Startup Files (Use These!)

| File | Purpose | When to Use |
|------|---------|-------------|
| **START_ME_FIRST.txt** | Quick visual guide | Read this first! |
| **SIMPLE_START.bat** | ⭐ Main startup script | **Use this to start the app** |
| **START_HERE.bat** | Alternative startup | If SIMPLE_START doesn't work |
| **STOP_ALL.bat** | Stop all services | When you're done using the app |

## 📖 Documentation Files

| File | Content | For |
|------|---------|-----|
| **HOW_TO_START.txt** | Simple text instructions | Quick reference |
| **README_START.md** | Visual getting started guide | First-time users |
| **QUICK_START_GUIDE.md** | Comprehensive guide | Detailed help |
| **RUNNING_SERVICES.md** | Technical service details | Advanced users |
| **FILE_GUIDE.md** | This file! | Finding what you need |

## 🛠️ Utility Files

| File | Purpose |
|------|---------|
| **CREATE_DESKTOP_SHORTCUT.bat** | Creates desktop shortcut |
| **check-status.bat** | Check if services are running |
| **restart.bat** | Restart all services |

## 📂 Project Structure

```
aichain-advisor-complete/
│
├── 🚀 STARTUP FILES (Use these!)
│   ├── START_ME_FIRST.txt          ← Read this first!
│   ├── SIMPLE_START.bat            ← Main startup script
│   ├── START_HERE.bat              ← Alternative startup
│   └── STOP_ALL.bat                ← Stop everything
│
├── 📖 DOCUMENTATION
│   ├── HOW_TO_START.txt            ← Simple instructions
│   ├── README_START.md             ← Getting started guide
│   ├── QUICK_START_GUIDE.md        ← Detailed guide
│   ├── RUNNING_SERVICES.md         ← Service information
│   ├── README.md                   ← Project overview
│   └── FILE_GUIDE.md               ← This file
│
├── 📁 APPLICATION CODE
│   ├── frontend/                   ← React web app
│   ├── backend/                    ← Express API server
│   ├── contracts/                  ← Smart contracts
│   └── scripts/                    ← Deployment scripts
│
└── 🛠️ UTILITIES
    ├── CREATE_DESKTOP_SHORTCUT.bat
    ├── check-status.bat
    └── restart.bat
```

## 🎯 Quick Reference

### To Start the Application:
```
Double-click: SIMPLE_START.bat
```

### To Stop the Application:
```
Double-click: STOP_ALL.bat
```

### To Get Help:
```
Read: HOW_TO_START.txt
```

### To Create Desktop Shortcut:
```
Double-click: CREATE_DESKTOP_SHORTCUT.bat
```

## 📝 What Each Startup File Does

### SIMPLE_START.bat
- Shows clear step-by-step progress
- Installs dependencies if needed
- Compiles smart contracts
- Starts blockchain (Window 1)
- Deploys contracts
- Starts backend (Window 2)
- Starts frontend (Window 3)
- Opens browser automatically
- **Recommended for most users**

### START_HERE.bat
- More automated, less verbose
- Does everything SIMPLE_START does
- Faster but less feedback
- Good if you know it works

### STOP_ALL.bat
- Finds all running services
- Stops processes on ports 3000, 4000, 8545
- Cleans up everything
- Safe to run anytime

## 🔍 Finding Information

### "How do I start?"
→ Read: **START_ME_FIRST.txt**
→ Run: **SIMPLE_START.bat**

### "It's not working!"
→ Read: **HOW_TO_START.txt** (Troubleshooting section)
→ Read: **QUICK_START_GUIDE.md** (Detailed troubleshooting)

### "What's running?"
→ Read: **RUNNING_SERVICES.md**

### "How do I use the app?"
→ Read: **README_START.md** (Using the Application section)
→ Read: **QUICK_START_GUIDE.md**

### "What are all these files?"
→ Read: **FILE_GUIDE.md** (this file!)

### "Technical details?"
→ Read: **README.md**
→ Read: **RUNNING_SERVICES.md**

## 💡 Tips

1. **First time?** Start with **START_ME_FIRST.txt**
2. **Just want to run it?** Use **SIMPLE_START.bat**
3. **Having issues?** Check **HOW_TO_START.txt**
4. **Need details?** Read **QUICK_START_GUIDE.md**
5. **Want a shortcut?** Run **CREATE_DESKTOP_SHORTCUT.bat**

## ⚠️ Important Notes

- Keep all 3 terminal windows open while using the app
- First startup takes 2-3 minutes (installing dependencies)
- Subsequent startups take ~30 seconds
- Always use STOP_ALL.bat or close windows when done
- Node.js v18+ is required

## 🆘 Still Confused?

**Just do this:**
1. Open **START_ME_FIRST.txt**
2. Read it (takes 30 seconds)
3. Double-click **SIMPLE_START.bat**
4. Wait for browser to open
5. Use the app!

That's it! 🎉

---

**Last Updated**: 2025-01-30
**Version**: 1.0.0
