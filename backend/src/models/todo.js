'use strict';
module.exports = (sequelize, DataTypes) => {
  const Todo = sequelize.define('Todo', {
    title: DataTypes.STRING,
    done: { type: DataTypes.BOOLEAN, defaultValue: false }
  }, {});
  return Todo;
};
