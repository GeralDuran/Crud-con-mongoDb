// Capa de persistencia de tamaños

import mongoose from "mongoose";

const esquema = new mongoose.Schema(
  {
    nombre: { type: String, required: true },
    diametroCm: { type: Number, required: true, min: 1 },
    precio: { type: Number, required: true, min: 0 },
  },
  { versionKey: false }
);

const Tamanio = mongoose.model("Tamanio", esquema);

/** Obtiene todos los registros. */
export async function obtenerTodosAsync() {
  return await Tamanio.find();
}

/** Busca un registro por su id. Regresa null si no existe. */
export async function obtenerPorIdAsync(id) {
  return await Tamanio.findById(id);
}

/** Agrega un registro nuevo y lo regresa con su _id. */
export async function agregarAsync(datos) {
  const nuevo = new Tamanio(datos);
  await nuevo.save();
  return nuevo;
}

/** Actualiza un registro. Regresa null si no existe. */
export async function actualizarAsync(id, datos) {
  return await Tamanio.findByIdAndUpdate(id, datos, { new: true, runValidators: true });
}

/** Elimina un registro. Regresa null si no existe. */
export async function borrarAsync(id) {
  return await Tamanio.findByIdAndDelete(id);
}