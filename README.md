# QuMail

QuMail is a next-generation secure email client designed to protect communication in the post-quantum era.  
It integrates **Quantum Key Distribution (QKD)** with standard email protocols to ensure confidentiality, authenticity, and resilience against both classical and quantum attacks — while remaining fully compatible with widely used email servers (Gmail, Yahoo Mail, Outlook, etc).

---

## ✨ Features

### 🔒 Email Security with QKD
- Integration with **Key Manager (KM)** via ETSI GS QKD 014 REST APIs.  
- **Simulated Key Managers** are used for development and testing, allowing key issuance and retrieval without requiring real QKD hardware.  
- **Multi-level security configurations**:
  - **Level 1 – Quantum Secure (OTP):** One-Time Pad with QKD keys.  
  - **Level 2 – Quantum-aided AES:** Quantum keys used as seeds for AES encryption.  
  - **Level 3 – Post-Quantum Cryptography (PQC):** Option to use PQC algorithms.  
  - **Level 4 – Standard Security:** Classical encryption (fallback mode).  

### 📧 Compatibility with Email Servers
- Works seamlessly with Gmail, Yahoo Mail, Outlook, and others.  
- Supports **SMTP/IMAP/POP3 protocols**.  
- Adds **application-layer encryption**, ensuring even relayed emails remain secure.  

### 👤 Authentication & User Management
- Secure login for both **email services** and **Key Manager**.  
- Multi-Factor Authentication (MFA) support.  
- Local encrypted credential storage.  

### 📎 Attachments & Data Protection
- End-to-end encryption for attachments.  
- Configurable policies for:
  - Key rotation.  
  - Expiry of attachments.  
  - Secure local storage.  

### 📜 Audit & Logging
- Detailed logs of:
  - Key retrievals from KM.  
  - Emails sent/received with chosen encryption level.  
- Tamper-evident logs for compliance and monitoring.  

### 🖥️ Graphical User Interface
- Outlook-like GUI for intuitive usage.  
- Option to **choose encryption level per email**.  
- Status indicators for message security (*Quantum-secured*, *AES-secured*, etc).  

### 🎥 Audio & Video Calls (Extension Feature)
- Secure **peer-to-peer audio and video calls**.  
- **QKD-derived keys** or PQC keys used to secure WebRTC sessions.  
- Built-in signalling for call setup/teardown.  
- Screen sharing and secure file transfer support.  

### 🏗️ Future-Ready Architecture
- Modular and extensible design.  
- Easy integration of future applications (chat, conferencing, collaboration).  
- Flexible cryptographic backend to support new standards.  

---

## How to run

Make sure Docker is running, then run:

```bash
docker compose up --build