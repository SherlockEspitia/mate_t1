import Empleado from "./empleado.js"

console.log("Iniciando la aplicación");

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    const empleadoForm = document.getElementById("empleadoForm");
    
    if (!empleadoForm) {
        console.error("Form not found!");
        return;
    }

    // Handle form submission
    empleadoForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent form from submitting
        
        // Get form data
        const formData = new FormData(empleadoForm);
        const nombre = formData.get('nombre');
        const horasTrabajadas = parseFloat(formData.get('horasTrabajadas'));
        const valorPorHora = parseFloat(formData.get('valorPorHora'));
        const porcentajeRetencion = parseFloat(formData.get('porcentajeRetencion'));
        const fechaNacimiento = new Date(formData.get('fechaNacimiento'));
        
        // Validate inputs
        if (!nombre || !horasTrabajadas || !valorPorHora || !porcentajeRetencion || !fechaNacimiento) {
            alert("Por favor, complete todos los campos");
            return;
        }
        
        // Create new employee
        const empleado = new Empleado(nombre, horasTrabajadas, valorPorHora, porcentajeRetencion, fechaNacimiento);
        
        // Display results
        console.log("Empleado creado:", empleado);
        displayEmployeeResults(empleado);
    });
});

function displayEmployeeResults(empleado) {
    const resultsDiv = document.getElementById('results') || createResultsDiv();
    
    resultsDiv.innerHTML = `
        <h3>Resultados para ${empleado.nombre}</h3>
        <p><strong>Salario Bruto:</strong> $${empleado.calcularSalarioBruto().toFixed(2)}</p>
        <p><strong>Descuento:</strong> $${empleado.descuento().toFixed(2)}</p>
        <p><strong>Salario Neto:</strong> $${empleado.salarioNeto().toFixed(2)}</p>
        <p><strong>Comisión:</strong> $${empleado.comision() ? empleado.comision().toFixed(2) : '0.00'}</p>
        <p><strong>Bonificación:</strong> $${empleado.bonificacion().toFixed(2)}</p>
        <p><strong>Total a Pagar:</strong> $${(empleado.salarioNeto() + (empleado.comision() || 0) + empleado.bonificacion()).toFixed(2)}</p>
    `;
}

function createResultsDiv() {
    const div = document.createElement('div');
    div.id = 'results';
    div.style.cssText = 'margin-top: 20px; padding: 20px; background-color: #f0f0f0; border-radius: 5px;';
    document.querySelector('main').appendChild(div);
    return div;
}
