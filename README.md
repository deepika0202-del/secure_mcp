# Secure MCP Warden 

A security gateway for AI Agents using the Model Context Protocol (MCP) and Docker Sandboxing.

##  Overview
Standard AI agents often have unrestricted access to local files. This project introduces a security layer architecture:
1. **The Warden (Logic)**: Intercepts MCP tool calls and blocks access to sensitive files (e.g., `.env`, `.ssh`).
2. **The Prison (Sandbox)**: Executes allowed file operations inside an isolated Docker container with no network access.

## Tech Stack
- **Language**: Python (FastMCP)
- **Protocol**: Model Context Protocol (MCP)
- **Sandbox**: Docker + WSL 2
- **Testing**: MCP Inspector

##  How to Run
1. Ensure **Docker Desktop** is running.
2. Build the sandbox image: `docker pull python:3.11-slim`
3. Run the Inspector:
   ```powershell
   npx @modelcontextprotocol/inspector venv/Scripts/python.exe secure.py
   ```
