// Esta es la capa donde se persisten los datos

import mongoose from "mongoose";

const CADENA_CONEXION = "mongodb://root:12345678@localhost:27017/crud-db?authSource=admin";




// Esquema de la colección de pizzas
const pizzaSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true },
    descripcion: { type: String, required: true },
  },
  { versionKey: false }
);

const Pizza = mongoose.model("Pizza", pizzaSchema);

// Conexión a MongoDB
mongoose
  .connect(CADENA_CONEXION)
  .then(() => console.log("Conectado a MongoDB"))
  .catch((err) => console.error("Error al conectar:", err));

/**
 * Obtiene todas las pizzas de la base de datos.
 * @returns  La lista con todas las pizzas.
 */
export async function obtenerTodasLasPizzasAsync() {
  const pizzas = await Pizza.find();
  return pizzas;
}

/**
 * Busca una pizza por su id.
 * @param id - Identificador de la pizza.
 * @returns La pizza encontrada, o undefined si no existe.
 */
export async function obtenerPizzaPorIdAsync(id) {
  const pizza = await Pizza.findById(id);
  return pizza;
}

/**
 * Agrega una nueva pizza a la base de datos.
 * @param  pizza - Objeto con nombre y descripcion.
 * @returns  La pizza insertada.
 */
export async function agregarPizzaAsync(pizza) {
  const pizzaNueva = new Pizza(pizza);
  await pizzaNueva.save();
  return pizzaNueva;
}

/**
 * Actualiza el nombre y la descripción de una pizza.
 * @param id - Identificador de la pizza.
 * @param  pizzaActualizada - Objeto con los nuevos datos.
 * @returns  La pizza actualizada, o undefined si no existe.
 */
export async function actualizarPizzaAsync(id, pizzaActualizada) {
  const pizza = await Pizza.findByIdAndUpdate(id, pizzaActualizada, {
    new: true,
  });
  return pizza;
}

/**
 * Elimina una pizza de la base de datos.
 * @param id - Identificador de la pizza.
 * @returns  La pizza eliminada, o undefined si no existe.
 */
export async function borrarPizzaAsync(id) {
  const pizzaEliminada = await Pizza.findByIdAndDelete(id);
  return pizzaEliminada;
}
