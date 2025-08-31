// app.js - Lógica de facturación ALQUIPC
import { validarDiasInputs, validarFormulario } from './validacion.js';


document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('alquilerForm');
    const resumen = document.getElementById('resumen');

// Importar funciones de validacion.js

    const diasInput = document.getElementById('dias');
    const diasAdicionalesInput = document.getElementById('diasAdicionales');
    const diasMsg = document.getElementById('diasMsg');
    const diasAdicionalesMsg = document.getElementById('diasAdicionalesMsg');
    const diasAlquilerAdvertencia = document.getElementById('diasAlquilerAdvertencia');
    const diasAdicionalesAdvertencia = document.getElementById('diasAdicionalesAdvertencia');

    function ejecutarValidacionDiasInputs() {
        validarDiasInputs(diasInput, diasAdicionalesInput, diasMsg, diasAdicionalesMsg, diasAlquilerAdvertencia, diasAdicionalesAdvertencia);
    }

    diasInput.addEventListener('input', ejecutarValidacionDiasInputs);
    diasAdicionalesInput.addEventListener('input', ejecutarValidacionDiasInputs);
    ejecutarValidacionDiasInputs();

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        // Generar ID de cliente aleatorio
        const idCliente = 'ALQ-' + Math.floor(Math.random() * 1000000);
        const nombre = document.getElementById('nombre').value.trim();
        const apellido = document.getElementById('apellido').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const email = document.getElementById('email').value.trim();
        const equipos = parseInt(document.getElementById('equipos').value);
        const dias = parseInt(diasInput.value);
        const diasAdicionales = parseInt(diasAdicionalesInput.value);
        const tipoAlquiler = document.getElementById('tipoAlquiler').value;

        // Validaciones
        const mensajeValidacion = validarFormulario(equipos, dias, diasAdicionales);
        if (mensajeValidacion) {
            alert(mensajeValidacion);
            return;
        }

        // Cálculo de valores
        const valorPorDia = 35000;
        const domicilioBase = 15000;
        let subtotalAdicional = diasAdicionales * equipos * valorPorDia;
        let totalDias = dias + diasAdicionales;
        let subtotal = equipos * valorPorDia * totalDias;
        let descuento = 0;
        let incremento = 0;
        let domicilio = 0;
        let detalleIncremento = [];
        let detalleDescuento = [];

        // Lógica de domicilio
        if (tipoAlquiler === 'ciudad') {
            domicilio = domicilioBase;
            detalleIncremento.push(`Servicio de domicilio dentro de la ciudad: $${domicilio.toLocaleString('es-CO')}`);
        } else if (tipoAlquiler === 'fuera') {
            domicilio = domicilioBase + domicilioBase * 0.05;
            incremento = domicilioBase * 0.05;
            detalleIncremento.push(`Incremento del 5% por servicio de domicilio fuera de la ciudad: $${incremento.toLocaleString('es-CO')} `);
        }
        

        // Días adicionales: descuento 2% por cada día adicional
        if (diasAdicionales > 0) {
            let descuentoAdicional = subtotalAdicional * 0.02;
            descuento += descuentoAdicional;
            detalleDescuento.push(`Descuento de 2% por días adicionales (${diasAdicionales}): $${descuentoAdicional.toLocaleString('es-CO')}`);
        }

        // Tipo de alquiler
        if (tipoAlquiler === 'establecimiento') {
            let descuentoAdicional = subtotal * 0.05;
            descuento += descuentoAdicional;
            detalleDescuento.push(`Descuento del 5% por alquiler dentro del establecimiento: $${descuentoAdicional.toLocaleString('es-CO')}`);
        }

        let total = subtotal + domicilio - descuento;

        // Mostrar resumen
        resumen.innerHTML = `
        <div class="card">
            <div class="card-header bg-success text-white">Resumen de la Solicitud</div>
            <div class="card-body">
                <p><strong>ID Cliente:</strong> ${idCliente}</p>
                <p><strong>Nombre:</strong> ${nombre} ${apellido}</p>
                <p><strong>Teléfono:</strong> ${telefono}</p>
                <p><strong>E-mail:</strong> ${email}</p>
                <p><strong>Tipo de alquiler:</strong> ${tipoAlquiler === 'ciudad' ? 'Dentro de la ciudad' : tipoAlquiler === 'fuera' ? 'Fuera de la ciudad' : 'Dentro del establecimiento'}</p>
                <p><strong>Número de equipos:</strong> ${equipos}</p>
                <p><strong>Días iniciales:</strong> ${dias}</p>
                <p><strong>Días adicionales:</strong> ${diasAdicionales}</p>
                <p><strong>Subtotal:</strong> $${subtotal.toLocaleString('es-CO')}</p>
                <p><strong>Domicilio:</strong> $${domicilioBase.toLocaleString('es-CO')}</p>
                <p><strong>Incremento:</strong> $${incremento.toLocaleString('es-CO')}</p>
                <ul>
                    ${detalleIncremento.map(d => `<li>${d}</li>`).join('')}
                </ul>
                <p><strong>Descuento:</strong> $${descuento.toLocaleString('es-CO')}</p>
                <ul>
                    ${detalleDescuento.map(d => `<li>${d}</li>`).join('')}
                </ul>
                <h5 class="mt-3">Total a cancelar: <span class="text-primary">$${total.toLocaleString('es-CO')}</span></h5>
                <p class="mt-2 text-muted">La factura será enviada vía e-mail.</p>
            </div>
        </div>
        `;
    });
});
