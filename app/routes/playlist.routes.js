module.exports = app => {
  const playlistController = require("../controllers/playlist.controller.js");

  const router = require("express").Router();

  // Crear un nuevo 
  router.post("/", playlistController.create);

  // Obtener todos
  router.get("/", playlistController.findAll);

  // Obtener uno  por ID
  router.get("/:id", playlistController.findOne);

  // Actualizar uno por ID
  router.put("/:id", playlistController.update);

  // Eliminar uno  por ID
  router.delete("/:id", playlistController.delete);

  // Eliminar todos 
  router.delete("/", playlistController.deleteAll);

  app.use("/api/playlist", router);
};

//http://localhost:8081/api/playlist	Crear una nueva playlist
//GET	http://localhost:8081/api/playlist	Obtener todas las playlists
//GET	http://localhost:8081/api/playlist/:id	Obtener una playlist por su id (ej: http://localhost:8081/api/playlist/5)
//PUT	http://localhost:8081/api/playlist/:id	Actualizar una playlist por su id
//DELETE	http://localhost:8081/api/playlist/:id	Eliminar una playlist por su id
//DELETE	http://localhost:8081/api/playlist