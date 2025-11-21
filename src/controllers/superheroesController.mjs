import {
    obtenerSuperheroePorId,
    obtenerTodosLosSuperheroes,
    buscarSuperheroesPorAtributo,
    obtenerSuperheroesMayoresDe30,
    crearSuperheroe,
    actualizarSuperheroe,
    eliminarSuperheroe,
    eliminarSuperheroePorNombre
} from '../services/superheroesService.mjs';

import {
    renderizarSuperheroe,
    renderizarListaSuperheroes
} from '../views/responseView.mjs';

// Superheroes por ID
export async function obtenerSuperheroePorIdController(req, res){
    try {
        const {id} = req.params;
        const superheroe = await obtenerSuperheroePorId(id);
        if(!superheroe){
            return res.status(404).send({mensaje: 'Superheroe no encontrado'});
        }
        const superheroeFormateado = renderizarSuperheroe(superheroe);
        res.status(200).json(superheroeFormateado);
    } catch(error) {
        res.status(500).send({
            mensaje: 'Error al obtener el superheroe',
            error: error.message
        });
    }
}

// Todos los superheroes
export async function obtenerTodosLosSuperheroesController(req, res){
    try {
        const superheroes = await obtenerTodosLosSuperheroes();
        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
    } catch(error) {
        res.status(500).send({
            mensaje: 'Error al obtener los superheroes',
            error: error.message
        });
    }
}

// Superheroes por atributo
export async function buscarSuperheroesPorAtributoController(req, res){
    try {
        const {atributo, valor} = req.params;
        const superheroes = await buscarSuperheroesPorAtributo(atributo, valor);
        if(superheroes.length === 0){
            return res.status(404).send({mensaje: 'No se encontraron superheroes con ese atributo'});
        }
        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
    } catch(error) {
        res.status(500).send({
            mensaje: 'Error al buscar los superheroes',
            error: error.message
        });
    }
}

// Superheroes por atributos fijos
export async function obtenerSuperheroesMayoresDe30Controller(req, res){
    try {
        const superheroes = await obtenerSuperheroesMayoresDe30();
        if(superheroes.length === 0){
            return res.status(404).send({mensaje: 'No se encontraron superheroes mayores de 30 años'});
        }
        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
    } catch(error) {
        res.status(500).send({
            mensaje: 'Error al obtener superheroes mayores de 30',
            error: error.message
        });
    }
}

// Crear un superheroe
export async function crearSuperheroeController(req, res){
    try {
        const datos = req.body;
        const nuevoSuperheroe = await crearSuperheroe(datos);
        res.status(201).json(renderizarSuperheroe(nuevoSuperheroe));
    } catch(error) {
        res.status(500).send({
            mensaje: 'Error al crear el superheroe',
            error: error.message
        });
    }
}

// Editar un superheroe por id
export async function actualizarSuperheroePorIdController(req, res){
    try {
        const { id } = req.params;
        const datos = req.body;
        const superheroeActualizado = await actualizarSuperheroe(id, datos);
        if (!superheroeActualizado){
            return res.status(404).json({mensaje: 'Superheroe no encontrado'});
        }
        res.status(200).json(renderizarSuperheroe(superheroeActualizado));
    } catch(error) {
        res.status(500).json({
            mensaje: 'Error al actualizar el superheroe',
            error: error.message
        });
    }
}

// Eliminar un superheroe por id
export async function eliminarSuperheroePorIdController(req, res){
    try {
        const { id } = req.params;
        const superheroeEliminado = await eliminarSuperheroe(id);
        if (!superheroeEliminado){
            return res.status(404).json({mensaje: 'Superheroe no encontrado'});
        }
        res.status(200).json({mensaje: 'Superheroe eliminado correctamente'});
    } catch(error) {
        res.status(500).json({
            mensaje: 'Error al eliminar el superheroe',
            error: error.message
        });
    }
}

// Eliminar un superheroe por nombre
export async function eliminarSuperheroePorNombreController(req, res){
    try {
        const { nombre } = req.params;
        const superheroeEliminado = await eliminarSuperheroePorNombre(nombre);
        if (!superheroeEliminado){
            return res.status(404).json({mensaje: 'Superheroe no encontrado'});
        }
        res.status(200).json({mensaje: 'Superheroe eliminado correctamente'});
    } catch(error) {
        res.status(500).json({
            mensaje: 'Error al eliminar el superheroe',
            error: error.message
        });
    }
}