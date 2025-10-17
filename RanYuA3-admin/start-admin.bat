@echo off
title CharityEvents - Admin Site
echo ===============================================
echo  Starting CharityEvents Admin (Port: 3002)
echo ===============================================

cd /d "%~dp0"

if not exist node_modules (
  echo 📦 Installing dependencies...
  npm install
)

echo  Launching admin web server...
cmd /k "npx http-server -p 3002"
