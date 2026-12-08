const sueldo = document.getElementById("sueldo");
const boton = document.getElementById("calcular");
const resultado = document.getElementById("resultado");
//inputsDeGastosyAhorro
const alquilerInput= document.getElementById("alquiler");
const alimentacionInput = document.getElementById("alimentacion");
const serviciosInput = document.getElementById("servicios");
const transporteInput = document.getElementById("transporte");
const ocioInput = document.getElementById("ocio");
const ahorroInput = document.getElementById("ahorro");
const otrosInput = document.getElementById("otros");
// Segunda calculadora
const sueldoCasa = document.getElementById("sueldoCasa");
const calcularCasa = document.getElementById("calcularCasa");
const resultadoCasa = document.getElementById("resultadoCasa");
const casaInput = document.getElementById("casa");
const internetInput = document.getElementById("internet");
const celularInput = document.getElementById("celular");
const suscripcionesInput = document.getElementById("suscripciones");
const otrosFijosInput = document.getElementById("otrosFijos");
const alimentacionCasaInput = document.getElementById("alimentacionCasa");
const transporteCasaInput = document.getElementById("transporteCasa");
const ocioCasaInput = document.getElementById("ocioCasa");
const ahorroCasaInput = document.getElementById("ahorroCasa");
const otrosCasaInput = document.getElementById("otrosCasa");
function formatoSoles(numero) {
    return numero.toLocaleString("es-PE", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}
//Calculadora Solo
boton.addEventListener("click", function() {

    if (sueldo.value === "" || alquilerInput.value === "") {
        alert("Coloque su sueldo y alquiler");
        return;
    }
    if (sueldo.value === "0" || alquilerInput.value === "0") {
        alert("El valor no puede ser 0");
        return;
    }     
    
    const cantidad = Number(sueldo.value);
    const alquiler = Number(alquilerInput.value);
    const restante = cantidad-alquiler;
    const alimentacionPorcentaje = Number(alimentacionInput.value);
    const transportePorcentaje = Number(transporteInput.value);
    const serviciosPorcentaje = Number(serviciosInput.value);
    const ahorroPorcentaje = Number(ahorroInput.value);
    const ocioPorcentaje = Number(ocioInput.value);
    const otrosPorcentaje = Number(otrosInput.value);
    if (alimentacionPorcentaje+transportePorcentaje+serviciosPorcentaje+ahorroPorcentaje+ocioPorcentaje+otrosPorcentaje!==100) {
        alert("Los porcentajes deben sumar cien");
        return;
        
    }
    //Porcentaje Logica
    const alimentacion= restante*(alimentacionPorcentaje/100)
    const servicios= restante*(serviciosPorcentaje/100)
    const transporte= restante*(transportePorcentaje/100)
    const ocio= restante*(ocioPorcentaje/100)
    const ahorro= restante*(ahorroPorcentaje/100)
    const otros= restante*(otrosPorcentaje/100)
    const total = alquiler + alimentacion + servicios + transporte + ocio + ahorro + otros;
    const gastos = alquiler + alimentacion + servicios + transporte + ocio + otros;
    const disponible = cantidad-gastos-ahorro;
    console.log(total);
    
    resultado.innerHTML = `
        <p>Alquiler: S/ ${formatoSoles(alquiler)}</p>
        <p>Alimentación: S/ ${formatoSoles(alimentacion)}</p>
        <p>Servicios: S/ ${formatoSoles(servicios)}</p>
        <p>Transporte: S/ ${formatoSoles(transporte)}</p>
        <p>Ocio: S/ ${formatoSoles(ocio)}</p>
        <p>Ahorro: S/ ${formatoSoles(ahorro)}</p>
        <p>Otros: S/ ${formatoSoles(otros)}</p>

        <hr>

         <p><strong>Gastos:</strong> S/ ${formatoSoles(gastos)}</p>
    <p><strong>Ahorro:</strong> S/ ${formatoSoles(ahorro)}</p>
    <p><strong>Disponible:</strong> S/ ${formatoSoles(disponible)}</p>
`;
});
//VIVIENDO CON PAPA
calcularCasa.addEventListener("click", function() {
    const cantidadCasa = Number(sueldoCasa.value);

    const casa = 420;
    const celular = 56.90;
    const internet = Number(internetInput.value);
    const otrosFijos = Number(otrosFijosInput.value);
    const suscripciones = 132.80;
    //Se colocan los gastos fijos de la casa y se suman en gastos fijos    
    const gastosFijos = casa + internet + celular + suscripciones + otrosFijos;
    const restanteCasa = cantidadCasa - gastosFijos;
    const alimentacionCasaPorcentaje = Number(alimentacionCasaInput.value);
    const ocioCasaPorcentaje = Number(ocioCasaInput.value);
    const transporteCasaPorcentaje = Number(transporteCasaInput.value);
    const otrosCasaPorcentaje = Number(otrosCasaInput.value);
    const ahorroCasaPorcentaje = Number(ahorroCasaInput.value);
    const totalPorcentajesCasa =
    alimentacionCasaPorcentaje +
    transporteCasaPorcentaje +
    ocioCasaPorcentaje +
    ahorroCasaPorcentaje +
    otrosCasaPorcentaje;
    if (totalPorcentajesCasa !== 100) {
    alert("Los porcentajes deben sumar 100%");
    return;
}
if (gastosFijos > cantidadCasa) {
    alert("Tus gastos fijos superan tu sueldo");
    return;
}
const alimentacionCasa = restanteCasa * (alimentacionCasaPorcentaje / 100);
const transporteCasa = restanteCasa * (transporteCasaPorcentaje / 100);
const ocioCasa = restanteCasa * (ocioCasaPorcentaje / 100);
const ahorroCasa = restanteCasa * (ahorroCasaPorcentaje / 100);
const otrosCasa = restanteCasa * (otrosCasaPorcentaje / 100);
    
    resultadoCasa.innerHTML = `
    <p>Sueldo: S/ ${formatoSoles(cantidadCasa)}</p>
    <p>Gastos fijos: S/ ${formatoSoles(gastosFijos)}</p>
    <hr>

    <p>Alimentación: S/ ${formatoSoles(alimentacionCasa)}</p>
    <p>Transporte: S/ ${formatoSoles(transporteCasa)}</p>
    <p>Ocio: S/ ${formatoSoles(ocioCasa)}</p>
    <p>Ahorro: S/ ${formatoSoles(ahorroCasa)}</p>
    <p>Otros: S/ ${formatoSoles(otrosCasa)}</p>

    <hr>
    <p>Restante: S/ ${formatoSoles(restanteCasa)}</p>

`;
});