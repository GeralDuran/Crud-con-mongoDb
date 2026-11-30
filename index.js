//se importa de esta manera en module y lo demas queda igual
import express from "express";
import cors from 'cors'
import { obtenerTodasLasPizzasAsync, obtenerPizzaPorIdAsync, agregarPizzaAsync, actualizarPizzaAsync, borrarPizzaAsync } from './repositorios/pizzas.repositorio.js'


import { crearRouterCrud } from './rutas/crud.router.js'
import * as tamaniosRepo from './repositorios/tamanios.repositorio.js'
import * as bebidasRepo from './repositorios/bebidas.repositorio.js'
import * as clientesRepo from './repositorios/clientes.repositorio.js'
const app = express();
app.use(cors());

const PORT = 3000; // Puerto en el que escuchará el servidor

//configuracion para el body en un post
app.use(express.json());
app.use(express.urlencoded({extended: true }));


// LISTAR TODAS LAS PIZZAS
app.get("/api/v1/pizzas", async (req, res) => {
    const pizzas = await obtenerTodasLasPizzasAsync()   
    return res.status(200).json(pizzas);
});

// OBTENER PIZZA POR ID
app.get("/api/v1/pizzas/:id", async (req, res) => {

    const id = req.params.id;

    const pizza = await obtenerPizzaPorIdAsync(id);

    if (!pizza) {
        return res.status(404).json({
            mensaje: "Pizza no encontrada"
        });
    }

    return res.status(200).json(pizza);
});

// Agrega la pizza

app.post("/api/v1/pizzas", async (req, res) => {

    const pizza = req.body;

    const pizzaCreada = await agregarPizzaAsync(pizza);

    return res.status(201).json(pizzaCreada);
});

//Actualiza la pizza

app.put("/api/v1/pizzas/:id", async (req, res) => {

    const id = req.params.id;

    const pizzaActualizada = req.body;

    const pizza = await actualizarPizzaAsync(
        id,
        pizzaActualizada
    );

    if (!pizza) {
        return res.status(404).json({
            mensaje: "Pizza no encontrada"
        });
    }

    return res.status(200).json(pizza);
});

//Borra la pizza

app.delete("/api/v1/pizzas/:id", async (req, res) => {

    const id = req.params.id;

    const pizza = await borrarPizzaAsync(id);

    if (!pizza) {
        return res.status(404).json({
            mensaje: "Pizza no encontrada"
        });
    }

    return res.status(200).json(pizza);
});



// CRUD de tamaños, bebidas y clientes
app.use("/api/v1/tamanios", crearRouterCrud(tamaniosRepo));
app.use("/api/v1/bebidas", crearRouterCrud(bebidasRepo));
app.use("/api/v1/clientes", crearRouterCrud(clientesRepo));

// Manejo de errores: datos inválidos (400) e id con formato inválido (404)
app.use((err, req, res, next) => {
    if (err.name === "ValidationError") {
        return res.status(400).json({ mensaje: "Datos inválidos", detalle: err.message });
    }
    if (err.name === "CastError") {
        return res.status(404).json({ mensaje: "No encontrado" });
    }
    console.error(err);
    return res.status(500).json({ mensaje: "Error interno del servidor" });
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor Express escuchando en el puerto http://localhost:${PORT}`);
});
