import { Sequelize } from 'sequelize';

const sequelize = new Sequelize(process.env.DB_CONNECTION_STRING || '', {
  dialect: 'postgres', // or your preferred database dialect
  logging: false, // set to true to see SQL queries in the console
});

const connectDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

export { sequelize, connectDatabase };