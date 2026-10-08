import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

// Random user data generator
const firstNames = [
  "Emma", "Liam", "Olivia", "Noah", "Ava", "William", "Sophia", "James", "Isabella", "Benjamin",
  "Charlotte", "Lucas", "Amelia", "Henry", "Mia", "Alexander", "Harper", "Mason", "Evelyn", "Michael",
  "Abigail", "Ethan", "Emily", "Daniel", "Elizabeth", "Jacob", "Sofia", "Logan", "Avery", "Jackson"
];

const lastNames = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis", "Rodriguez", "Martinez",
  "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore", "Jackson", "Martin",
  "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis", "Robinson"
];

const streets = [
  "Oak Street", "Main Street", "First Avenue", "Second Avenue", "Park Road", "Elm Street", "Cedar Lane",
  "Maple Drive", "Pine Street", "Washington Street", "Lincoln Avenue", "Jefferson Street", "Madison Avenue",
  "Franklin Street", "Roosevelt Road", "Kennedy Drive", "Wilson Street", "Johnson Avenue", "Brown Street",
  "Davis Lane", "Miller Road", "Garcia Street", "Martinez Avenue", "Anderson Drive", "Taylor Street"
];

const cities = [
  "New York", "Los Angeles", "Chicago", "Houston", "Phoenix", "Philadelphia", "San Antonio", "San Diego",
  "Dallas", "San Jose", "Austin", "Jacksonville", "Fort Worth", "Columbus", "Charlotte", "San Francisco",
  "Indianapolis", "Seattle", "Denver", "Washington", "Boston", "El Paso", "Nashville", "Detroit", "Oklahoma City"
];

const states = [
  "NY", "CA", "IL", "TX", "AZ", "PA", "TX", "CA", "TX", "CA", "TX", "FL", "TX", "OH", "NC", "CA",
  "IN", "WA", "CO", "DC", "MA", "TX", "TN", "MI", "OK"
];

function generateRandomUser() {
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  const street = streets[Math.floor(Math.random() * streets.length)];
  const city = cities[Math.floor(Math.random() * cities.length)];
  const state = states[Math.floor(Math.random() * states.length)];
  const streetNumber = Math.floor(Math.random() * 9999) + 1;
  
  return {
    name: `${firstName} ${lastName}`,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
    address: `${streetNumber} ${street}, ${city}, ${state}`,
    phone: `555-${Math.floor(Math.random() * 9000) + 1000}`
  };
}

async function createRandomUsers() {
  const transport = new StdioClientTransport({
    command: "npm",
    args: ["run", "server:dev"],
  });

  const client = new Client(
    {
      name: "random-users-client",
      version: "1.0.0",
    },
    {
      capabilities: {},
    }
  );

  await client.connect(transport);

  console.log("Creating 10 random users...\n");

  for (let i = 1; i <= 10; i++) {
    const user = generateRandomUser();
    
    try {
      const result = await client.callTool({
        name: "create-user",
        arguments: user
      });

      console.log(`${i}. Created user: ${user.name} (${user.email})`);
      console.log(`   Address: ${user.address}`);
      console.log(`   Phone: ${user.phone}`);
      console.log(`   Result: ${result.content[0].text}\n`);
    } catch (error) {
      console.error(`Failed to create user ${i}:`, error);
    }
  }

  await client.close();
  console.log("✅ All 10 random users created successfully!");
}

createRandomUsers().catch(console.error);
