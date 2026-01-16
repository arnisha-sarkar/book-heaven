import { MongoClient, ServerApiVersion } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbname = process.env.DBNAME;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

export const dbConnect = async (cname) => {
  try {
    // কানেকশন চেক করা
    if (!client.connect()) {
      await client.connect();
    }
    return client.db(dbname).collection(cname);
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
    throw error; // এই এররটিই আপনার লগইন পেজে যাচ্ছে
  }
};
