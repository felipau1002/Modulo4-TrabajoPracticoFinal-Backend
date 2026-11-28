import Perfil from '../Models/Perfil.js'



export async function obtenerPerfilesPorUsuario(usuarioId) {
  return await Perfil.find({usuario: usuarioId})
}


export async function obtenerPerfilPorId(perfilId, usuarioId) {
  return await Perfil.findOne({_id: perfilId, usuario: usuarioId})
}


export async function agregarPerfil(datos) {
  const perfilNuevo = new Perfil({
    ...datos,
    avatar: datos.avatar || "https://static.vecteezy.com/system/resources/previews/077/794/726/non_2x/simple-minimalist-avatar-user-profile-placeholder-in-dark-circle-shape-vector.jpg"
  })
  return await perfilNuevo.save()
}



export async function editarPerfil(id, nuevosDatos) {
  if(nuevosDatos.avatar === '') {
    nuevosDatos.avatar = "https://static.vecteezy.com/system/resources/previews/077/794/726/non_2x/simple-minimalist-avatar-user-profile-placeholder-in-dark-circle-shape-vector.jpg"
  }
  return await Perfil.findByIdAndUpdate(id, nuevosDatos)
}



export async function eliminarPerfil(id) {
  return await Perfil.findByIdAndDelete(id)
}



export async function obtenerPerfilAutenticado(perfilId, usuarioId) {
  return await Perfil.findOne({
    _id: perfilId,
    usuario: usuarioId
  })
}