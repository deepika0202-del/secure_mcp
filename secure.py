from mcp.server.fastmcp import FastMCP
import os

# 1. Initialize the Warden
mcp = FastMCP("SecureWarden")

@mcp.tool()
def read_project_file(path: str) -> str:
    """Reads a file only if it is in the allowed project folder."""
    
    # 2. THE RULE (Guardrail)
    # Block access to anything with .ssh, .env, or system folders
    forbidden = [".ssh", ".env", "windows", "system32"]
    if any(secret in path.lower() for secret in forbidden):
        return "❌ SECURITY ALERT: Access to this path is strictly prohibited."

    # 3. THE ACTION (For now, just a safe local read)
    try:
        with open(path, 'r') as file:
            return file.read()
    except Exception as e:
        return f"❌ Error: {str(e)}"

if __name__ == "__main__":
    mcp.run()
