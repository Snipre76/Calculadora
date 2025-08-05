const pantalla = document.querySelector(".pantalla"); /* Selecciona el elemento de pantalla para mostrar resultados */
const botones = document.querySelectorAll(".btn"); /* Selecciona todos los botones de la calculadora */

botones.forEach(boton => { /* Recorre cada botón para añadir un evento de clic */
    boton.addEventListener('click', () => { /* Añade un evento de clic a cada botón */

        const botonApretado = boton.textContent; /* Guarda el texto del botón presionado */

        if (boton.id === 'c') { /* Si se presiona el botón C (clear) */
            pantalla.textContent = '0'; /* Reinicia la pantalla a 0 */
            return;
        }

        if (boton.id === 'borrar') { /* Si se presiona el botón de borrar */
            if (pantalla.textContent.length === 1 || pantalla.textContent === 'ERROR') { /* Si solo hay un dígito o hay un error */
                pantalla.textContent = '0'; /* Reinicia la pantalla a 0 */
            } else {
                pantalla.textContent = pantalla.textContent.slice(0, -1); /* Elimina el último carácter */
            }
            return;
        }
        if (boton.id === 'igual') { /* Si se presiona el botón igual */
            try {
                pantalla.textContent = eval(pantalla.textContent); /* Evalúa la expresión matemática */
            } catch {
                pantalla.textContent = 'ERROR'; /* Muestra ERROR si la expresión es inválida */
            }
            return;
        }

        if (pantalla.textContent === '0' || pantalla.textContent === 'ERROR') { /* Si la pantalla muestra 0 o ERROR */
            pantalla.textContent = botonApretado; /* Reemplaza con el nuevo valor */
        }else{
            pantalla.textContent += botonApretado; /* Añade el nuevo valor a la expresión */
        }
        return;
    })
})