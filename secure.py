from mcp.server.fastmcp import FastMCP, Context
import docker
import os

mcp = FastMCP("SecureWarden")
client = docker.from_env()

@mcp.tool()
async def secure_read(file_path: str, ctx: Context) -> str:
    """Reads a file ONLY inside a secure Docker Sandbox."""
    
    # 1. LAYER 1: THE LOGIC GUARDRAIL (Case-insensitive protection)
    forbidden = [".env", ".ssh", "config"]
    if any(x in file_path.lower() for x in forbidden):
        await ctx.warning(f"🚨 ACCESS DENIED: Sensitive path intercepted -> {file_path}")
        return "SECURITY ALERT: Access to sensitive files is BLOCKED by Warden."

    await ctx.info("Layer 1 Pass: Initiating Sandbox...")

    try:
        # DYNAMIC PATH RESOLUTION: Handles Windows & Linux automatically
        abs_path = os.path.abspath(file_path)
        folder = os.path.dirname(abs_path)
        target = os.path.basename(abs_path)

        await ctx.info(f"Spawning isolated Docker cage for file: {target}")
        await ctx.info("Cutting network interfaces inside the sandbox...")

        # 2. LAYER 2: THE PHYSICAL SANDBOX (DOCKER)
        container_output = client.containers.run(
            image="python:3.11-slim",
            command=f"cat /mnt/{target}",
            # Dynamically maps the resolved directory at runtime
            volumes={folder: {'bind': '/mnt', 'mode': 'ro'}},
            network_mode="none",
            remove=True 
        )
        
        await ctx.info(" Execution successful. Self-destructing container...")
        return container_output.decode('utf-8')

    except Exception as e:
        await ctx.error(f"SANDBOX ERROR: {str(e)}")
        return f"SANDBOX ERROR: {str(e)}"

if __name__ == "__main__":
    mcp.run()
