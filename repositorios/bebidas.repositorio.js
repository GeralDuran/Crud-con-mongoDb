// Capa de persistencia de bebidas

import mongoose from "mongoose";

const esquema = new mongoose.Schema(
  {
    nombre: { type: String, required: true },
    tamanioMl: { type: Number, required: true, min: 1 },
    precio: { type: Number, required: true, min: 0 },
  },
  { versionKey: false }
);

const Bebida = mongoose.model("Bebida", esquema);

/** Obtiene todos los registros. */
export async function obtenerTodosAsync() {
  return await Bebida.find();
}

/** Busca un registro por su id. Regresa null si no existe. */
export async function obtenerPorIdAsync(id) {
  return await Bebida.findById(id);
}

/** Agrega un registro nuevo y lo regresa con su _id. */
export async function agregarAsync(datos) {
  const nuevo = new Bebida(datos);
  await nuevo.save();
  return nuevo;
}

/** Actualiza un registro. Regresa null si no existe. */
export async function actualizarAsync(id, datos) {
  return await Bebida.findByIdAndUpdate(id, datos, { new: true, runValidators: true });
}

/** Elimina un registro. Regresa null si no existe. */
export async function borrarAsync(id) {
  return await Bebida.findByIdAndDelete(id);
}