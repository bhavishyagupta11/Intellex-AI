# Intellex AI

**AI-Powered Knowledge Intelligence Platform**

Intellex AI enables users to upload documents, build searchable knowledge bases, and interact with them using local AI models through a modern, professional web application.

---

## 📖 Overview

Intellex AI is a comprehensive Retrieval-Augmented Generation (RAG) platform. It allows users to securely ingest complex documents (PDFs, Word, Excel, PPT, images, etc.), chunk and index them, and chat with an AI utilizing those exact documents as grounded context. 

Built with a focus on product quality, user experience, and architecture consistency, Intellex AI provides a premium SaaS interface for managing your private data and large language models.

---

## 🔎 System Architecture

Intellex AI is structured as a modern full-stack web application:

- **Frontend**: A React and TypeScript application built with Vite, styled with Tailwind CSS to deliver a premium, modern, and dark-mode-first user experience.
- **Backend**: A robust Python 3.10+ (Flask/Quart) server providing comprehensive RESTful APIs.
- **Document Pipeline**: Includes deep document understanding, parsing, and OCR capabilities to extract knowledge from unstructured data.
- **AI Engine**: Connects to various local and remote LLMs, offering template-based chunking and hybrid search functionality for grounded, hallucination-free generation.
- **Database Layer**: Leverages scalable database solutions (Elasticsearch/Infinity, MySQL, Redis, MinIO) orchestrated via Docker.

---

## 🎬 Docker Setup & Installation

### Prerequisites

- CPU >= 4 cores
- RAM >= 16 GB
- Disk >= 50 GB
- Docker >= 24.0.0 & Docker Compose >= v2.26.1

### Launching via Docker

1. Ensure your host system is configured for the embedded search engines (e.g., Elasticsearch).
   ```bash
   sudo sysctl -w vm.max_map_count=262144
   ```
   Add this to `/etc/sysctl.conf` to make it permanent.

2. Clone the repository:
   ```bash
   git clone <intellex-ai-repo-url>
   cd intellex-ai
   ```

3. Start the services:
   ```bash
   cd docker
   docker compose -f docker-compose.yml up -d
   ```

4. Access the Intellex AI dashboard by navigating to the IP address of your server in your browser (defaults to port 80).

---

## 🔧 Configuration

The primary configurations are managed via environment files in the `docker/` directory:

- `docker/.env`: Fundamental system variables, ports, and database credentials.
- `docker/service_conf.yaml.template`: Backend service configurations and LLM factory defaults.

Remember to restart the docker containers if you make any updates:
```bash
docker compose -f docker-compose.yml up -d
```

---

## 🔨 Development

To launch Intellex AI from source for development:

1. **Backend Environment Setup**:
   Install `uv` and `pre-commit`:
   ```bash
   pipx install uv pre-commit
   ```

2. **Install Python Dependencies**:
   ```bash
   uv sync --python 3.13 --all-extras
   uv run python3 ragflow_deps/download_deps.py
   pre-commit install
   ```

3. **Start Dependent Services**:
   ```bash
   docker compose -f docker/docker-compose-base.yml up -d
   ```

4. **Launch Backend Service**:
   ```bash
   source .venv/bin/activate
   export PYTHONPATH=$(pwd)
   bash docker/launch_backend_service.sh
   ```

5. **Launch Frontend Service**:
   ```bash
   cd web
   npm install
   npm run dev
   ```
   The frontend will run on port 8000 by default.

---

## 📸 Screenshots

*(Screenshots of the new Dashboard, Knowledge Bases, Document Management, and Chat interface will be added here)*

---

## 📜 Roadmap

- **Phase 1**: Core Layout & Branding Transformation.
- **Phase 2**: Dashboard & Knowledge Base UI overhaul.
- **Phase 3**: Unified Search and Document Library features.
- **Phase 4**: Advanced Chat Interface polish with streaming citations.

---

## 🙌 Contributing Guide

We welcome contributions to Intellex AI! 
- Follow Clean Architecture and SOLID principles.
- Use modular services and reusable React components.
- Maintain a consistent formatting style and meaningful naming conventions.
- Make sure all new UI changes are fully responsive and support the standard Dark Mode theme.
- Run tests before submitting a Pull Request.

---

## 📝 Acknowledgements & Attribution

Intellex AI is built upon the robust foundation of **RAGFlow**, an open-source Retrieval-Augmented Generation engine developed by InfiniFlow. We extend our sincere gratitude to the upstream contributors for their foundational work in document parsing, retrieval, and indexing. 

For the original project details, please see [InfiniFlow/RAGFlow](https://github.com/infiniflow/ragflow). This project remains compliant with the Apache 2.0 License as distributed in the `LICENSE` file.
