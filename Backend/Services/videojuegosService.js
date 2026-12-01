import Videojuego from "../Models/Videojuego.js"




export async function obtenerVideojuegos(pagina, fechaLanzamiento, ratingEdad, busqueda, clasificacionEdad) {
  const saltarJuegos = (pagina - 1) * 10

  const filtros = {}

  if(fechaLanzamiento) {
    filtros.$expr = {
      $eq: [
        { $year: '$fechaLanzamiento' },
        Number(fechaLanzamiento)
      ]
    }
  }

  if(ratingEdad) {
    filtros.ratingEdad = ratingEdad
  } else if(clasificacionEdad === 'infantil') {
    filtros.ratingEdad = { $in: ['Everyone', 'Everyone 10+'] }
  } else if(clasificacionEdad === 'adolescente') {
    filtros.ratingEdad = { $in: ['Everyone', 'Everyone 10+', 'Teen'] }
  }

  if(busqueda) {
    filtros.nombre = { $regex: busqueda, $options: 'i' }
  }

  const videojuegos = await Videojuego.find(filtros).skip(saltarJuegos).limit(20)

  const totalVideojuegos = await Videojuego.countDocuments(filtros)

  let totalPaginas = 0

  for(let i = 0; i < totalVideojuegos; i+= 10) {
    totalPaginas++
  }

  return { videojuegos, totalVideojuegos, totalPaginas }
}



export async function obtenerVideojuegoPorID(id) {
  return await Videojuego.findById(id)
}



export async function agregarVideojuego(juego) {
  const juegoNuevo = new Videojuego(juego)
  return await juegoNuevo.save()
}



export async function editarVideojuego(id, juegoEditado) {
  return await Videojuego.findByIdAndUpdate(id, juegoEditado)
}



export async function eliminarVideojuego(id) {
  return await Videojuego.findByIdAndDelete(id)
}