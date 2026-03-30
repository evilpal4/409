function muunna() {
  const syote = document.getElementById("lampotila").value.trim().replace(",", ".");
  const muunnos = document.getElementById("muunnos").value;
  const vastaus = document.getElementById("vastaus");

  const desimaalit = document.querySelector('input[name="desimaalit"]:checked').value;

  if (syote === "") {
    vastaus.textContent = "Virhe: Anna lämpötila.";
    return;
  }

  const lampotila = Number(syote);

  if (isNaN(lampotila)) {
    vastaus.textContent = "Virhe: Syötteen täytyy olla numero.";
    return;
  }

  if (muunnos === "CtoF") {

    if (lampotila < -273.15) {
      vastaus.textContent = "Virhe: Alle absoluuttisen nollapisteen (-273,15 °C).";
      return;
    }

    const tulos = lampotila * 9/5 + 32;
    vastaus.textContent = tulos.toFixed(desimaalit) + " °F";

  } else {

    const celsius = (lampotila - 32) * 5/9;

    if (celsius < -273.15) {
      vastaus.textContent = "Virhe: Alle absoluuttisen nollapisteen (-273,15 °C).";
      return;
    }

    vastaus.textContent = celsius.toFixed(desimaalit) + " °C";
  }
}