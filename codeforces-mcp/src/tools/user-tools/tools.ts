import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import {z} from "zod"


export default function RegisterUserTools(server: McpServer){
    
    /**
     * @description User Information 
     * @params handle: string
     */
    server.registerTool(
        "get_user_profile",
        {
            description: "Get User Information and Profile",
            inputSchema: {
                handle: z.string().describe("The user handle")
            }
        },
        async ({handle})=>{
            try {
                return {
                    content: [{
                        type:"text",
                        text:""
                    }]
                }
            }
            catch(error){
                const errorMessage = error instanceof Error ? error.message : String(error)
                return {
                    content:[{
                        type:"text",
                        text: `Error: ${errorMessage} `
                    }]
                }
            }
        }
    )

    /**
     * @description User rating
     * @params handle: string
     */
    server.registerTool(
        "get_user_rating",
        {
            description: "Get user rating",
            inputSchema: {
                handle: z.string().describe("The user handle")
            }
        },
        async ({handle})=>{
            try {
                return {
                    content: [{
                        type:"text",
                        text:""
                    }]
                }
            }
            catch(error){
                const errorMessage = error instanceof Error ? error.message : String(error)
                return {
                    content:[{
                        type:"text",
                        text: `Error: ${errorMessage} `,
                    }]
                }
            }
        }
    )

    /**
     * @description User rating history
     * @params handle: string
     */
    server.registerTool(
        "get_user_rating_history",
        {
            description: "Get user rating history over time",
            inputSchema: {
                handle: z.string().describe("The user handle")
            }
        },
        async ({handle})=>{
            try {
                return {
                    content: [{
                        type:"text",
                        text:""
                    }]
                }
            }
            catch(error){
                const errorMessage = error instanceof Error ? error.message : String(error)
                return {
                    content:[{
                        type:"text",
                        text: `Error: ${errorMessage} `
                    }]
                }
            }
        }
    )

    /**
     * @description User submissions
     * @params handle: string, limit: number
     */
    server.registerTool(
        "get_user_submissions",
        {
            description:"Get user submissions, giving limit is optional",
            inputSchema: {
                handle: z.string().describe("The user handle"),
                limit: z.number().optional().default(10).describe("The limit of the result")
            }
        },
        async ({handle, limit})=>{
            try {
                return {
                    content: [{
                        type:"text",
                        text:""
                    }]
                }
            }
            catch(error){
                const errorMessage = error instanceof Error ? error.message : String(error)
                return {
                    content:[{
                        type:"text",
                        text: `Error: ${errorMessage} `
                    }]
                }
            }
        }
    )

    /**
     * @description getting the target rating user should practice
     * @params handle: string
     */
    server.registerTool(
        "get_target_rating",
        {
            description:"Get the target rating user should practice problems for",
            inputSchema: {
                handle: z.string().describe("The user handle"),
            }
        },
        async ({handle})=>{
            try {
                return {
                    content: [{
                        type:"text",
                        text:""
                    }]
                }
            }
            catch(error){
                const errorMessage = error instanceof Error ? error.message : String(error)
                return {
                    content:[{
                        type:"text",
                        text: `Error: ${errorMessage} `
                    }]
                }
            }
        }
    )

    /**
     * @description Comparing user performance
     * @params handle1:string, handle2:string
     */
    server.registerTool(
        "compar_two_users",
        {
            description:"Comparing two users performance",
            inputSchema: {
                handle1: z.string().describe("The user handle"),
                handle2: z.string().describe("The user handle"),
            }
        },
        async ({handle1, handle2})=>{
            try {
                return {
                    content: [{
                        type:"text",
                        text:""
                    }]
                }
            }
            catch(error){
                const errorMessage = error instanceof Error ? error.message : String(error)
                return {
                    content:[{
                        type:"text",
                        text: `Error: ${errorMessage} `
                    }]
                }
            }
        }
    )
}
