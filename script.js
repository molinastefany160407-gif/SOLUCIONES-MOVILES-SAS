const IVA_PORCENTAJE = 0.19;

const formatoCOP = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0
});

const empresas = {
    soluciones: {
        nombre: "Soluciones Móviles Tec",
        nit: "901806342-2",
        logo: "../img/SolucionesMovilesLogo.png"
    },
    moviles: {
        nombre: "Móviles Tienda",
        nit: "900123456-1",
        logo: "../img/Moviles Tienda Logo.png"
    },
    tecnosolar: {
        nombre: "Tecnosolar Colombia",
        nit: "901987654-3",
        logo: "../img/TecnosolarLogo.png"
    }
};

function cambiarEmpresa() {
    const seleccion = document.getElementById("empresa").value;
    const datos = empresas[seleccion];

    document.getElementById("nit").innerText = datos.nit;
    document.getElementById("logoEmpresa").src = datos.logo;
}

function agregarProducto() {
    const fila = document.createElement("tr");
    fila.innerHTML = `
        <td><input type="number" value="1" min="1" onchange="calcular()"></td>
        <td><input type="text"></td>
        <td><input type="number" value="0" min="0" onchange="calcular()"></td>
        <td>
            <input type="checkbox" checked onchange="calcular()"> IVA
        </td>
        <td><span class="total-linea">$ 0</span></td>
    `;
    document.getElementById("productos").appendChild(fila);
    calcular();
}

function calcular() {
    let subtotal = 0;
    let ivaTotal = 0;

    document.querySelectorAll("#productos tr").forEach(fila => {
        const cantidad = parseFloat(fila.children[0].querySelector("input").value) || 0;
        let precioInput = fila.children[2].querySelector("input").value;
precioInput = precioInput.replace(/\./g, "").replace(/,/g, ".");
const precio = parseFloat(precioInput) || 0;

        const tieneIVA = fila.children[3].querySelector("input").checked;

        const totalLinea = cantidad * precio;
        subtotal += totalLinea;

        if (tieneIVA) {
            ivaTotal += totalLinea * IVA_PORCENTAJE;
        }

        fila.querySelector(".total-linea").innerText = formatoCOP.format(totalLinea);
    });

    document.getElementById("subtotal").innerText = formatoCOP.format(subtotal);
    document.getElementById("iva").innerText = formatoCOP.format(ivaTotal);
    document.getElementById("total").innerText = formatoCOP.format(subtotal + ivaTotal);
}

// Cargar logo por defecto al abrir
window.onload = function() {
    cambiarEmpresa();
}
