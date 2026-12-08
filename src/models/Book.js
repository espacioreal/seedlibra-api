import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';

const Book = sequelize.define('Book', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: false,
  },
  authorName: {
    type: DataTypes.STRING(150),
    allowNull: false,
    field: 'author_name',
  },
  publisher: {
    type: DataTypes.STRING(100),
    defaultValue: 'Independiente',
  },
  genre: {
    type: DataTypes.STRING(50),
    allowNull: false,
  },
  synopsis: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  previewText: {
    type: DataTypes.TEXT,
    allowNull: true,
    field: 'preview_text',
  },
  format: {
    type: DataTypes.ENUM('digital', 'fisico', 'ambos'),
    defaultValue: 'digital',
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  stockPrint: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'stock_print',
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'user_id',
  },
}, {
  tableName: 'books',
});

export default Book;