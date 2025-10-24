const productos = [
    {
      nombre: 'Italika 150Z',
      descripcion: 'Es una motocicleta deportiva de 150 cc, ideal para quienes buscan velocidad y estilo. Con un diseño moderno, motor de 4 tiempos y buen rendimiento de combustible, es perfecta tanto para principiantes como para conductores experimentados.',
      precio: 29000,
      imagen: 'moto1.jpeg'
    },
    {
      nombre: 'Honda CFR125F',
      descripcion: 'Es una motocicleta tipo enduro de 125 cc, diseñada para ofrecer una conducción ágil y potente en terrenos difíciles. Con un motor de 4 tiempos y suspensión de calidad, es perfecta para los amantes de la aventura y el off-road.',
      precio: 52000,
      imagen: 'moto2.jpeg'
    },
    {
      nombre: 'Kawasaki Ninja ZX-10RR',
      descripcion: 'Es una motocicleta deportiva de alto rendimiento, equipada con un motor de 998 cc y tecnología avanzada para competiciones de motociclismo. Su diseño aerodinámico y suspensión de alta gama ofrecen una experiencia de conducción superior en pistas y carreteras.',
      precio: 550000,
      imagen: 'moto3.jpeg'
    },
    {
      nombre: 'BMW S1000RR',
      descripcion: 'Es una motocicleta deportiva de alta cilindrada, con un motor de 999 cc y un rendimiento excepcional tanto en pista como en carretera. Con tecnología de punta, como control de tracción y suspensión electrónica, ofrece una experiencia de conducción extremadamente precisa y emocionante.',
      precio: 600000,
      imagen: 'moto4.jpeg'
    }
  ];
 
   
    const catalogo = document.getElementById('catalogo');
   
    function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';
   
    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
   
    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;
   
    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;
   
    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;
   
    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';
   
    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);
   
    return card;
    }
   
    function renderizarCatalogo() {
    productos.forEach(producto => {
    const tarjeta = crearTarjetaProducto(producto);
    catalogo.appendChild(tarjeta);
    });
    }
   
    window.onload = renderizarCatalogo;
