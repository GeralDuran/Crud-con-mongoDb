// Router genérico para un CRUD sobre un repositorio.
// El repositorio debe exportar: obtenerTodosAsync, obtenerPorIdAsync,
// agregarAsync, actualizarAsync y borrarAsync.

import express from "express";

export function crearRouterCrud(repo) {
    const router = express.Router();

    // LISTAR
    router.get("/", async (req, res) => {
        return res.status(200).json(await repo.obtenerTodosAsync());
    });

    // OBTENER POR ID
    router.get("/:id", async (req, res) => {
        const item = await repo.obtenerPorIdAsync(req.params.id);
        if (!item) return res.status(404).json({ mensaje: "No encontrado" });
        return res.status(200).json(item);
    });

    // CREAR
    router.post("/", async (req, res) => {
        const creado = await repo.agregarAsync(req.body);
        return res.status(201).json(creado);
    });

    // ACTUALIZAR
    router.put("/:id", async (req, res) => {
        const actualizado = await repo.actualizarAsync(req.params.id, req.body);
        if (!actualizado) return res.status(404).json({ mensaje: "No encontrado" });
        return res.status(200).json(actualizado);
    });

    // ELIMINAR
    router.delete("/:id", async (req, res) => {
        const eliminado = await repo.borrarAsync(req.params.id);
        if (!eliminado) return res.status(404).json({ mensaje: "No encontrado" });
        return res.status(200).json(eliminado);
    });

    return router;
}
