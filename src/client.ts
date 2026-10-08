import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

async function main() {
  const transport = new StdioClientTransport({
    command: "npm",
    args: ["run", "server:dev"],
  });

  const client = new Client(
    {
      name: "test-client",
      version: "1.0.0",
    },
    {
      capabilities: {},
    }
  );

  await client.connect(transport);

  // List available tools
  const tools = await client.listTools();
  console.log("Available tools:", tools.tools.map(t => t.name));

  // Use the create-user tool
  const result = await client.callTool({
    name: "create-user",
    arguments: {
      name: "John",
      email: "john@test.com",
      address: "123 Main St",
      phone: "555-1234"
    }
  });

  console.log("User creation result:", result);
  
  await client.close();
}

main().catch(console.error);
