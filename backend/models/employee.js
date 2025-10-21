'use strict';
const {Model} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Employee extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Employee.init({
    nombre: DataTypes.STRING,
    horasTrabajadas: DataTypes.FLOAT,
    valorPorHora: DataTypes.FLOAT,
    porcentajeRetencion: DataTypes.FLOAT,
    fechaNacimiento: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'Employee',
  });
  return Employee;
};