# Website Blocker Dashboard

A modern website blocking system built using:

* React
* Flask
* Tailwind CSS

This application allows users to:

* Block websites
* Unblock websites
* Check website blocking status
* View blocked websites
* Schedule website blocking
* Manage website restrictions through a modern dashboard UI

---

# Features

## Website Blocking

Block any website dynamically.

Example:

```text
facebook.com
youtube.com
tiktok.com
```

---

## Website Unblocking

Remove blocked websites instantly.

---

## Website Status Checker

Verify whether a website is currently blocked.

---

## Real-Time Dashboard

View:

* blocked websites
* system status
* scheduling information

---

## Cross Platform Support

Supports:

* Windows
* Linux

---

## Automatic `www.` Handling

Blocking:

```text
facebook.com
```

Automatically blocks:

```text
facebook.com
www.facebook.com
```

---

# Tech Stack

## Frontend

* React
* Tailwind CSS
* Fetch API

## Backend

* Flask
* Flask-CORS

## System Integration

* Windows Hosts File
* Linux Hosts File

---

# Project Structure

```text
website-blocker/
│
├── app.py
│
├── app.jsx
│
├── README.md
```

---

# Installation

# 1. Clone the Repository

```bash
git clone <your-repository-url>
cd website-blocker
```

---

# 2. Backend Setup

## Create Virtual Environment

```bash
python -m venv venv
```

Activate virtual environment:

### Windows

```powershell
venv\Scripts\activate
```

### Linux

```bash
source venv/bin/activate
```

---

## Install Backend Dependencies

```bash
pip install flask flask-cors
```

---

# 3. Frontend Setup

Go to frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

---

# Running the Application

# Start Backend

IMPORTANT:
Run terminal as Administrator.

```bash
python app.py
```

Backend runs on:

```text
http://127.0.0.1:5000
```

---

# Start Frontend

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# API Endpoints

## Home

```http
GET /
```

Response:

```json
{
  "message": "Website Blocker Backend Running"
}
```

---

## Block Websites

```http
POST /block
```

Request:

```json
{
  "websites": [
    "facebook.com",
    "youtube.com"
  ]
}
```

---

## Unblock Websites

```http
POST /unblock
```

Request:

```json
{
  "websites": [
    "facebook.com"
  ]
}
```

---

## Check Website Status

```http
POST /check
```

Request:

```json
{
  "website": "facebook.com"
}
```

---

## Get Blocked Websites

```http
GET /blocked-sites
```

---

## System Status

```http
GET /status
```

---

# Hosts File Locations

## Windows

```text
C:\Windows\System32\drivers\etc\hosts
```

## Linux

```text
/etc/hosts
```

---

# Important Notes

## Run as Administrator

The application modifies the system hosts file.

Windows requires Administrator privileges.

---

## Flush DNS Cache

If websites still open after blocking:

### Windows

```powershell
ipconfig /flushdns
```

---

# Future Improvements

* Authentication system
* Password protection
* SQLite database
* Website categories
* Productivity analytics
* Real-time monitoring
* Desktop application
* Notifications
* Scheduler automation
* Electron integration
* Dark mode toggle
* Activity logging

---

# Security Warning

This application modifies the system hosts file.

Use responsibly.

Do not use on systems you do not own or administer.

---

# Screenshots

Add screenshots here later.

Example:

```markdown
![Dashboard](dashboard.png)
```

---

# License

MIT License

---

# Author

Developed by TEKIA.
