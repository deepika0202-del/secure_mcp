# Secure MCP Warden 

A security system that implements a dual-layer defense (Logic Guardrails + Docker Sandboxing) to prevent autonomous AI agents from compromising local host infrastructure.

1. The Warden (Logic Layer): An active proxy layer that parses incoming JSON-RPC strings dynamically using relative path calculations. It blocks access to sensitive directories (e.g., `.env`, `.ssh`) before the file system is ever engaged.
2. The Sandbox Layer : Benign operations are wrapped programmatically using the Docker SDK. It spawns Linux containers mapped with Read-Only (`ro`) access, Zero Network connectivity (`network_mode="none"`)**, and an automatic self-destruct cycle to achieve true runtime isolation.

##  System Prerequisites
- **Operating System**: Linux (Ubuntu 24.04 LTS recommended) or Windows + WSL 2
- **Container Engine**: Docker Desktop (Active & Running)
- **Runtime Environment**: Python 3.11+ / Node.js 18+ (for frontend integration)

## Installation & Setup

1. **Clone the Repository**:
   ```bash
   cd mcp-secure-warden
   ```

2. **Initialize Environment**:
   ```bash
   python3 -m venv linux_venv
   source linux_venv/bin/activate
   pip install -r requirements.txt
   ```

3. **Verify Docker Access**: Ensure your user account possesses administrative container privileges:
   ```bash
   docker ps
   ```



## To run file

To demonstrate the gateway logic independently of commercial IDE API constraints, initialize the system through the official open-source **MCP Inspector** proxy manager:

```bash
npx @modelcontextprotocol/inspector linux_venv/bin/python secure.py
```

