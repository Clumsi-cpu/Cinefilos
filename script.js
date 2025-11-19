// === SLIDER PRINCIPAL (solo si existe en la página) ===
const diapositivas = document.querySelectorAll('.slide');
const contenedorPuntos = document.querySelector('.puntos');
const botonAnterior = document.querySelector('.anterior');
const botonSiguiente = document.querySelector('.siguiente');

if (diapositivas.length > 0 && contenedorPuntos && botonAnterior && botonSiguiente) {
  let actual = 0;

  // Mostrar diapositiva según el índice
  function mostrarDiapositiva(indice) {
    diapositivas.forEach((diapositiva, i) => {
      diapositiva.style.display = i === indice ? 'block' : 'none';
    });
    actualizarPuntos(indice);
  }

  // Crear puntos del slider principal
  diapositivas.forEach((_, i) => {
    const punto = document.createElement('span');
    punto.addEventListener('click', () => moverASlide(i));
    contenedorPuntos.appendChild(punto);
  });

  const puntos = contenedorPuntos.querySelectorAll('span');

  function actualizarPuntos(indice) {
    puntos.forEach((punto, i) => {
      punto.classList.toggle('activo', i === indice);
    });
  }

  function moverASlide(indice) {
    actual = (indice + diapositivas.length) % diapositivas.length;
    mostrarDiapositiva(actual);
  }

  botonAnterior.addEventListener('click', () => moverASlide(actual - 1));
  botonSiguiente.addEventListener('click', () => moverASlide(actual + 1));

  setInterval(() => {
    moverASlide(actual + 1);
  }, 5000);

  mostrarDiapositiva(actual);
}


// === CAMBIO DE NAVBAR AL HACER SCROLL ===
window.addEventListener('scroll', function() {
  const barra = document.querySelector('.navbar');
  barra.classList.toggle('solid', window.scrollY > 50);
});

// === SLIDERS HORIZONTALES REUTILIZABLES ===
const contenedoresSlider = document.querySelectorAll('.contenedor-slider');

contenedoresSlider.forEach(contenedor => {
  const slider = contenedor.querySelector('.slider-horizontal');
  const btnAnterior = contenedor.querySelector('.anterior');
  const btnSiguiente = contenedor.querySelector('.siguiente');

  if (!slider || !btnAnterior || !btnSiguiente) return;

  btnSiguiente.addEventListener('click', () => {
    slider.scrollBy({ left: 250, behavior: 'smooth' });
  });

  btnAnterior.addEventListener('click', () => {
    slider.scrollBy({ left: -250, behavior: 'smooth' });
  });
});

// ========== PÁGINA DE TICKETS ==========
if (document.querySelector('.tabla-tickets')) {
  
  const btnContinuar = document.querySelector('.btn-continuar');
  
  if (btnContinuar) {
    btnContinuar.addEventListener('click', function(e) {
      e.preventDefault(); // Prevenir que vaya directo a asientos.html
      
      // Obtener los inputs de cantidad
      const inputs = document.querySelectorAll('.tabla-tickets input[type="number"]');
      const cantidadPromo = parseInt(inputs[0].value) || 0;
      const cantidadGeneral = parseInt(inputs[1].value) || 0;
      const totalEntradas = cantidadPromo + cantidadGeneral;
      
      console.log('Promo:', cantidadPromo, 'General:', cantidadGeneral, 'Total:', totalEntradas);
      
      // Validar que haya al menos 1 entrada
      if (totalEntradas === 0) {
        alert('Debes seleccionar al menos 1 entrada');
        return;
      }
      
      // Validar máximo 6 entradas
      if (totalEntradas > 6) {
        alert('Máximo 6 entradas por compra');
        return;
      }
      
      // Guardar en localStorage
      localStorage.setItem('cantidadEntradas', totalEntradas);
      localStorage.setItem('cantidadPromo', cantidadPromo);
      localStorage.setItem('cantidadGeneral', cantidadGeneral);
      
      console.log('Guardado en localStorage:', totalEntradas);
      
      // Redirigir a asientos
      window.location.href = 'asientos.html';
    });
  }
}

// ========== PÁGINA DE ASIENTOS ==========
if (document.querySelector('.mapa-asientos')) {
  
  // Leer cantidad de entradas
  let cantidadEntradas = parseInt(localStorage.getItem('cantidadEntradas'));
  
  // Si no hay valor guardado, usar 1 por defecto
  if (!cantidadEntradas || cantidadEntradas === 0) {
    cantidadEntradas = 1;
    console.log('No se encontró cantidad guardada, usando 1');
  } else {
    console.log('Cantidad de entradas a seleccionar:', cantidadEntradas);
  }
  
  // Array para contar los asientos seleccionados
  let asientosSeleccionados = [];
  
  // Obtener todos los asientos disponibles
  const asientos = document.querySelectorAll('.asiento:not(.ocupado)');
  
  console.log('Total de asientos disponibles:', asientos.length);
  
  asientos.forEach(asiento => {
    asiento.addEventListener('click', function() {
      
      // Si el asiento ya está seleccionado, deseleccionarlo
      if (this.classList.contains('seleccionado')) {
        this.classList.remove('seleccionado');
        const index = asientosSeleccionados.indexOf(this);
        if (index > -1) {
          asientosSeleccionados.splice(index, 1);
        }
        console.log('Asiento deseleccionado');
      } 
      // Si no está seleccionado y aún hay espacio
      else if (asientosSeleccionados.length < cantidadEntradas) {
        this.classList.add('seleccionado');
        asientosSeleccionados.push(this);
        console.log('Asiento seleccionado');
      } 
    });
  });
  }
;

