// validacion.js - Validaciones para el formulario de alquiler ALQUIPC

export function validarDiasInputs(diasInput, diasAdicionalesInput, diasMsg, diasAdicionalesMsg, diasAlquilerAdvertencia, diasAdicionalesAdvertencia) {
    const dias = parseInt(diasInput.value) || 0;
    const diasAdicionales = parseInt(diasAdicionalesInput.value) || 0;
    diasMsg.textContent = '';
    diasAdicionalesMsg.textContent = '';
    diasAlquilerAdvertencia.style.display = dias < 3 ? 'block' : 'none';
    diasAdicionalesAdvertencia.textContent = '';

    if (diasAdicionales > 0 && dias < 3) {
        diasAdicionalesAdvertencia.textContent = 'Para solicitar días adicionales debe tener mínimo 3 días de alquiler.';
    } else if (diasAdicionales > dias) {
        diasAdicionalesAdvertencia.textContent = 'Los días adicionales no pueden ser mayores que los días de alquiler.';
    }
}

export function validarFormulario(equipos, dias, diasAdicionales) {
    if (equipos < 2) {
        return 'El número mínimo de equipos es 2.';
    }
    if (dias < 1) {
        return 'Debe alquilar al menos por 1 día.';
    }
    if (diasAdicionales > 0 && dias < 3) {
        return 'Para solicitar días adicionales debe tener mínimo 3 días de alquiler.';
    }
    if (diasAdicionales > dias) {
        return 'Los días adicionales no pueden ser mayores que los días de alquiler.';
    }
    return '';
}
