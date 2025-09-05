// Utilizamos module.exports para exportar objetos para que puedan ser utilizados en otras clases
module.exports = (sequelize, Sequelize) => {
    // Definimos la entidad "playlist" con los atributos solicitados
    const Playlist = sequelize.define("playlist", {
        nombreCancion: {
            type: Sequelize.STRING,
            primaryKey: true
          
        },
        id: {
            type: Sequelize.INTEGER,
            autoIncrement: true
        },
        descripcion: {
            type: Sequelize.STRING
        },
        autor: {
            type: Sequelize.STRING
        },
        duracion:{
         type: Sequelize.INTEGER
        },
        extensioncancion: {
            type: Sequelize.STRING
        },
        album: {
            type: Sequelize.STRING
        },
         anioPublicacion: {
            type: Sequelize.STRING
        }
    });
    return Playlist;
};
