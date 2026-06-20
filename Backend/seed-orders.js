require("dotenv").config();
const { MongoClient } = require("mongodb");

const sampleOrders = [
  {
    customerName: "John Doe",
    product: "Laptop",
    quantity: 1,
    createdAt: new Date()
  },
  {
    customerName: "Jane Smith",
    product: "Monitor",
    quantity: 2,
    createdAt: new Date()
  },
  {
    customerName: "Mike Johnson",
    product: "Keyboard",
    quantity: 3,
    createdAt: new Date()
  },
  {
    customerName: "Sarah Williams",
    product: "Mouse",
    quantity: 5,
    createdAt: new Date()
  },
  {
    customerName: "Robert Brown",
    product: "Headphones",
    quantity: 2,
    createdAt: new Date()
  }
];

const seedOrders = async () => {
  const client = new MongoClient(process.env.MONGO_URI);
  
  try {
    await client.connect();
    const db = client.db(process.env.DB_NAME || "E_Commerce");
    const ordersCollection = db.collection("orders");
    
    // Clear existing orders
    await ordersCollection.deleteMany({});
    
    // Insert sample orders
    const result = await ordersCollection.insertMany(sampleOrders);
    
    console.log(`✅ Successfully added ${result.insertedCount} sample orders to the database`);
    console.log("Sample Orders:");
    sampleOrders.forEach((order, index) => {
      console.log(`  ${index + 1}. ${order.customerName} - ${order.quantity}x ${order.product}`);
    });
  } catch (error) {
    console.error("❌ Error seeding orders:", error.message);
  } finally {
    await client.close();
  }
};

seedOrders();
