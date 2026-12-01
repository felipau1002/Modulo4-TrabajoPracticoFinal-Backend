import { body } from 'express-validator'


export const validacionNombre = [
  body('nombre')
    .trim()
    .notEmpty().withMessage('El nombre es obligatorio')
    .isLength({min: 3, max: 90}).withMessage('El nombre debe tener entre 3 y 90 caracteres')
]


export const validacionDescripcion = [
  body('descripcion')
    .trim()
    .notEmpty().withMessage('La descripcion es obligatoria')
    .isLength({min: 20, max: 3000}).withMessage('El nombre debe tener entre 20 y 3000 caracteres')
]


export const validacionGeneros = [
  body('generos')
    .isArray({min: 1}).withMessage('Debe tener al menos un genero'),

  body('generos.*')
    .trim()
    .toUpperCase()
]


export const validacionPlataformas = [
  body('plataformas')
    .isArray({min: 1}).withMessage('Debe tener al menos una plataforma'),

  body('plataformas.*')
    .trim()
    .toUpperCase()
]


export const validacionFechaLanzamiento = [
  body('fechaLanzamiento')
    .isISO8601().withMessage('Debe ser una fecha valida')
]


export const validacionRatingEdad = [
  body('ratingEdad')
    .notEmpty().withMessage('El rating es obligatorio')
]


export const validacionImagen = [
  body('imagen')
    .isURL().withMessage('Debe ser una URL')
    .matches(/\.(jpg|jpeg|png|webp|gif)$/i).withMessage('Debe ser una URL valida')
]