import { db } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

let productos = [];

const contenedor = document.getElementById("productos");

// 🔥 CARGAR PRODUCTOS DESDE FIREBASE
async function cargarProductos() {
    // 🔥 CARGAR DESDE CACHÉ PRIMERO
    const cache = localStorage.getItem("productosGlobal");
    if (cache) {
        productos = JSON.parse(cache);
        mostrarProductos(productos);
        actualizarContador();
        document.getElementById("loader").style.display = "none";
    }

    // 🔥 ACTUALIZAR DESDE FIREBASE EN SEGUNDO PLANO
    const snap = await getDocs(collection(db, "productos"));
    productos = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    localStorage.setItem("productosGlobal", JSON.stringify(productos));
    mostrarProductos(productos);
    actualizarContador();
    document.getElementById("loader").style.display = "none";
}


// 🔥 MOSTRAR PRODUCTOS
function mostrarProductos(lista) {
    contenedor.innerHTML = "";

    const conStock = lista.filter(p => p.stock === true);

    if (conStock.length === 0) {
        contenedor.innerHTML = `
            <div style="
                grid-column: 1/-1;
                text-align: center;
                padding: 60px 20px;
                font-size: 20px;
                color: #999;
            ">
                😔 No hay productos disponibles en esta categoría
            </div>
        `;
        return;
    }

    conStock.forEach(p => {
        contenedor.innerHTML += `
            <div class="producto">
                <img src="${p.imagen}" onclick="verProducto('${p.id}')">
                <h3>${p.nombre}</h3>
                <p>S/ ${p.precio}</p>
                <button class="agregar" onclick="animarAgregar(this, '${p.id}')">
                    🛒 Añadir al carrito
                </button>
            </div>
        `;
    });
}

// 🔥 ANIMACIÓN + AGREGAR
function animarAgregar(btn, id) {
    btn.classList.add("clicked");
    setTimeout(() => btn.classList.remove("clicked"), 200);
    agregarCarrito(id);
}

// 🔥 FILTRO
function filtrar(cat) {
    // 🔥 CAMBIAR COLOR BOTÓN ACTIVO
    document.querySelectorAll(".filtros button").forEach(btn => {
        btn.style.background = "";
        btn.style.color = "";
    });
    event.target.style.background = "#e63946";
    event.target.style.color = "white";

    if (cat === "todos") {
        mostrarProductos(productos);
    } else {
        mostrarProductos(productos.filter(p => p.categoria === cat));
    }
}

// 🔥 BUSCADOR
document.getElementById("buscador").addEventListener("input", e => {
    const texto = e.target.value.toLowerCase();
    mostrarProductos(
        productos.filter(p => p.nombre.toLowerCase().includes(texto))
    );
});

// 🔥 VER PRODUCTO
function verProducto(id) {
    localStorage.setItem("productoSeleccionado", id);
    window.location.href = "producto.html";
}

// 🔥 AGREGAR AL CARRITO
function agregarCarrito(id) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const producto = productos.find(p => p.id === id);
    const existe = carrito.find(p => p.id === id);

    if (existe) {
        existe.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContador();
    mostrarMensaje("✔ Producto agregado");
}

// 🔥 CONTADOR
function actualizarContador() {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    let total = carrito.reduce((sum, p) => sum + p.cantidad, 0);
    const contador = document.getElementById("contadorCarrito");
    if (contador) contador.textContent = total;
}

// 🔥 TOAST
function mostrarMensaje(texto) {
    let toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = texto;
    document.body.appendChild(toast);
    setTimeout(() => toast.classList.add("show"), 100);
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 2000);
}

// 🔥 FUNCIONES GLOBALES
window.filtrar = filtrar;
window.verProducto = verProducto;
window.animarAgregar = animarAgregar;

// 🔥 INICIO
cargarProductos();