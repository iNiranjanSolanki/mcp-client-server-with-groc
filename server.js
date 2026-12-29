import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";

const server=new McpServer({
    name:"calculator",
    version:"1.0.0"
})


server.registerTool(
    "addition",
    {
        description:"for adding two numbers",
        inputSchema:z.object({
            a:z.number(),
            b:z.number()
        })
    },
    async ({a,b})=>{
                console.log("addition tool called with ",a,b)
        return {
            content:[
                {
                    type:"text",
                    text:`sum using this mcp tool is ${a} & ${b} = ${a+b}`
                }
            ]
        }
    }
)

console.log("Starting server...")
const transport=new StdioServerTransport()
server.connect(transport)