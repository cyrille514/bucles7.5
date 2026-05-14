// Captura de elementos del DOM
const numeroInput = document.getElementById('numeroInput');
const calcularBtn = document.getElementById('calcularBtn');
const resultado = document.getElementById('resultado');

// Función principal para generar la secuencia de Fibonacci en un array
function generarFibonacci(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];

    // Inicializamos el array con los dos primeros términos obligatorios
    const secuencia = [0, 1];

    // Bucle para calcular los siguientes términos utilizando los dos anteriores
    for (let i = 2; i < n; i++) {
        const siguienteNumero = secuencia[i - 1] + secuencia[i - 2];
        secuencia.push(siguienteNumero);
    }

    return secuencia;
}

// Escuchador del evento click del botón
calcularBtn.addEventListener('click', () => {
    const cantidad = parseInt(numeroInput.value);

    // Validación para asegurar que el usuario introduce un número válido
    if (isNaN(cantidad) || cantidad <= 0) {
        resultado.textContent = "Por favor, introduce un número entero mayor que 0.";
        resultado.classList.add('text-red-500');
        return;
    }

    // Quitamos el color de error si existía
    resultado.classList.remove('text-red-500');

    // Llamada a la función y formateo del resultado final separado por comas
    const arrayResultado = generarFibonacci(cantidad);
    resultado.textContent = arrayResultado.join(', ');
});

