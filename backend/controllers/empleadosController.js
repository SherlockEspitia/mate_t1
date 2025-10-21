const { Employee }=require('../models')
const {Op} = require('sequelize')
const {calcularSalarios}= require('../utils/calculations')

const crearEmpleado = async(req, res)=>{
    try{
        const {nombre, horasTrabajadas, valorHora, porcentajeRetencion, fechaNacimiento} = req.body

        if(!nombre || !horasTrabajadas || !valorHora || !porcentajeRetencion || !fechaNacimiento){
            return res.status(400).json({error:'Todos los campos son requeridos'})
        }
    }catch(e){
}
}