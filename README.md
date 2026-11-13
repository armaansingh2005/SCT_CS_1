# 🔐 Caesar Cipher Encryption & Decryption Tool

![Python](https://img.shields.io/badge/Python-3.x-blue?logo=python)
![Cybersecurity](https://img.shields.io/badge/Domain-Cybersecurity-red)
![Cryptography](https://img.shields.io/badge/Topic-Encryption%20%26%20Decryption-purple)
![Status](https://img.shields.io/badge/Status-Completed-success)
![License](https://img.shields.io/badge/License-MIT-green)

## 📌 Project Overview

The **Caesar Cipher Encryption & Decryption Tool** is a Python-based cryptography application developed as part of my **Cyber Security Internship at SkillCraft Technology**.

The project implements the classical Caesar Cipher algorithm, a substitution-based encryption technique that secures text by shifting alphabetic characters by a specified number of positions.

It provides an interactive command-line interface that allows users to encrypt messages, decrypt encrypted text, perform brute-force decryption, and encrypt text files.

This project demonstrates fundamental cryptographic concepts, algorithm implementation, text processing, and basic cryptanalysis techniques.

## 🎯 Project Objectives

- Understand fundamental encryption and decryption techniques.
- Implement the Caesar Cipher algorithm using Python.
- Develop an interactive command-line application.
- Perform text encryption using customizable shift values.
- Decrypt messages using the corresponding encryption key.
- Implement brute-force techniques to identify possible plaintext messages.
- Apply encryption functionality to text files.
- Strengthen understanding of cybersecurity and cryptography fundamentals.

## ✨ Key Features

### 🔒 1. Text Encryption
- Encrypt messages using customizable shift values.
- Supports shift values from 1 to 25.
- Preserves uppercase and lowercase characters.
- Maintains punctuation, spaces, and special characters.

### 🔓 2. Text Decryption
- Decrypt encrypted messages using the correct shift value.
- Restore original readable text.
- Supports different encryption keys.

### 🔍 3. Brute-Force Decryption
- Automatically tests all 25 possible Caesar Cipher shifts.
- Displays possible decrypted messages.
- Helps identify plaintext when the encryption key is unknown.

### 📁 4. File Encryption
- Read text from existing files.
- Encrypt file contents using a specified shift value.
- Save encrypted output into a separate text file.

### 💻 5. Interactive Command-Line Interface
- Menu-driven program execution.
- User-friendly input handling.
- Input validation for shift values.
- Organized encryption and decryption operations.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python 3.x | Core programming language |
| Standard Python Libraries | File handling and text processing |
| Caesar Cipher | Encryption and decryption algorithm |
| Command-Line Interface | User interaction |

**Dependencies:** No external Python packages are required.

## ⚙️ How Caesar Cipher Works

The Caesar Cipher encrypts a message by shifting each alphabetic character by a fixed number of positions in the alphabet.

For example, with a shift value of 3:

| Original | Encrypted |
|---|---|
| A | D |
| B | E |
| C | F |
| X | A |
| Y | B |
| Z | C |

The algorithm uses modular arithmetic to ensure that alphabetic characters wrap around after reaching Z.

### Encryption Formula

```text
E(x) = (x + k) mod 26
```

### Decryption Formula

```text
D(x) = (x - k) mod 26
```

Where:

- `x` = Position of the original alphabetic character.
- `k` = Encryption shift value.
- `26` = Total number of English alphabet letters.

## 💻 Usage Examples

### Example 1: Encryption

**Input:**
```text
Message: Hello World!
Shift: 3
```

**Output:**
```text
Khoor Zruog!
```

### Example 2: Decryption

**Input:**
```text
Encrypted Message: Khoor Zruog!
Shift: 3
```

**Output:**
```text
Hello World!
```

### Example 3: Brute-Force Decryption

When the shift value is unknown, the application tests all possible shift combinations and displays the corresponding decrypted results.

## 🚀 Getting Started

### Prerequisites

- Python 3.x
- Visual Studio Code or any Python-supported IDE.

### 1. Clone the Repository

```bash
git clone https://github.com/armaansingh2005/SCT_CS_1.git
```

### 2. Navigate to the Project Directory

```bash
cd SCT_CS_1
```

### 3. Run the Application

```bash
python main.py
```

### 4. Follow the Interactive Menu

Select the required operation and provide the message, shift value, or file details when prompted.

## 📂 Project Structure

```text
SCT_CS_1/
│
├── main.py       # Main Python application
├── README.md     # Project documentation
└── LICENSE       # Project license
```

## 🔐 Cybersecurity Applications

This project demonstrates fundamental concepts related to:

- Classical cryptography.
- Symmetric encryption concepts.
- Text encryption and decryption.
- Brute-force cryptanalysis.
- Basic file encryption.
- Algorithmic problem-solving.

**Security Note:** Caesar Cipher is a classical educational encryption technique and is not suitable for protecting sensitive or confidential information in real-world applications.

## 🎓 Learning Outcomes

Through this project, I gained practical experience in:

- Python programming and algorithm development.
- Understanding classical cryptographic techniques.
- Implementing encryption and decryption logic.
- Working with modular arithmetic.
- Developing brute-force decryption functionality.
- File handling and text processing.
- Input validation and error handling.
- Understanding basic cybersecurity principles.

## 🏢 Internship Information

**Organization:** SkillCraft Technology  
**Internship Domain:** Cyber Security  
**Project:** Task 01 – Caesar Cipher Encryption & Decryption Tool

## 👨‍💻 Author

**Armaan Singh**

B.Tech – Artificial Intelligence & Machine Learning  
Dronacharya College of Engineering, Gurugram, Haryana.

## 🔗 Connect With Me

- **GitHub:** https://github.com/armaansingh2005
- **LinkedIn:** https://www.linkedin.com/in/armaan-singh-511a78323/

## ⭐ Support

If you find this project useful, consider giving this repository a star!

---

**Exploring Cryptography, Strengthening Security, and Building with Python.**
