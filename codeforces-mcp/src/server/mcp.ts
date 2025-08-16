import {McpServer} from "@modelcontextprotocol/sdk/server/mcp.js"
import {StdioServerTransport} from "@modelcontextprotocol/sdk/server/stdio.js"

export abstract class MCP {
    public async Connect():Promise<void> {}
    public Init():void {}
    public Close() {}
}

/**
 * Codeforces mcp
 */
export default class CodeforcesMCP extends MCP {
    //mcp server
    private readonly server:McpServer
    //transport
    private readonly transport:StdioServerTransport
    //codeforces service
    //private readonly service

    constructor(){
        super()
        this.server = new McpServer({
            name:"codeforces-mcp",
            version: "1.0.0"
        },{ capabilities: { logging: {} } })

        this.transport = new StdioServerTransport()
    }

    /**
     * Connects with transport
     */
    public override async Connect() {
        // Connect with Stdio transport
        await this.server.connect(this.transport)
        .then(()=> console.log("MCP server successfully connected"))
        .catch(error=>{
            console.error("Mcp server failed with error: ",error as string)
        })
    }

    /**
     * Initializes the server
     */
    public override Init(){}

    /**
     * Closes the server
     */
    public override async Close() {
        await this.server.close()
    }


}
