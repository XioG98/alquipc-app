# ALQUIPC - Sistema de Facturación de Servicios

## Descripción
Este aplicativo web permite a la empresa ALQUIPC gestionar la facturación de sus servicios de alquiler de equipos de cómputo portátiles. El sistema calcula automáticamente el valor total a cancelar, aplicando descuentos e incrementos según las reglas del negocio. El usuario ingresa sus datos, selecciona el tipo de alquiler, la cantidad de equipos y los días requeridos. El sistema genera un resumen detallado y simula el envío del recibo por e-mail.

## Tecnologías Utilizadas
- HTML5
- CSS3
- Bootstrap 5
- JavaScript

## Instalación y Uso
1. Descarga o clona el repositorio.
2. Abre el archivo `index.html` en tu navegador web (no requiere instalación adicional).
3. Completa el formulario de solicitud de alquiler:
	- Ingresa nombre, apellido, teléfono y correo electrónico válidos.
	- Selecciona el tipo de alquiler, número de equipos (mínimo 2), días de alquiler (1 a 60) y días adicionales (0 a 15).
	- El sistema valida los datos y muestra un resumen con todos los cálculos.
	- El recibo se muestra en pantalla y se simula el envío por e-mail.

## Reglas de Negocio
**Valor por día por equipo:** $35,000
**Servicio de domicilio:** $15,000 (aplica para alquiler dentro y fuera de la ciudad)
**Incremento por domicilio fuera de la ciudad:** 5% adicional sobre el valor de domicilio ($15,750)
**Mínimo 2 equipos por alquiler**
**Descuento del 5%** si el alquiler es dentro del establecimiento
**Descuento del 2%** por cada día adicional
**Validaciones:**
	- Nombre y apellido: mínimo 2 letras
	- Teléfono: solo números, entre 7 y 10 dígitos
	- Correo: formato válido
	- Días de alquiler: mínimo 1, máximo 60
	- Días adicionales: mínimo 0, máximo 15
    - Solo puede añadir días adicionales si tiene al menos 3 días de alquiler
    - Los días adicionales no pueden ser mayores a los días de alquiler
**El recibo se muestra en pantalla y se simula el envío por e-mail**

## Estándares de Calidad (Modelo McCall)
El desarrollo de este aplicativo considera los siguientes atributos del modelo McCall:

### Operación
- **Corrección:** El sistema realiza los cálculos de facturación según las reglas establecidas.
- **Fiabilidad:** Validaciones en el formulario aseguran datos correctos y consistentes.
- **Eficiencia:** El aplicativo es ligero y rápido, ejecutándose en cualquier navegador moderno.
- **Integridad:** Los datos del cliente no se exponen ni almacenan fuera del navegador.
- **Facilidad de uso:** Interfaz intuitiva y responsiva gracias a Bootstrap 5.

### Transición
- **Interoperabilidad:** El sistema puede integrarse fácilmente con otros sistemas web.
- **Portabilidad:** Funciona en cualquier sistema operativo y navegador.
- **Reusabilidad:** El código JavaScript y los componentes HTML pueden reutilizarse en otros proyectos.

### Revisión
- **Facilidad de mantenimiento:** El código está comentado y estructurado para facilitar modificaciones.
- **Facilidad de prueba:** La lógica de negocio es sencilla de probar manualmente.
- **Flexibilidad:** Es fácil agregar nuevas reglas o modificar las existentes.

## Autor
Xioamra García Rodriguez
- **Adso 2873441**
- **GitHub:** https://github.com/XioG98
---
