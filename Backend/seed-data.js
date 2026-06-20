require("dotenv").config();
const { MongoClient } = require("mongodb");

const sampleUsers = [
  {
    name: "Balaji Rapolu",
    email: "balaji@example.com",
    phone: "555-0101",
    address: "123 Main St, New York, NY"
  },
  {
    name: "Charan Bendalam",
    email: "charan@example.com",
    phone: "555-0102",
    address: "456 Oak Ave, Los Angeles, CA"
  },
  {
    name: "Sandeep Nambi",
    email: "sandeep@example.com",
    phone: "555-0103",
    address: "789 Pine Rd, Chicago, IL"
  },
  {
    name: "Venkatesh Rachamadugu",
    email: "venkatesh@example.com",
    phone: "555-0104",
    address: "321 Elm St, Houston, TX"
  },
  {
    name: "Jogith Manchikanti",
    email: "jogith@example.com",
    phone: "555-0105",
    address: "654 Maple Dr, Phoenix, AZ"
  }
];

const sampleProducts = [
  {
    name: "Laptop",
    price: 83000,
    description: "High-performance laptop with 16GB RAM"
  },
  {
    name: "Monitor",
    price: 24900,
    description: "4K Ultra HD Monitor, 27 inch"
  },
  {
    name: "Keyboard",
    price: 6650,
    description: "Mechanical RGB Keyboard"
  },
  {
    name: "Mouse",
    price: 4150,
    description: "Wireless Gaming Mouse"
  },
  {
    name: "Headphones",
    price: 12450,
    description: "Noise-cancelling Headphones"
  }
];

const seedData = async () => {
  const client = new MongoClient(process.env.MONGO_URI);
  
  try {
    await client.connect();
    const db = client.db(process.env.DB_NAME || "E_Commerce");
    
    const usersCollection = db.collection("users");
    const productsCollection = db.collection("products");
    const ordersCollection = db.collection("orders");
    
    // Clear existing data
    console.log("🗑️  Clearing existing data...");
    await usersCollection.deleteMany({});
    await productsCollection.deleteMany({});
    await ordersCollection.deleteMany({});
    
    // Insert users
    console.log("👥 Adding users...");
    const usersResult = await usersCollection.insertMany(sampleUsers);
    console.log(`✅ Added ${usersResult.insertedCount} users\n`);
    
    // Insert products
    console.log("📦 Adding products...");
    const productsResult = await productsCollection.insertMany(sampleProducts);
    console.log(`✅ Added ${productsResult.insertedCount} products\n`);
    
    // Fetch users and products for orders
    const users = await usersCollection.find({}).toArray();
    const products = await productsCollection.find({}).toArray();
    
    // Create orders with real user and product names
    const sampleOrders = [
      {
        customerName: users[0].name,
        product: products[0].name,
        quantity: 1,
        createdAt: new Date()
      },
      {
        customerName: users[1].name,
        product: products[1].name,
        quantity: 2,
        createdAt: new Date()
      },
      {
        customerName: users[2].name,
        product: products[2].name,
        quantity: 3,
        createdAt: new Date()
      },
      {
        customerName: users[3].name,
        product: products[3].name,
        quantity: 5,
        createdAt: new Date()
      },
      {
        customerName: users[4].name,
        product: products[4].name,
        quantity: 2,
        createdAt: new Date()
      }
    ];
    
    // Insert orders
    console.log("📋 Adding orders with real users and products...");
    const ordersResult = await ordersCollection.insertMany(sampleOrders);
    console.log(`✅ Added ${ordersResult.insertedCount} orders\n`);
    
    console.log("═══════════════════════════════════════");
    console.log("📊 SAMPLE DATA SUMMARY:");
    console.log("═══════════════════════════════════════");
    console.log("\n👥 Users:");
    users.forEach((user, index) => {
      console.log(`  ${index + 1}. ${user.name} (${user.email})`);
    });
    
    console.log("\n📦 Products:");
    products.forEach((product, index) => {
      console.log(`  ${index + 1}. ${product.name} - $${product.price}`);
    });
    
    console.log("\n📋 Orders:");
    sampleOrders.forEach((order, index) => {
      console.log(`  ${index + 1}. ${order.customerName} ordered ${order.quantity}x ${order.product}`);
    });
    console.log("\n✅ Database seeded successfully!");
    
  } catch (error) {
    console.error("❌ Error seeding data:", error.message);
  } finally {
    await client.close();
  }
};

seedData();
