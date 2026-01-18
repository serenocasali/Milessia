# 🛡️ MILESSIA - BACKUP & VERSIONIERUNGS-ANLEITUNG

## ⚠️ PROBLEM
Dateien verschwinden wiederholt, Git-Versionierung funktioniert nicht richtig.

---

## ✅ LÖSUNG - 3-STUFEN-SYSTEM

### **STUFE 1: GITHUB REPOSITORY (KRITISCH!)**

#### 1.1 GitHub Repository erstellen
1. Gehe zu https://github.com
2. Klicke auf "+" oben rechts → "New repository"
3. Name: `milessia-shop`
4. Private Repository (wichtig!)
5. Klicke "Create repository"

#### 1.2 GitHub mit lokalem Projekt verbinden

**Im Terminal (in deinem Projektordner):**

```bash
cd ~/Desktop/milessia-shop

# Remote hinzufügen (URL bekommst du von GitHub)
git remote add origin https://github.com/DEIN-USERNAME/milessia-shop.git

# Branch umbenennen (falls nötig)
git branch -M main

# Ersten Push machen
git push -u origin main
```

**✅ AB JETZT: Nach jeder Arbeitssession:**

```bash
git add .
git commit -m "Beschreibung deiner Änderungen"
git push
```

---

### **STUFE 2: AUTOMATISCHES BACKUP-SCRIPT**

#### 2.1 Backup-Script erstellen

**Erstelle Datei: `backup.sh` im Projektordner**

```bash
#!/bin/bash

# Farben für Output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}🔄 Starting Milessia Backup...${NC}"

# Timestamp
TIMESTAMP=$(date +"%Y-%m-%d_%H-%M-%S")

# Git Status checken
if [[ -n $(git status -s) ]]; then
    echo -e "${YELLOW}📝 Changes detected, creating backup...${NC}"
    
    # Alle Änderungen hinzufügen
    git add .
    
    # Commit mit Timestamp
    git commit -m "AUTO-BACKUP: $TIMESTAMP"
    
    # Push zu GitHub (falls eingerichtet)
    if git remote get-url origin &> /dev/null; then
        git push origin main
        echo -e "${GREEN}✅ Backup pushed to GitHub!${NC}"
    else
        echo -e "${YELLOW}⚠️  GitHub not configured, local backup only${NC}"
    fi
    
    echo -e "${GREEN}✅ Backup completed at $TIMESTAMP${NC}"
else
    echo -e "${GREEN}✅ No changes detected, skipping backup${NC}"
fi

# Lokales Backup erstellen
BACKUP_DIR="$HOME/Desktop/milessia-backups"
mkdir -p "$BACKUP_DIR"

# Komplettes Projektverzeichnis kopieren (ohne node_modules)
rsync -av --exclude='node_modules' \
          --exclude='.next' \
          --exclude='.git' \
          ~/Desktop/milessia-shop/ \
          "$BACKUP_DIR/backup-$TIMESTAMP/"

echo -e "${GREEN}✅ Local backup created: $BACKUP_DIR/backup-$TIMESTAMP/${NC}"
```

#### 2.2 Script ausführbar machen

```bash
chmod +x backup.sh
```

#### 2.3 Backup ausführen

**Nach jeder Arbeitssession:**

```bash
./backup.sh
```

---

### **STUFE 3: CURSOR EINSTELLUNGEN ANPASSEN**

#### 3.1 Git Auto-Save aktivieren

In Cursor:
1. `Cmd + ,` (Settings öffnen)
2. Suche nach "Auto Save"
3. Setze auf "onFocusChange" oder "afterDelay"

#### 3.2 Cursor Git Integration

In Cursor Settings:
1. Suche "Git: Enable"
2. Aktiviere "Git: Auto Fetch"
3. Aktiviere "Git: Auto Refresh"

---

## 🔄 WORKFLOW - SO ARBEITEST DU AB JETZT

### **VOR dem Arbeiten:**

```bash
cd ~/Desktop/milessia-shop
git pull  # Holt neueste Version (falls von anderem Gerät gearbeitet)
npm run dev
```

### **WÄHREND dem Arbeiten:**

- Cursor speichert automatisch
- Git trackt Änderungen

### **NACH dem Arbeiten (WICHTIG!):**

```bash
# Option A: Manuelles Backup
git add .
git commit -m "Beschreibung: Was hast du gemacht?"
git push

# Option B: Automatisches Backup-Script
./backup.sh
```

---

## 🆘 NOTFALL-WIEDERHERSTELLUNG

### Falls Dateien verschwinden:

#### 1. Git Reflog checken

```bash
git reflog
# Finde den Hash BEVOR die Dateien verschwanden
git checkout <hash> -- app/studio/havanna-art-gallery/
```

#### 2. Von GitHub wiederherstellen

```bash
git fetch origin
git checkout origin/main -- app/studio/
```

#### 3. Von lokalem Backup wiederherstellen

```bash
# Liste alle Backups
ls -la ~/Desktop/milessia-backups/

# Kopiere spezifisches Backup zurück
cp -r ~/Desktop/milessia-backups/backup-DATUM/* ~/Desktop/milessia-shop/
```

---

## 📋 CHECKLISTE - SETUP

Hake ab wenn erledigt:

- [ ] GitHub Repository erstellt
- [ ] Git Remote hinzugefügt (`git remote add origin ...`)
- [ ] Ersten Push gemacht (`git push -u origin main`)
- [ ] `backup.sh` Script erstellt
- [ ] Script ausführbar gemacht (`chmod +x backup.sh`)
- [ ] Cursor Auto-Save aktiviert
- [ ] Test-Backup gemacht (`./backup.sh`)
- [ ] Backup-Ordner gecheckt (`~/Desktop/milessia-backups/`)

---

## 🎯 GOLDEN RULES

1. **NACH JEDER ARBEITSSESSION: `./backup.sh`**
2. **VOR GROSSEN ÄNDERUNGEN: `./backup.sh`**
3. **TÄGLICH: Mindestens 1x pushen zu GitHub**
4. **NIE: `git clean -fd` ausführen ohne Backup!**
5. **IMMER: Vor dem Schließen von Cursor → Backup machen**

---

## 🔍 DEBUGGING

### Wenn Git nicht pusht:

```bash
# Checke Remote
git remote -v

# Falls leer, füge hinzu:
git remote add origin https://github.com/USERNAME/milessia-shop.git

# Dann push:
git push -u origin main
```

### Wenn Backup-Script nicht funktioniert:

```bash
# Script Permissions checken
ls -la backup.sh

# Falls nicht ausführbar:
chmod +x backup.sh

# Script testen:
bash -x backup.sh  # Zeigt detaillierte Ausgabe
```

---

## 📊 ÜBERSICHT - WO SIND DEINE BACKUPS?

1. **GitHub** (online): `https://github.com/USERNAME/milessia-shop`
2. **Git History** (lokal): `.git` Ordner
3. **Lokale Backups**: `~/Desktop/milessia-backups/`
4. **Cursor History**: In Cursor selbst (begrenzt)

---

## ⚡ QUICK COMMANDS

```bash
# Status checken
git status

# Schnelles Backup
git add . && git commit -m "Quick save" && git push

# Backup-Script ausführen
./backup.sh

# Letzte 10 Commits sehen
git log --oneline -10

# Datei aus letztem Commit wiederherstellen
git checkout HEAD -- app/studio/havanna-art-gallery/page.tsx
```

---

## 🎓 ZUSAMMENFASSUNG

**Das System funktioniert so:**

1. **GitHub** = Haupt-Backup online (unverlierbar!)
2. **Backup-Script** = Automatisiert alles (Git + lokale Kopie)
3. **Git History** = Versionierung (jeden Stand wiederherstellen)
4. **Lokale Backups** = Extra-Sicherheit (Falls alles schief geht)

**Mit diesem System:**
- ✅ Keine Datenverluste mehr
- ✅ Jede Version wiederherstellbar
- ✅ Automatisches Backup
- ✅ 3-fache Absicherung (GitHub + Git + Lokal)

---

## 📞 SUPPORT

Falls etwas nicht funktioniert:
1. Checke GitHub ob Dateien dort sind
2. Checke lokale Backups: `ls ~/Desktop/milessia-backups/`
3. Checke Git History: `git log --oneline`
4. Notiere GENAU welcher Befehl nicht funktioniert
5. Kopiere die Fehlermeldung

---

**MIT DIESEM SYSTEM KÖNNEN KEINE DATEIEN MEHR VERLOREN GEHEN!** 🛡️
