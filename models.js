/* ------------------------------------------------------------------
   CATÁLOGO DE PATINETAS
   Para agregar un modelo nuevo, copia un bloque y cambia los datos:
   - id: palabra corta sin espacios, única
   - battery: capacidad de la batería en Wh (ficha técnica)
   - range: autonomía que anuncia la marca, en km
   - modes: modos de manejo con su velocidad máxima en km/h
   El consumo de cada modo se estima con la velocidad y luego se
   ajusta solo con los viajes que registra cada usuario.
   ------------------------------------------------------------------ */
window.SCOOTERS = [
  {
    id: "g3", brand: "Segway", name: "Ninebot Max G3", battery: 597, range: 80,
    modes: [{ name: "Eco", max: 16 }, { name: "Drive", max: 25 }, { name: "Sport", max: 45 }],
    defaultMode: "Drive",
  },
  {
    id: "g2", brand: "Segway", name: "Ninebot Max G2", battery: 551, range: 70,
    modes: [{ name: "Eco", max: 15 }, { name: "Drive", max: 25 }, { name: "Sport", max: 35 }],
    defaultMode: "Drive",
  },
  {
    id: "g30", brand: "Segway", name: "Ninebot Max G30P", battery: 551, range: 65,
    modes: [{ name: "Eco", max: 15 }, { name: "Drive", max: 20 }, { name: "Sport", max: 30 }],
    defaultMode: "Drive",
  },
  {
    id: "mi4pro", brand: "Xiaomi", name: "Electric Scooter 4 Pro", battery: 446, range: 55,
    modes: [{ name: "D", max: 20 }, { name: "S", max: 25 }],
    defaultMode: "D",
  },
];
