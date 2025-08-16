import CodeforcesMCP from "./server/mcp.js";

async function main(){
    const MCP = new CodeforcesMCP()
    //Connecting with transport
    MCP.Connect()

    //Initializing
    MCP.Init()
}

main().catch((error) => {
  console.error("Server error:", error);
});