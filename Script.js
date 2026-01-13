// Seleccionamos el formulario mediante su ID
const formulario = document.getElementById('registroForm');

formulario.addEventListener('submit', function(e) {
    e.preventDefault(); // Evitamos que la página se recargue

    // Capturamos los valores actuales de los campos
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Guardamos los datos en el navegador para leerlos en la otra página
    localStorage.setItem('tempNombre', nombre);
    localStorage.setItem('tempEmail', email);
    localStorage.setItem('tempPass', password);

    // Redirigimos a la página de destino
    window.location.href = 'usuario.html';
});