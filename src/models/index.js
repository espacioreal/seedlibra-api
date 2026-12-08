import { sequelize } from '../config/db.js';
import User from './User.js';
import Book from './Book.js';

User.hasMany(Book, { foreignKey: 'userId', as: 'books', onDelete: 'CASCADE' });
Book.belongsTo(User, { foreignKey: 'userId', as: 'publisherUser' });

export { sequelize, User, Book };