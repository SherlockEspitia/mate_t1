class Empleado{

    constructor(nombre, horasTrabajadas, valorPorHora, porcentajeRetencion, fechaNacimiento){
        this.nombre = nombre;
        this.horasTrabajadas = horasTrabajadas;
        this.valorPorHora = valorPorHora;
        this.porcentajeRetencion = porcentajeRetencion;
        this.fechaNacimiento = fechaNacimiento;
    }
    // 1. Salario bruto = horas trabajadas × valor por hora 
    calcularSalarioBruto(){
        return this.horasTrabajadas * this.valorPorHora;
    }
    
    // 2. Descuento = salario bruto × (porcentaje de retención ÷ 100) 
    descuento(){
        return this.calcularSalarioBruto() * (this.porcentajeRetencion/100)
    }

    // 3. Salario neto = salario bruto - descuento
    salarioNeto(){
        return this.calcularSalarioBruto() - this.descuento()
    }

    // 4. Comisión = si las horas trabajadas son superiores a 40, darle una comisión del 5% por horas extras en su salario neto
    comision(){
        if (this.horasTrabajadas > 40) {
            return (this.salarioNeto() * 0.05)*(this.horasTrabajadas - 40)
        }
        return 0;
    }

    // 5. si el empleado tiene más de 50 años, hacerle una bonificación del 8.5% del Salario neto
    bonificacion(){
        if (this.fechaNacimiento.getFullYear() < new Date().getFullYear() - 50) {
            return this.salarioNeto() * 0.085
        }
        return 0
    }
}

export default Empleado 