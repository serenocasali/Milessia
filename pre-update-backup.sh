#!/bin/bash

# 🛡️ CURSOR PRE-UPDATE BACKUP SCRIPT
# Führe das IMMER aus BEVOR du Cursor updatest!

# Farben
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo ""
echo -e "${BLUE}╔════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║  🛡️  CURSOR PRE-UPDATE BACKUP         ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════╝${NC}"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ ERROR: Not in milessia-shop directory!${NC}"
    echo -e "${YELLOW}   Run this from: ~/Desktop/milessia-shop${NC}"
    exit 1
fi

echo -e "${YELLOW}⚠️  IMPORTANT: Run this BEFORE updating Cursor!${NC}"
echo ""
echo -e "${BLUE}This script will:${NC}"
echo -e "  1. Check for uncommitted changes"
echo -e "  2. Create emergency backup"
echo -e "  3. Commit everything to Git"
echo -e "  4. Push to GitHub (if configured)"
echo ""

# Timestamp
TIMESTAMP=$(date +"%Y-%m-%d_%H-%M-%S")

# Check for uncommitted changes
if [[ -n $(git status -s) ]]; then
    echo -e "${YELLOW}📝 UNCOMMITTED CHANGES FOUND!${NC}"
    echo -e "${RED}   ⚠️  These would be LOST during Cursor update!${NC}"
    echo ""
    git status -s
    echo ""
    
    # Create emergency backup directory
    EMERGENCY_BACKUP="$HOME/Desktop/milessia-emergency-backups"
    mkdir -p "$EMERGENCY_BACKUP"
    
    # Full project backup
    echo -e "${YELLOW}📦 Creating emergency backup...${NC}"
    BACKUP_PATH="$EMERGENCY_BACKUP/pre-cursor-update-$TIMESTAMP"
    
    rsync -av --exclude='node_modules' \
              --exclude='.next' \
              --exclude='.git' \
              ~/Desktop/milessia-shop/ \
              "$BACKUP_PATH/"
    
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ Emergency backup created:${NC}"
        echo -e "   $BACKUP_PATH"
        echo ""
    else
        echo -e "${RED}❌ Backup failed!${NC}"
        exit 1
    fi
    
    # Git commit
    echo -e "${YELLOW}💾 Committing to Git...${NC}"
    git add .
    git commit -m "PRE-CURSOR-UPDATE: Emergency backup $TIMESTAMP"
    
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ Git commit successful!${NC}"
    else
        echo -e "${RED}❌ Git commit failed!${NC}"
        exit 1
    fi
    
    # Try to push to GitHub
    if git remote get-url origin &> /dev/null; then
        echo -e "${YELLOW}☁️  Pushing to GitHub...${NC}"
        git push origin main
        
        if [ $? -eq 0 ]; then
            echo -e "${GREEN}✅ Pushed to GitHub!${NC}"
        else
            echo -e "${YELLOW}⚠️  GitHub push failed (but local backup is safe)${NC}"
        fi
    else
        echo -e "${YELLOW}⚠️  GitHub not configured (local backup is safe)${NC}"
    fi
    
    echo ""
    echo -e "${GREEN}╔════════════════════════════════════════╗${NC}"
    echo -e "${GREEN}║  ✅ BACKUP COMPLETE - SAFE TO UPDATE   ║${NC}"
    echo -e "${GREEN}╚════════════════════════════════════════╝${NC}"
    echo ""
    echo -e "${BLUE}Your files are backed up at:${NC}"
    echo -e "  📁 $BACKUP_PATH"
    echo -e "  📁 Git commit: $(git rev-parse --short HEAD)"
    if git remote get-url origin &> /dev/null; then
        echo -e "  ☁️  GitHub: $(git remote get-url origin)"
    fi
    echo ""
    echo -e "${GREEN}👍 You can now safely update Cursor!${NC}"
    echo ""
    
else
    echo -e "${GREEN}✅ No uncommitted changes found${NC}"
    echo -e "${GREEN}👍 Safe to update Cursor!${NC}"
    echo ""
fi

# Show last 5 commits
echo -e "${BLUE}Last 5 commits:${NC}"
git log --oneline -5
echo ""

# Show backup locations
echo -e "${BLUE}Emergency backups location:${NC}"
echo -e "  📁 $HOME/Desktop/milessia-emergency-backups/"
echo ""

if [ -d "$HOME/Desktop/milessia-emergency-backups/" ]; then
    echo -e "${BLUE}Existing backups:${NC}"
    ls -lt "$HOME/Desktop/milessia-emergency-backups/" | head -6
fi

echo ""
echo -e "${YELLOW}═══════════════════════════════════════${NC}"
echo -e "${YELLOW}⚠️  REMEMBER FOR NEXT TIME:${NC}"
echo -e "${YELLOW}═══════════════════════════════════════${NC}"
echo -e "  Always run: ${GREEN}./pre-update-backup.sh${NC}"
echo -e "  BEFORE updating Cursor!"
echo ""
