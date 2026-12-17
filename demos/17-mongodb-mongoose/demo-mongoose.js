import { mongoose } from "mongoose";
import UserModel from './models/schemas/user-schema.js'
import ProductModel from './models/schemas/product-schema.js'
try {
  const res = await mongoose.connect(
    "mongodb://username:password@localhost:27017",
  );
  if (res.connection.readyState !== 1) {
    throw new Error("KO");
  }
} catch (error) {
  console.log("Error connexion Mongoose", error);
}

const vero = new UserModel({
    firstname: 'Veronique',
    lastname: 'Mars'
})
// CREATE
vero.save()
.then(res => console.log('insertion vero', res))
.catch(error => console.error('error insertion', error))

// READ
UserModel.find()
.then(res => console.log('lecture tous les utilisateurs', res))
.catch(error => console.error('error lecture', error))