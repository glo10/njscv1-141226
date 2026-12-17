import { model, Schema } from 'mongoose'

const userSchema = Schema({
    firstname: { type: String, required: true },
    lastname: { type: String, required: true },
    email: { type: String, unique: true },
    birthday: { type: Date}
})

export default model('User', userSchema)