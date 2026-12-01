import mongoose from "mongoose";


const perfilSchema = new mongoose.Schema(
  {
    usuario: {type: mongoose.Schema.Types.ObjectId, ref: "Usuario", required: true},
    nombre: {type: String, required: true},
    avatar: {type: String, default: "https://static.vecteezy.com/system/resources/previews/077/794/726/non_2x/simple-minimalist-avatar-user-profile-placeholder-in-dark-circle-shape-vector.jpg"},
    rol: {type: String, default: "usuario"},
    clasificacionEdad: {type: String, required: true}
  },
  {
    timestamps: true,
    collection: "Perfiles"
  }
)

const Perfil = mongoose.model('Perfil', perfilSchema)


export default Perfil