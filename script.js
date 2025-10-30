function resolver() {
  const a1 = parseFloat(document.getElementById("a1").value);
  const b1 = parseFloat(document.getElementById("b1").value);
  const c1 = parseFloat(document.getElementById("c1").value);
  const a2 = parseFloat(document.getElementById("a2").value);
  const b2 = parseFloat(document.getElementById("b2").value);
  const c2 = parseFloat(document.getElementById("c2").value);
  const resultado = document.getElementById("resultado");

  if ([a1,b1,c1,a2,b2,c2].some(isNaN)) {
    resultado.textContent = "Completa todos los campos.";
    resultado.style.color = "yellow";
    return;
  }

  const det = a1*b2 - a2*b1;

  if (det === 0) {
    resultado.textContent = "El sistema no tiene solución única.";
    resultado.style.color = "red";
  } else {
    const x = (c1*b2 - c2*b1) / det;
    const y = (a1*c2 - a2*c1) / det;
    resultado.textContent = `✅ Solución: x = ${x.toFixed(2)}, y = ${y.toFixed(2)}`;
    resultado.style.color = "#00ff88";
  }
}

function limpiar() {
  document.querySelectorAll("input").forEach(input => input.value = "");
  document.getElementById("resultado").textContent = "";
}
