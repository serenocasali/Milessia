#!/bin/bash

# 🔄 DAILY BACKUP SCRIPT
# Führe das am Ende JEDER Arbeitssession aus!

# Farben
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo ""
echo -e "${BLUE}╔════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║  🔄 MILESSIA DAILY BACKUP              ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════╝${NC}"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${YELLOW}⚠️  Not in milessia-shop directory!${NC}"
    echo "Run this from: ~/Desktop/milessia-shop"
    exit 1
fi

# Timestamp
TIMESTAMP=$(date +"%Y-%m-%d_%H-%M-%S")

# Check for changes
if [[ -n $(git status -s) ]]; then
    echo -e "${YELLOW}📝 Changes detected...${NC}"
    echo ""
    
    # Show what changed
    git status -s
    echo ""
    
    # Add all changes
    git add .
    
    # Commit with timestamp
    git commit -m "Daily backup: $TIMESTAMP"
    
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ Git commit successful!${NC}"
        
        # Push to GitHub if configured
        if git remote get-url origin &> /dev/null; then
            git push origin main
            if [ $? -eq 0 ]; then
                echo -e "${GREEN}✅ Pushed to GitHub!${NC}"
            else
                echo -e "${YELLOW}⚠️  GitHub push failed${NC}"
            fi
        fi
    fi
    
    # Local backup
    BACKUP_DIR="$HOME/Desktop/milessia-backups"
    mkdir -p "$BACKUP_DIR"
    
    rsync -av --exclude='node_modules' \
              --exclude='.next' \
              --exclude='.git' \
              ~/Desktop/milessia-shop/ \
              "$BACKUP_DIR/backup-$TIMESTAMP/"
    
    echo -e "${GREEN}✅ Local backup created!${NC}"
    echo ""
    
else
    echo -e "${GREEN}✅ No changes to backup${NC}"
    echo ""
fi

echo -e "${GREEN}╔════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║  ✅ BACKUP COMPLETE                    ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════╝${NC}"
echo ""
