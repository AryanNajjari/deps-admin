# 🛠️ Admin Knowledge Portal

This is the private administrative dashboard for the **Company Chatbot** system. It allows administrators to manage the knowledge base used by the RAG (Retrieval-Augmented Generation) engine.

## 🚀 Features
- **Document Management:** View a real-time list of all files currently stored in the vector database.
- **Department-Specific Uploads:** Upload `.txt` files directly to specific departments (HR, Finance, Engineering).
- **Data Cleanup:** Delete outdated or incorrect documents with a single click.
- **Syncing:** Changes made here are immediately reflected in the Chatbot's responses.

## 🏗️ Architecture
This portal serves as the **Frontend Controller** in a multi-app ecosystem:
- **Frontend:** React (Vite) hosted on Vercel.
- **Backend:** Node.js (Express) hosted on Render.
- **Database:** Supabase (Vector Store).



## 🛠️ Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/AryanNajjari/deps-admin.git](https://github.com/AryanNajjari/deps-admin.git)