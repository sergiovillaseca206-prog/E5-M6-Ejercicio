//alternativa antigua con motor v16
// esta alternative funciono al instalar una version antigua de yargs
// npm install yargs@16.2.0
const yargs = require('yargs');

// Definimos el comando
yargs.command(
  'crear',
  'Crea una nueva tarea',
  {
    titulo: {
      describe: 'El título de la tarea',
      demandOption: true,
      type: 'string'
    }
  },
  function (argv) {
    try {
      console.log(`Tarea "${argv.titulo}" creada exitosamente.`);
    } catch (error) {
      console.error('Ha ocurrido un error inesperado.');
    }
  }
);

yargs.parse();