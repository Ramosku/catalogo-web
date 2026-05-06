let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const resumen = document.getElementById("resumen");
const totalHTML = document.getElementById("total");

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
    }, 2500);
}

// 🔥 VALIDACIÓN
function validarCampos(nombre, telefono, direccion, correo) {

    if (!nombre.trim() || !telefono.trim() || !direccion.trim() || !correo.trim()) {
        mostrarMensaje("⚠ Todos los campos son obligatorios");
        return false;
    }

    if (!/^\d{9,}$/.test(telefono)) {
        mostrarMensaje("⚠ Teléfono inválido (mínimo 9 números)");
        return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
        mostrarMensaje("⚠ Correo inválido");
        return false;
    }

    return true;
}

// 🔥 RENDER
function render() {

    carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    const mensaje = document.getElementById("mensajeVacio");
    const totalBox = document.querySelector(".total-box");
    const checkoutBox = document.querySelector(".checkout");

    resumen.innerHTML = "";

    if (carrito.length === 0) {
        if (mensaje) mensaje.textContent = "🛒 Aún no has agregado productos";
        totalHTML.textContent = "";

        if (totalBox) totalBox.style.display = "none";
        if (checkoutBox) checkoutBox.style.display = "none";
        return;
    }

    if (mensaje) mensaje.textContent = "";
    if (totalBox) totalBox.style.display = "block";
    if (checkoutBox) checkoutBox.style.display = "flex";

    let total = 0;

    carrito.forEach((p, i) => {

        resumen.innerHTML += `
        <div class="item-carrito">

            <img src="${p.imagen || 'img/default.png'}" class="img-carrito">

            <div class="info-carrito">
                <p class="nombre">${p.nombre}</p>

              <p class="detalle">
    💰 Precio: S/ ${p.precio} <br>
    🛒 Cantidad: ${p.cantidad} <br>
    💵 Subtotal: <strong>S/ ${(p.precio * p.cantidad).toFixed(2)}</strong>
</p>

                <div class="acciones">
                    <button onclick="cambiar(${i}, -1)">➖</button>
                    <button onclick="cambiar(${i}, 1)">➕</button>
                    <button onclick="eliminar(${i})">❌</button>
                </div>
            </div>

        </div>
        `;

        total += parseFloat((p.precio * p.cantidad).toFixed(2));
    });

   totalHTML.textContent = "Total: S/ " + total.toFixed(2);
}

// 🔥 CAMBIAR CANTIDAD
function cambiar(i, v) {
    carrito[i].cantidad += v;

    if (carrito[i].cantidad <= 0) {
        carrito.splice(i, 1);
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    render();
}

// 🔥 ELIMINAR
function eliminar(i) {
    carrito.splice(i, 1);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    render();
    mostrarMensaje("❌ Producto eliminado");
}

// 🔥 VACIAR
function vaciarCarrito() {
    localStorage.removeItem("carrito");
    render();
    mostrarMensaje("🗑 Carrito vaciado");
}

function enviarWhatsApp() {
    carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    if (carrito.length === 0) {
        mostrarMensaje("Carrito vacío");
        return;
    }

    let nombre = document.getElementById("nombreCliente")?.value || "";
    let telefono = document.getElementById("telefonoCliente")?.value || "";
    let direccion = document.getElementById("direccionCliente")?.value || "";
    let correo = document.getElementById("correoCliente")?.value || "";

    if (!validarCampos(nombre, telefono, direccion, correo)) return;

    // 🔥 GENERAR ID PRIMERO
    const idPedido = "PED-" + Date.now().toString().slice(-6);

    let total = carrito.reduce((sum, p) => sum + parseFloat((p.precio * p.cantidad).toFixed(2)), 0);
    let cantidadProductos = carrito.reduce((sum, p) => sum + p.cantidad, 0);

    let mensaje = "🛒 *NUEVO PEDIDO*%0A";
    mensaje += `🔖 *ID: ${idPedido}*%0A%0A`;
    mensaje += `👤 *${nombre}*%0A`;
    mensaje += `📞 ${telefono}%0A`;
    mensaje += `📧 ${correo}%0A`;
    mensaje += `📍 ${direccion}%0A%0A`;
    mensaje += `🛍 *${cantidadProductos} productos*%0A`;
    mensaje += `💰 *Total: S/ ${total.toFixed(2)}*%0A%0A`;
    mensaje += `📋 _A espera de su respuesta_`;

    // 🔥 ENVIAR CORREO
    let mensajeEmail = carrito.map(p => {
        let subtotal = parseFloat((p.precio * p.cantidad).toFixed(2));
        return `${p.nombre} - S/ ${p.precio} x ${p.cantidad} = S/ ${subtotal}\nImagen: ${p.imagen}`;
    }).join("\n\n");

    let params = {
        nombre, telefono, direccion, correo,
        mensaje: mensajeEmail,
        total: total.toFixed(2),
        idPedido
    };

    emailjs.send("service_3p182fd", "template_8h98y1h", params)
    .then(() => console.log("✔ Correo enviado"))
    .catch(err => console.error("Error correo:", err));

    localStorage.removeItem("carrito");
    render();
    mostrarMensaje("✔ Pedido enviado");

    const numero = "51976146351";
    window.open(`https://wa.me/${numero}?text=${mensaje}`, "_blank");
}

// 🔥 EMAILJS INIT
(function(){
    emailjs.init("X3mYHD7eCo5NZrp7O");
})();

// 🔥 PAGAR (EMAIL)
function pagar() {
    carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    if (carrito.length === 0) {
        mostrarMensaje("⚠ No puedes enviar un pedido vacío");
        return;
    }

    let nombre = document.getElementById("nombreCliente")?.value || "";
    let telefono = document.getElementById("telefonoCliente")?.value || "";
    let direccion = document.getElementById("direccionCliente")?.value || "";
    let correo = document.getElementById("correoCliente")?.value || "";

    if (!validarCampos(nombre, telefono, direccion, correo)) return;

    let total = 0;

    let mensaje = carrito.map(p => {
        let subtotal = parseFloat((p.precio * p.cantidad).toFixed(2));
        total += subtotal;
        return `${p.nombre}\nImagen: ${p.imagen}\nS/ ${p.precio} x ${p.cantidad} = S/ ${subtotal}`;
    }).join("\n\n");

    let params = {
        nombre,
        telefono,
        direccion,
        correo,
        mensaje,
        total: total.toFixed(2)
    };

    emailjs.send("service_3p182fd", "template_8h98y1h", params)
    .then(() => {
        mostrarMensaje("✔ Pedido enviado correctamente");
        localStorage.removeItem("carrito");
        render();
    })
    .catch((err) => {
        console.error(err);
        mostrarMensaje("❌ Error al enviar correo");
    });
}

// 🔥 SOLO NÚMEROS TELÉFONO
document.addEventListener("DOMContentLoaded", () => {
    const telefonoInput = document.getElementById("telefonoCliente");

    if (telefonoInput) {
        telefonoInput.addEventListener("input", function () {
            this.value = this.value.replace(/[^0-9]/g, "");
        });
    }
});

// 🔥 INICIAR
render();
