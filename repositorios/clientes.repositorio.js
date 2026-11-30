// Capa de persistencia de clientes

import mongoose from "mongoose";

const esquema = new mongoose.Schema(
  {
    nombre: { type: String, required: true },
    telefono: { type: String, required: true },
    direccion: { type: String, required: true },
    email: { type: String },
  },
  { versionKey: false }
);

const Cliente = mongoose.model("Cliente", esquema);

/** Obtiene todos los registros. */
export async function obtenerTodosAsync() {
  return await Cliente.find();
}

/** Busca un registro por su id. Regresa null si no existe. */
export async function obtenerPorIdAsync(id) {
  return await Cliente.findById(id);
}

/** Agrega un registro nuevo y lo regresa con su _id. */
export async function agregarAsync(datos) {
  const nuevo = new Cliente(datos);
  await nuevo.save();
  return nuevo;
}

/** Actualiza un registro. Regresa null si no existe. */
export async function actualizarAsync(id, datos) {
  return await Cliente.findByIdAndUpdate(id, datos, { new: true, runValidators: true });
}

/** Elimina un registro. Regresa null si no existe. */
export async function borrarAsync(id) {
  return await Cliente.findByIdAndDelete(id);
}