// alternativa moderna con motor v18 y superior es me funciono
const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');

const yargsInstance = yargs(hideBin(process.argv));

yargsInstance.command({
  command: 'crear',
  describe: 'Crea una nueva tarea',
  builder: {
    titulo: {
      describe: 'El título de la tarea',
      demandOption: true,
      type: 'string'
    }
  },
  handler: (argv) => {
    try {
      console.log(`Tarea "${argv.titulo}" creada exitosamente.`);
    } catch (error) {
      console.error('Ha ocurrido un error inesperado.');
    }
  }
})
.parse();




