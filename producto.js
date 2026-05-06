const productos = JSON.parse(localStorage.getItem("productosGlobal")) || [];
const id = localStorage.getItem("productoSeleccionado");

const producto = productos.find(p => p.id == id);

let cantidad = 1;

// MOSTRAR PRODUCTO
if (producto) {
    document.getElementById("imgProducto").src = producto.imagen;
    document.getElementById("nombre").textContent = producto.nombre;
    document.getElementById("precio").textContent = "S/ " + producto.precio;

  document.getElementById("descripcion").innerHTML =
    "<strong>📝 Descripción:</strong> " + (producto.descripcion || "No disponible");

document.getElementById("marca").innerHTML =
    "<strong>🏷️ Marca:</strong> " + (producto.marca || "No disponible");

document.getElementById("color").innerHTML =
    "<strong>🎨 Color:</strong> " + (producto.color || "No disponible");

document.getElementById("talla").innerHTML =
    "<strong>📏 Talla:</strong> " + (producto.talla || "No disponible");
}

// CAMBIAR CANTIDAD
function cambiarCantidad(valor) {
    cantidad += valor;
    if (cantidad < 1) cantidad = 1;

    document.getElementById("cantidad").textContent = cantidad;
}

// AGREGAR AL CARRITO
function agregar(btn) {

    btn.classList.add("clicked");
    btn.textContent = "✔ Agregado";

    setTimeout(() => {
        btn.classList.remove("clicked");
        btn.textContent = "🛒 Agregar al carrito";
    }, 800);

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    const existe = carrito.find(p => p.id == producto.id);

    if (existe) {
        existe.cantidad += cantidad;
    } else {
        carrito.push({ ...producto, cantidad: cantidad });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
}

// RELACIONADOS
function mostrarRelacionados() {

    const contenedor = document.getElementById("relacionados");

    const relacionados = productos
        .filter(p => p.categoria === producto.categoria && p.id != producto.id)
        .slice(0, 4);

    contenedor.innerHTML = "";

    relacionados.forEach(p => {
        contenedor.innerHTML += `
            <div class="producto">
                <img src="${p.imagen}" onclick="verProducto(${p.id})">
                <h3>${p.nombre}</h3>
                <p>S/ ${p.precio}</p>
            </div>
        `;
    });
}

// IR A PRODUCTO
function verProducto(id) {
    localStorage.setItem("productoSeleccionado", id);
    window.location.href = "producto.html";
}

mostrarRelacionados();