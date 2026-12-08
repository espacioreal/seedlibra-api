import swaggerJsdoc from 'swagger-jsdoc';

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'SeedLibra API REST',
      version: '1.0.0',
      description: 'API REST para la promoción y catálogo de literatura independiente - Diplomatura Backend UNTREF',
    },
    servers: [
      {
        url: 'http://localhost:3008',
        description: 'Servidor local de desarrollo',
      },
    ],
    components: {
      schemas: {
        User: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            username: { type: 'string', example: 'lorena_c' },
            email: { type: 'string', example: 'lorena@seedlibra.com' },
            role: { type: 'string', enum: ['lector', 'autor', 'editorial', 'admin'], example: 'autor' },
          },
        },
        Book: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            title: { type: 'string', example: 'Nota para un caballo atropellado antes de llegar a Ing. White' },
            authorName: { type: 'string', example: 'Lorena Curruhinca' },
            publisher: { type: 'string', example: 'Independiente' },
            genre: { type: 'string', example: 'Poesía' },
            synopsis: { type: 'string', example: 'Exploración a través del espacio del poema...' },
            previewText: { type: 'string', example: 'Anotación sobre la gratuidad de la muerte...' },
            format: { type: 'string', enum: ['digital', 'fisico', 'ambos'], example: 'digital' },
            price: { type: 'number', example: 4500.00 },
            stockPrint: { type: 'integer', example: 15 },
            userId: { type: 'integer', example: 1 },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.js'],
};

export const swaggerSpec = swaggerJsdoc(options);