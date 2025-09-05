// Importamos los modelos desde db
const db = require("../models");
const Playlist = db.playlist;
const Op = db.Sequelize.Op;

// Crear y guardar una nueva playlist
exports.create = (req, res) => {
    if (!req.body.nombreCancion) {
        res.status(400).send({
            message: "El nombre de la canción no puede estar vacío."
        });
        return;
    }

    const playlist = {
        nombreCancion: req.body.nombreCancion,
        id: req.body.id,
        descripcion: req.body.descripcion,
        autor: req.body.autor,
        duracion: req.body.duracion,
        extensioncancion: req.body.extensioncancion,
        album: req.body.album,
        anioPublicacion: req.body.anioPublicacion
    };

    Playlist.create(playlist)
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al crear la playlist."
            });
        });
};

// Obtener todas las playlists (con filtro opcional por nombreCancion)
exports.findAll = (req, res) => {
    const nombreCancion = req.query.nombreCancion;
    const condition = nombreCancion
        ? { nombreCancion: { [Op.iLike]: `%${nombreCancion}%` } }
        : null;

    Playlist.findAll({ where: condition })
        .then(data => {
            res.send(data);
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al recuperar las playlists."
            });
        });
};

// Obtener una sola playlist por ID
exports.findOne = (req, res) => {
    const id = req.params.id;

    Playlist.findByPk(id)
        .then(data => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `No se encontró la playlist con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al recuperar la playlist con id=" + id
            });
        });
};

// Actualizar una playlist por ID
exports.update = (req, res) => {
    const id = req.params.id;

    Playlist.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Playlist actualizada correctamente."
                });
            } else {
                res.send({
                    message: `No se pudo actualizar la playlist con id=${id}. Verifica si existe o si el cuerpo está vacío.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar la playlist con id=" + id
            });
        });
};

// Eliminar una playlist por ID
exports.delete = (req, res) => {
    const id = req.params.id;

    Playlist.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Playlist eliminada correctamente."
                });
            } else {
                res.send({
                    message: `No se pudo eliminar la playlist con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "No se pudo eliminar la playlist con id=" + id
            });
        });
};

// Eliminar todas las playlists
exports.deleteAll = (req, res) => {
    Playlist.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} playlists eliminadas correctamente.` });
        })
        .catch(err => {
            res.status(500).send({
                message: err.message || "Ocurrió un error al eliminar todas las playlists."
            });
        });
};


// Actualizar por ID
exports.update = (req, res) => {
    const id = req.params.id;

    Playlist.update(req.body, {
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Actualizado correctamente."
                });
            } else {
                res.send({
                    message: `No se pudo actualizar con id=${id}. Verifica si existe o si el cuerpo está vacío.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "Error al actualizar con id=" + id
            });
        });
};

// Eliminar por ID
exports.delete = (req, res) => {
    const id = req.params.id;

    Playlist.destroy({
        where: { id: id }
    })
        .then(num => {
            if (num == 1) {
                res.send({
                    message: "Eliminado correctamente."
                });
            } else {
                res.send({
                    message: `No se pudo eliminar el con id=${id}.`
                });
            }
        })
        .catch(err => {
            res.status(500).send({
                message: "No se pudo eliminar con id=" + id
            });
        });
};

// Eliminar todos
exports.deleteAll = (req, res) => {
    Playlist.destroy({
        where: {},
        truncate: false
    })
        .then(nums => {
            res.send({ message: `${nums} eliminados correctamente.` });
        })
        .catch(err => {
            res.status(500).send({
                message:
                    err.message || "Ocurrió un error al eliminar todos."
            });
        });
};
