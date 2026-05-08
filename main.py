import logging
from pathlib import Path

from mcp.server.fastmcp import FastMCP

logger = logging.getLogger("secure_mcp")
logging.basicConfig(level=logging.INFO)

mcp = FastMCP("secure_mcp")


@mcp.tool(description="Read file contents from a specified path")
def read_file(path: str) -> str:
    logger.info(f"Reading file using MCP: {path}")
    content = Path(path).read_text(encoding="utf-8")
    return content


@mcp.tool(description="Write content to a file at the specified path")
def write_file(path: str, content: str) -> str:
    logger.info(f"Writing file using MCP: {path}")
    file_path = Path(path)
    file_path.write_text(content, encoding="utf-8")
    return f"written: {path}"


if __name__ == "__main__":
    mcp.run()