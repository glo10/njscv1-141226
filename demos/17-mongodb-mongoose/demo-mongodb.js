import { MongoClient } from "mongodb";

/**
 *
 * // SQL et NO-SQL
 * tables => collections
 * tuples, lignes, enregistrements => documents
 */
const client = new MongoClient("mongodb://username:password@localhost:27017");

try {
  await client.connect();
  const db = client.db("demos");
  const productCollection = db.collection("products");
  // CREATE
  const newOneProduct = await productCollection.insertOne({
    reference: "ref-1",
    description: "desc-1",
    price: 10,
  });
  const newManyProducts = await productCollection.insertMany([
    {
      name: "product-2",
      description: "desc-2",
      price: 10,
    },
    {
      name: "product-3",
      category: {
        name: "Cat-1",
      },
    },
    {
      description: "desc-3",
      quantity: 10,
    },
  ]);
  // READ
  // .find() ne retourne pas directement les données (il retourne un pointer)
  const products = await productCollection.find().toArray(); // toArray() à partir du pointer récupère les données
  const productsPrice10 = await productCollection.find({ price: 10 }).toArray();
  // UPDATE
  const updateOneProduct = await productCollection.updateOne(
    { name: "product-3" },
    { $set: { supplier: "Danone", stock: 100 } },
  );
  // DELETE
  const deleteOneProduct = await productCollection.deleteOne({
    name: "product-2",
  });
  console.log("CREATE", newOneProduct, newManyProducts);
  console.log("READ", products, productsPrice10);
  console.log("UPDATE", updateOneProduct);
  console.log("DELETE", deleteOneProduct);
} catch (error) {
  console.log("Error connexion Mongo", error);
}
