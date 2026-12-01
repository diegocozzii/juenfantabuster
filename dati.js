// 1. ANAGRAFICA, PRESIDENTI, CREDITI E ROSE UFFICIALI (POST-SCAMBI)
const SQUADRE_INFO = {
  "FC SCROTONE": {
    presidente: "Festa",
    motto: "George Floyd",
    crediti: 0,
    por: ["Meret", "Provedel", "Paleari"],
    dif: ["Zortea", "Tavares N.", "Ramon", "Bellanova", "Badiashile", "Gabbia", "Bernasconi", "Miranda J."],
    cen: ["Zambo Anguissa", "Samardzic", "Cissè A.", "Caqueret", "Gudmundsson A.", "Ricci S.", "Thorstvedt", "Messias"],
    att: ["Kean", "Thuram", "Douvikas", "De Ketelaere", "Maldini", "Pinamonti"]
  },
  "NDICKAZZATE": {
    presidente: "Campa",
    motto: "don lyfans",
    crediti: 21,
    por: ["Okoye", "Bijlow", "Stolz"],
    dif: ["Spinazzola", "Ostigard", "Gila", "Vojvoda", "Stones", "Halhal", "Cambiaso"],
    cen: ["Rabiot", "Orsolini", "Isaksen", "Vlasic", "Taylor K.", "Perrone", "Vergara", "Gonzalez N."],
    att: ["Adams C.", "Bowie", "Malen", "Cutrone", "Soulè", "Dia"]
  },
  "JAGERBOMBERAS": {
    presidente: "Nico",
    motto: "MR ALCOLS",
    crediti: 41,
    por: ["Martinez Jo.", "Falcone", "Caprile"],
    dif: ["Obert", "Gallo", "Kalulu", "Dimarco", "Valle", "Kelly L.", "Kempf", "Marusic"],
    cen: ["Douglas Luiz", "Konè M.", "Calhanoglu", "Odgaard", "Adzic", "Loftus-Cheek", "Mkhitaryan", "McKennie"],
    att: ["Esposito F.P.", "Kolo Muani", "Adams A.", "Vitinha O.", "Zapata D.", "Bonny"]
  },
  "FC ETTANERA": {
    presidente: "Ciotto",
    motto: "ZioBenito",
    crediti: 11,
    por: ["Skorupski", "Carnesecchi", "Sportiello"],
    dif: ["Dragusin", "Chalobah T.", "Valdepenas", "Wesley", "Molina N.", "Holm", "Hien", "Scalvini"],
    cen: ["Bernabè", "Baturina", "Atta", "Ekkelenkamp", "Alajbegovic", "Da Cunha", "Colpani", "Zaniolo"],
    att: ["Davis K.", "Dovbyk", "Boga", "Bobcek", "Ghedjemis"]
  },
  "VANNACHESTER CITY": {
    presidente: "Ste",
    motto: "Toxico",
    crediti: 26,
    por: ["Muric", "Vicario", "De Gea"],
    dif: ["Hermoso", "Bremer", "Vasquez", "Di Lorenzo", "Lucumi", "Pavard", "Buongiorno", "Mina"],
    cen: ["Mora", "Paz N.", "De Bruyne", "Chukwueze", "Lobotka", "Ferguson", "Fagioli", "Thuram K."],
    att: ["Colombo", "Hojlund", "Diao", "Raspadori", "Santos A.", "Ekhator"]
  },
  "TOTORÍINO": {
    presidente: "Prave",
    motto: "Jeffrey Epstein",
    crediti: 7,
    por: ["Maignan", "Mandas", "Palmisani"],
    dif: ["Rrahmani", "Pavlovic", "Celik", "Dodò", "Zappacosta", "Jimenez A.", "Gaspar K.", "Spence"],
    cen: ["Zaccagni", "Calò", "Diouf", "Barella", "Conceicao", "Saelemaekers", "Mastantuono", "Liberali"],
    att: ["Piccoli", "Martinez L.", "Tourè E.", "Esposito Se.", "Kevin Carlos", "Sulemana K."]
  },
  "YOUNG GIRLS": {
    presidente: "Manno",
    motto: "macs bossets",
    crediti: 3,
    por: ["Svilar", "Daffara", "Milinkovic-Savic"],
    dif: ["Valeri", "Mancini", "Bastoni", "Akanji", "Kossounou", "Tiago Gabriel", "N'Dicka", "Heggem"],
    cen: ["Frattesi", "Modric", "Cristante", "Baldanzi", "Politano", "Rodriguez Je.", "Pulisic", "Rowe"],
    att: ["Raimondo", "Krstovic", "Dybala", "Berardi", "Yeboah J.", "Scamacca"]
  },
  "BORUSSIA PDORTMUND": {
    presidente: "Marra",
    motto: "pdor figlio di kmher",
    crediti: 14,
    por: ["Butez", "Stankovic F.", "Montipò"],
    dif: ["Delprato", "Solet", "Couto", "Bisseck", "Bartesaghi", "Carlos Augusto", "Kristensen T.", "Martin"],
    cen: ["Jones C.", "Ederson D.S.", "Zielinski", "Bernardeschi", "Casadei", "Mandragora", "McTominay", "Moreira", "Varela G."],
    att: ["Pellegrino M.", "Ramos G.", "Castro S.", "Laurienté", "Simeone"]
  }
};

// 2. BACHECA CALCIOMERCATO
const CALCIOMERCATO = [
  {
    status: "🚨 HERE WE GO! - SCAMBIO BOMBER FINESTRA NAZIONALI",
    data: "Finestra Scambi - Pausa Nazionali (Post 9ª Giornata)",
    squadraA: "TOTORÍINO",
    squadraB: "VANNACHESTER CITY",
    dettagli: `
      • <strong>TOTORÍINO riceve:</strong> Tourè E. (A, Parma)<br>
      • <strong>VANNACHESTER CITY riceve:</strong> Colombo (A, Genoa)
    `
  },
  {
    status: "🚨 HERE WE GO! - SCAMBIO CENTROCAMPO FINESTRA NAZIONALI",
    data: "Finestra Scambi - Pausa Nazionali (Post 9ª Giornata)",
    squadraA: "NDICKAZZATE",
    squadraB: "BORUSSIA PDORTMUND",
    dettagli: `
      • <strong>NDICKAZZATE riceve:</strong> Vlasic (C, Torino)<br>
      • <strong>BORUSSIA PDORTMUND riceve:</strong> Ederson D.S. (C, Atalanta)
    `
  },
  {
    status: "🚨 HERE WE GO! - MAXI SCAMBIO POST-ASTA",
    data: "Post Asta Iniziale (Pre-Campionato)",
    squadraA: "FC ETTANERA",
    squadraB: "NDICKAZZATE",
    dettagli: `
      • <strong>FC Ettanera riceve:</strong> 12 Crediti 💰 + Da Cunha (C) + Colpani (C) + Dovbyk (A)<br>
      • <strong>NDICKAZZATE riceve:</strong> Orsolini (C) + Isaksen (C) + Bowie (A)
    `
  },
  {
    status: "🚨 HERE WE GO! - SCAMBIO BOMBER POST-ASTA",
    data: "Post Asta Iniziale (Pre-Campionato)",
    squadraA: "NDICKAZZATE",
    squadraB: "TOTORÍINO",
    dettagli: `
      • <strong>NDICKAZZATE riceve:</strong> Adams C. (A, Torino)<br>
      • <strong>TOTORÍINO riceve:</strong> Piccoli (A, Bologna)
    `
  }
];

// 3. TOP 11 E FLOP 11 (3-4-3)
const TOP_FLOP_ROUNDS = {
  1: {
    top11: {
      por: [{ name: "Svilar", team: "YG", fv: "5.0", panca: false }],
      dif: [
        { name: "Hermoso", team: "VAN", fv: "10 ⚽", panca: false },
        { name: "Valle", team: "JAG", fv: "8.0", panca: true },
        { name: "Couto", team: "BPD", fv: "8.0", panca: false }
      ],
      cen: [
        { name: "Soulè", team: "NDI", fv: "11.5 ⚽", panca: true },
        { name: "Mandragora", team: "BPD", fv: "10.5 ⚽", panca: true },
        { name: "Paz N.", team: "VAN", fv: "10 ⚽", panca: false },
        { name: "Frattesi", team: "YG", fv: "10 ⚽", panca: false }
      ],
      att: [
        { name: "Diao", team: "VAN", fv: "13.5 ⚽⚽", panca: false },
        { name: "Raimondo", team: "YG", fv: "13.5 ⚽⚽", panca: false },
        { name: "Martinez L.", team: "TOT", fv: "13 ⚽⚽", panca: false }
      ]
    },
    flop11: {
      por: [{ name: "Bijlow", team: "NDI", fv: "1.5", panca: true }],
      dif: [
        { name: "Ostigard", team: "NDI", fv: "4.0", panca: false },
        { name: "Halhal", team: "NDI", fv: "4.0", panca: true },
        { name: "Gaspar K.", team: "TOT", fv: "4.5", panca: true }
      ],
      cen: [
        { name: "Rabiot", team: "NDI", fv: "5.0", panca: false },
        { name: "Vergara", team: "NDI", fv: "5.0", panca: true },
        { name: "Moreira", team: "BPD", fv: "5.0", panca: true },
        { name: "Barella", team: "TOT", fv: "5.5", panca: false }
      ],
      att: [
        { name: "Kolo Muani", team: "JAG", fv: "4.5", panca: false },
        { name: "Ramos G.", team: "BPD", fv: "5.0", panca: false },
        { name: "Krstovic", team: "YG", fv: "5.0", panca: false }
      ]
    }
  },
  2: {
    top11: {
      por: [{ name: "Svilar", team: "YG", fv: "7.5 🧤", panca: false }],
      dif: [
        { name: "Carlos Augusto", team: "BPD", fv: "10.5 ⚽", panca: true },
        { name: "Tiago Gabriel", team: "YG", fv: "10 ⚽", panca: true },
        { name: "Ramon", team: "SCR", fv: "10 ⚽", panca: false }
      ],
      cen: [
        { name: "Mastantuono", team: "TOT", fv: "17.5 ⚽⚽⚽", panca: true },
        { name: "Moreira", team: "BPD", fv: "14 ⚽⚽", panca: true },
        { name: "Barella", team: "TOT", fv: "10.5 ⚽", panca: false },
        { name: "Lobotka", team: "VAN", fv: "10.5 ⚽", panca: true }
      ],
      att: [
        { name: "Thuram", team: "SCR", fv: "11.5 ⚽", panca: false },
        { name: "Esposito Se.", team: "TOT", fv: "10.5 ⚽", panca: true },
        { name: "Bowie", team: "ETT", fv: "10 ⚽", panca: false }
      ]
    },
    flop11: {
      por: [{ name: "Stankovic F.", team: "BPD", fv: "2.0", panca: true }],
      dif: [
        { name: "Bremer", team: "VAN", fv: "5.0", panca: false },
        { name: "Kalulu", team: "JAG", fv: "5.0", panca: false },
        { name: "Gila", team: "NDI", fv: "5.0 🟨", panca: false }
      ],
      cen: [
        { name: "Douglas Luiz", team: "JAG", fv: "4.0 🟨", panca: false },
        { name: "Bernabè", team: "ETT", fv: "4.5", panca: true },
        { name: "Samardzic", team: "SCR", fv: "5.0", panca: false },
        { name: "Bernardeschi", team: "BPD", fv: "5.0", panca: false }
      ],
      att: [
        { name: "Colombo", team: "TOT", fv: "2.0", panca: true },
        { name: "Kolo Muani", team: "JAG", fv: "4.5", panca: false },
        { name: "Ramos G.", team: "BPD", fv: "5.0", panca: false }
      ]
    }
  },
  3: {
    top11: {
      por: [{ name: "Mandas", team: "TOT", fv: "11.5 🧤", panca: true }],
      dif: [
        { name: "Bremer", team: "VAN", fv: "11.0 ⚽", panca: false },
        { name: "Jimenez A.", team: "TOT", fv: "10.0 ⚽", panca: true },
        { name: "Molina N.", team: "ETT", fv: "7.5", panca: true }
      ],
      cen: [
        { name: "Konè M.", team: "JAG", fv: "14.0 ⚽⚽", panca: false },
        { name: "Varela G.", team: "BPD", fv: "14.0 ⚽", panca: true },
        { name: "Pulisic", team: "YG", fv: "11.5 ⚽", panca: false },
        { name: "Adzic", team: "JAG", fv: "10.0 ⚽", panca: false }
      ],
      att: [
        { name: "Martinez L.", team: "TOT", fv: "13.5 ⚽⚽", panca: true },
        { name: "Maldini", team: "SCR", fv: "11.0 ⚽", panca: true },
        { name: "Adams A.", team: "JAG", fv: "9.5", panca: false }
      ]
    },
    flop11: {
      por: [{ name: "Muric", team: "VAN", fv: "2.5", panca: false }],
      dif: [
        { name: "Couto", team: "BPD", fv: "5.0 🟨", panca: false },
        { name: "Bisseck", team: "BPD", fv: "5.0", panca: false },
        { name: "Ostigard", team: "NDI", fv: "5.0", panca: false }
      ],
      cen: [
        { name: "Jones C.", team: "BPD", fv: "5.5", panca: false },
        { name: "Vlasic", team: "BPD", fv: "5.5", panca: false },
        { name: "Da Cunha", team: "NDI", fv: "5.5", panca: false },
        { name: "Atta", team: "ETT", fv: "5.5", panca: false }
      ],
      att: [
        { name: "Yeboah J.", team: "YG", fv: "1.5 🟥", panca: true },
        { name: "Diao", team: "VAN", fv: "5.0 🟨", panca: false },
        { name: "Piccoli", team: "NDI", fv: "5.5", panca: false }
      ]
    }
  },
  4: {
    top11: {
      por: [{ name: "Butez", team: "BPD", fv: "7.0 🧤", panca: false }],
      dif: [
        { name: "Ramon", team: "SCR", fv: "8.0", panca: false },
        { name: "Bellanova", team: "SCR", fv: "7.0", panca: false },
        { name: "Miranda J.", team: "SCR", fv: "6.5", panca: false }
      ],
      cen: [
        { name: "De Bruyne", team: "VAN", fv: "14.5 ⚽⚽", panca: false },
        { name: "Orsolini", team: "ETT", fv: "10.5 ⚽", panca: false },
        { name: "Rabiot", team: "NDI", fv: "10.0 ⚽", panca: false },
        { name: "Ekkelenkamp", team: "ETT", fv: "10.0 ⚽", panca: false }
      ],
      att: [
        { name: "Krstovic", team: "YG", fv: "16.0 ⚽⚽", panca: false },
        { name: "Thuram", team: "SCR", fv: "10.0 ⚽", panca: false },
        { name: "Kolo Muani", team: "JAG", fv: "9.0 ⚽", panca: false }
      ]
    },
    flop11: {
      por: [{ name: "Okoye", team: "NDI", fv: "2.5", panca: false }],
      dif: [
        { name: "Obert", team: "JAG", fv: "5.5", panca: false },
        { name: "Gallo", team: "JAG", fv: "5.5", panca: false },
        { name: "Lucumi", team: "VAN", fv: "5.5", panca: false }
      ],
      cen: [
        { name: "Douglas Luiz", team: "JAG", fv: "5.0", panca: true },
        { name: "Thorstvedt", team: "SCR", fv: "5.0 🟨", panca: true },
        { name: "McKennie", team: "JAG", fv: "5.0 🟨", panca: false },
        { name: "Konè M.", team: "JAG", fv: "5.5 🟨", panca: false }
      ],
      att: [
        { name: "Malen", team: "NDI", fv: "3.5 🟥 (C)", panca: false },
        { name: "Adams A.", team: "JAG", fv: "5.5", panca: false },
        { name: "Douvikas", team: "SCR", fv: "5.5", panca: false }
      ]
    }
  },
  5: {
    top11: {
      por: [{ name: "Stankovic F.", team: "BPD", fv: "13.0 🧤", panca: true }],
      dif: [
        { name: "Carlos Augusto", team: "BPD", fv: "12.0 ⚽", panca: false },
        { name: "Gaspar K.", team: "TOT", fv: "10.5 ⚽", panca: true },
        { name: "Gila", team: "NDI", fv: "10.0 ⚽", panca: false }
      ],
      cen: [
        { name: "Rabiot", team: "NDI", fv: "12.0 ⚽", panca: false },
        { name: "Paz N.", team: "VAN", fv: "12.0 ⚽", panca: false },
        { name: "Calò", team: "TOT", fv: "11.5 ⚽", panca: true },
        { name: "Isaksen", team: "ETT", fv: "11.0 ⚽", panca: false }
      ],
      att: [
        { name: "Raimondo", team: "YG", fv: "18.5 ⚽⚽⚽", panca: false },
        { name: "Varela G.", team: "BPD", fv: "16.5 ⚽⚽", panca: false },
        { name: "Simeone", team: "BPD", fv: "15.0 ⚽⚽", panca: true }
      ]
    },
    flop11: {
      por: [{ name: "Caprile", team: "JAG", fv: "1.5", panca: false }],
      dif: [
        { name: "Mina", team: "VAN", fv: "4.0", panca: false },
        { name: "Obert", team: "JAG", fv: "4.0", panca: true },
        { name: "Bremer", team: "VAN", fv: "4.5", panca: false }
      ],
      cen: [
        { name: "De Bruyne", team: "VAN", fv: "2.0 🟥", panca: false },
        { name: "Ekkelenkamp", team: "ETT", fv: "4.5", panca: false },
        { name: "Ederson D.S.", team: "NDI", fv: "4.5 🟨", panca: false },
        { name: "Maldini", team: "SCR", fv: "5.0", panca: false }
      ],
      att: [
        { name: "Kolo Muani", team: "JAG", fv: "5.0", panca: false },
        { name: "Davis K.", team: "ETT", fv: "5.0", panca: false },
        { name: "Laurientè", team: "BPD", fv: "5.5", panca: false }
      ]
    }
  },
  6: {
    top11: {
      por: [{ name: "Bijlow", team: "NDI", fv: "8.0 🧤", panca: false }],
      dif: [
        { name: "Jimenez A.", team: "TOT", fv: "10.0 ⚽", panca: true },
        { name: "Miranda J.", team: "SCR", fv: "7.5", panca: false },
        { name: "Bartesaghi", team: "BPD", fv: "7.0", panca: true }
      ],
      cen: [
        { name: "McTominay", team: "BPD", fv: "13.5 ⚽⚽", panca: false },
        { name: "Douglas Luiz", team: "JAG", fv: "12.5 ⚽", panca: true },
        { name: "Taylor K.", team: "NDI", fv: "11.0 ⚽", panca: false },
        { name: "Pulisic", team: "YG", fv: "11.0 ⚽", panca: false }
      ],
      att: [
        { name: "Krstovic", team: "YG", fv: "15.5 ⚽⚽", panca: false },
        { name: "Douvikas", team: "SCR", fv: "14.5 ⚽⚽", panca: false },
        { name: "Ghedjemis", team: "ETT", fv: "12.0", panca: false }
      ]
    },
    flop11: {
      por: [{ name: "Carnesecchi", team: "ETT", fv: "2.0", panca: false }],
      dif: [
        { name: "Gaspar K.", team: "TOT", fv: "4.0 🟥", panca: true },
        { name: "Valdepenas", team: "ETT", fv: "4.5 🟨", panca: false },
        { name: "Obert", team: "JAG", fv: "5.0", panca: true }
      ],
      cen: [
        { name: "Ekkelenkamp", team: "ETT", fv: "5.5", panca: false },
        { name: "Baturina", team: "ETT", fv: "5.5", panca: false },
        { name: "Bernabè", team: "ETT", fv: "5.5", panca: false },
        { name: "Samardzic", team: "SCR", fv: "5.5", panca: false }
      ],
      att: [
        { name: "Davis K.", team: "ETT", fv: "5.0", panca: false },
        { name: "Bowie", team: "ETT", fv: "5.0", panca: false },
        { name: "Maldini", team: "SCR", fv: "5.0", panca: false }
      ]
    }
  },
  7: {
    top11: {
      por: [{ name: "Okoye", team: "NDI", fv: "11.5 🧤", panca: false }],
      dif: [
        { name: "Ramon", team: "SCR", fv: "9.5 ⚽", panca: false },
        { name: "Miranda J.", team: "SCR", fv: "8.0", panca: false },
        { name: "Molina N.", team: "ETT", fv: "7.5", panca: false }
      ],
      cen: [
        { name: "Cissè A.", team: "SCR", fv: "13.5 ⚽⚽", panca: false },
        { name: "Paz N.", team: "VAN", fv: "12.5 ⚽", panca: false },
        { name: "Baldanzi", team: "YG", fv: "12.5 ⚽", panca: true },
        { name: "Isaksen", team: "ETT", fv: "12.0 ⚽", panca: false }
      ],
      att: [
        { name: "De Ketelaere", team: "SCR", fv: "12.5 ⚽", panca: true },
        { name: "Maldini", team: "SCR", fv: "10.0 ⚽", panca: false },
        { name: "Adams C.", team: "TOT", fv: "10.0 ⚽", panca: false }
      ]
    },
    flop11: {
      por: [{ name: "Falcone", team: "JAG", fv: "2.0", panca: false }],
      dif: [
        { name: "Bartesaghi", team: "BPD", fv: "3.0", panca: true },
        { name: "Cambiaso", team: "NDI", fv: "4.0", panca: false },
        { name: "Kalulu", team: "JAG", fv: "4.5", panca: false }
      ],
      cen: [
        { name: "Bernabè", team: "ETT", fv: "2.0 🟥", panca: false },
        { name: "Frattesi", team: "YG", fv: "3.0 🟥", panca: false },
        { name: "Thorstvedt", team: "SCR", fv: "4.0 🟥", panca: true },
        { name: "Perrone", team: "NDI", fv: "5.0", panca: false }
      ],
      att: [
        { name: "Pellegrino M.", team: "BPD", fv: "4.5 🟨", panca: true },
        { name: "Berardi", team: "YG", fv: "4.5 🟨", panca: true },
        { name: "Kolo Muani", team: "JAG", fv: "5.0", panca: false }
      ]
    }
  },
  8: {
    top11: {
      por: [{ name: "Skorupski", team: "ETT", fv: "10.0 🧤", panca: true }],
      dif: [
        { name: "Valdepenas", team: "ETT", fv: "9.5 ⚽", panca: true },
        { name: "Bastoni", team: "YG", fv: "9.5 ⚽", panca: false },
        { name: "N'Dicka", team: "YG", fv: "9.5 ⚽", panca: true }
      ],
      cen: [
        { name: "Moreira", team: "BPD", fv: "13.5 ⚽", panca: false },
        { name: "Messias", team: "SCR", fv: "13.0 ⚽", panca: false },
        { name: "Cristante", team: "YG", fv: "12.0 ⚽", panca: true },
        { name: "Isaksen", team: "ETT", fv: "11.5 ⚽", panca: false }
      ],
      att: [
        { name: "Laurientè", team: "BPD", fv: "14.0 ⚽⚽", panca: true },
        { name: "Ghedjemis", team: "ETT", fv: "11.5 ⚽", panca: false },
        { name: "Malen", team: "NDI", fv: "10.0 ⚽", panca: false }
      ]
    },
    flop11: {
      por: [{ name: "Carnesecchi", team: "ETT", fv: "2.5", panca: false }],
      dif: [
        { name: "Zappacosta", team: "TOT", fv: "2.5 🟥", panca: false },
        { name: "Obert", team: "JAG", fv: "4.0 🟥", panca: true },
        { name: "Carlos Augusto", team: "BPD", fv: "4.0 🟨", panca: false }
      ],
      cen: [
        { name: "Adzic", team: "JAG", fv: "5.0", panca: false },
        { name: "McTominay", team: "BPD", fv: "5.0", panca: false },
        { name: "Perrone", team: "NDI", fv: "5.0", panca: false },
        { name: "Barella", team: "TOT", fv: "5.0", panca: false }
      ],
      att: [
        { name: "Cutrone", team: "NDI", fv: "1.5 🟥", panca: true },
        { name: "Davis K.", team: "ETT", fv: "5.0", panca: false },
        { name: "Kolo Muani", team: "JAG", fv: "5.0", panca: false }
      ]
    }
  },
  9: {
    top11: {
      por: [{ name: "Caprile", team: "JAG", fv: "9.5 🧤", panca: true }],
      dif: [
        { name: "Hermoso", team: "VAN", fv: "11.5 ⚽", panca: false },
        { name: "Bremer", team: "VAN", fv: "8.5 ⚽", panca: false },
        { name: "Spence", team: "TOT", fv: "7.5", panca: true }
      ],
      cen: [
        { name: "Pulisic", team: "YG", fv: "10.5 ⚽", panca: false },
        { name: "Frattesi", team: "YG", fv: "10.0 ⚽", panca: false },
        { name: "Cissè A.", team: "SCR", fv: "10.0 ⚽", panca: false },
        { name: "Mora", team: "VAN", fv: "10.0 ⚽", panca: false }
      ],
      att: [
        { name: "Thuram", team: "SCR", fv: "11.5 ⚽", panca: false },
        { name: "Pellegrino M.", team: "BPD", fv: "11.0 ⚽", panca: true },
        { name: "Krstovic", team: "YG", fv: "10.0 ⚽", panca: false }
      ]
    },
    flop11: {
      por: [{ name: "Okoye", team: "NDI", fv: "3.5", panca: false }],
      dif: [
        { name: "Gaspar K.", team: "TOT", fv: "3.5", panca: true },
        { name: "Carlos Augusto", team: "BPD", fv: "4.0 🟨", panca: false },
        { name: "Vasquez", team: "VAN", fv: "4.5", panca: true }
      ],
      cen: [
        { name: "Da Cunha", team: "NDI", fv: "5.0", panca: false },
        { name: "Ederson D.S.", team: "NDI", fv: "5.0 🟨", panca: false },
        { name: "McTominay", team: "BPD", fv: "5.0", panca: false },
        { name: "Paz N.", team: "VAN", fv: "5.0", panca: false }
      ],
      att: [
        { name: "Douvikas", team: "SCR", fv: "5.0", panca: false },
        { name: "Tourè E.", team: "VAN", fv: "5.0", panca: false },
        { name: "Laurientè", team: "BPD", fv: "5.0", panca: true }
      ]
    }
  },
  10: {
    top11: {
      por: [{ name: "Mandas", team: "TOT", fv: "7.5 🧤", panca: false }],
      dif: [
        { name: "Ramon", team: "SCR", fv: "11.5 ⚽", panca: false },
        { name: "Wesley", team: "ETT", fv: "11.0", panca: false },
        { name: "Zortea", team: "SCR", fv: "9.0 ⚽", panca: false }
      ],
      cen: [
        { name: "McTominay", team: "BPD", fv: "11.0 ⚽", panca: false },
        { name: "Zaniolo", team: "ETT", fv: "11.0 ⚽", panca: true },
        { name: "Pulisic", team: "YG", fv: "10.5 ⚽", panca: false },
        { name: "Rabiot", team: "NDI", fv: "10.5", panca: false }
      ],
      att: [
        { name: "Malen", team: "NDI", fv: "22.0 ⚽⚽⚽⚽", panca: false },
        { name: "Esposito F.P.", team: "JAG", fv: "17.0 ⚽⚽⚽", panca: false },
        { name: "Varela G.", team: "BPD", fv: "15.0 ⚽⚽", panca: false }
      ]
    },
    flop11: {
      por: [{ name: "Sportiello", team: "ETT", fv: "1.5", panca: true }],
      dif: [
        { name: "Scalvini", team: "ETT", fv: "3.5 🟨", panca: false },
        { name: "Dragusin", team: "ETT", fv: "4.0 🟨", panca: false },
        { name: "Halhal", team: "NDI", fv: "4.0", panca: true }
      ],
      cen: [
        { name: "Zappacosta", team: "TOT", fv: "4.5 🟨", panca: false },
        { name: "Calò", team: "TOT", fv: "4.5 🟨", panca: false },
        { name: "Mastantuono", team: "TOT", fv: "5.0", panca: false },
        { name: "Jones C.", team: "BPD", fv: "5.0", panca: true }
      ],
      att: [
        { name: "Esposito Se.", team: "TOT", fv: "5.0", panca: false },
        { name: "Adams A.", team: "JAG", fv: "5.0", panca: false },
        { name: "Pellegrino M.", team: "BPD", fv: "5.0", panca: false }
      ]
    }
  },
  11: {
    top11: {
      por: [{ name: "Stankovic F.", team: "BPD", fv: "9.5 🧤", panca: true }],
      dif: [
        { name: "Ramon", team: "SCR", fv: "7.0", panca: false },
        { name: "Hermoso", team: "VAN", fv: "7.0", panca: false },
        { name: "Akanji", team: "YG", fv: "6.5", panca: false }
      ],
      cen: [
        { name: "Paz N.", team: "VAN", fv: "13.0 ⚽", panca: false },
        { name: "Rabiot", team: "NDI", fv: "11.0 ⚽", panca: false },
        { name: "Isaksen", team: "ETT", fv: "11.0 ⚽", panca: false },
        { name: "Zaccagni", team: "TOT", fv: "9.0", panca: false }
      ],
      att: [
        { name: "Bobcek", team: "ETT", fv: "18.0 ⚽⚽⚽", panca: true },
        { name: "Soulè", team: "NDI", fv: "15.0 ⚽⚽", panca: false },
        { name: "Thuram", team: "SCR", fv: "14.5 ⚽⚽", panca: false }
      ]
    },
    flop11: {
      por: [{ name: "Bijlow", team: "NDI", fv: "1.5", panca: false }],
      dif: [
        { name: "Delprato", team: "BPD", fv: "4.5 🟨", panca: false },
        { name: "Gaspar K.", team: "TOT", fv: "4.5 🟨", panca: true },
        { name: "Zortea", team: "SCR", fv: "5.0 🟨", panca: false }
      ],
      cen: [
        { name: "Odgaard", team: "JAG", fv: "5.0 🟨", panca: true },
        { name: "Fagioli", team: "VAN", fv: "5.0", panca: false },
        { name: "Mastantuono", team: "TOT", fv: "5.0", panca: false },
        { name: "Messias", team: "SCR", fv: "5.0", panca: false }
      ],
      att: [
        { name: "Kolo Muani", team: "JAG", fv: "3.0 🟥", panca: false },
        { name: "Hojlund", team: "VAN", fv: "5.0", panca: false },
        { name: "Yeboah J.", team: "YG", fv: "5.0", panca: true }
      ]
    }
  }
};

// 4. GAZZETTA DELLO JUENFANTA
const GAZZETTA_DATA = {
  1: {
    titolo: "URAGANO VANNACHESTER: 85 PUNTI! FANTACULO ILLUSORIO PER NDICKAZZATE, SCROTONE GODE",
    sommario: "Parte col botto la stagione: Vannachester a valanga, Young Girls cinico e Scrotone di misura.",
    mvps: [{ nome: "Diao (Vannachester City)", punti: "13.5", motivazione: "Doppietta micidiale." }],
    topScore: { squadra: "VANNACHESTER CITY", punti: "85.0" },
    fantasfiga: { squadra: "TOTORÍINO (75 pt)", descrizione: "Fa 75 punti ma trova un Vannachester da 85." },
    gufataPanchina: [{ mister: "NDICKAZZATE", rimpianto: "Soulè entra con 11.5 ma non basta." }],
    pagellone: [{ nome: "VANNACHESTER CITY", voto: "9.5", commento: "85 punti e show." }]
  },
  2: {
    titolo: "CIOTTO BLOCCA L'URAGANO! PRAVE VINCE MA MASTANTUONO FA TRIPLETTA DALLA PANCHINA",
    sommario: "Crolla Vannachester City, vince Totoríino che lascia 17.5 in panca!",
    mvps: [{ nome: "Mastantuono (Totoríino)", punti: "17.5", motivazione: "Tripletta pazzesca da riserva." }],
    topScore: { squadra: "BORUSSIA PDORTMUND", punti: "74.5" },
    fantasfiga: { squadra: "JAGERBOMBERAS (70 pt)", descrizione: "70 punti ma ko di misura con Marra." },
    gufataPanchina: [{ mister: "TOTORÍINO", rimpianto: "Mastantuono (17.5) ed Esposito (10.5) fuori!" }],
    pagellone: [{ nome: "FC ETTANERA", voto: "8.5", commento: "Ciotto batte i campioni." }]
  },
  3: {
    titolo: "DRAMMA PRAVE: NON SCHIERA LA FORMAZIONE MA SEGNA MEZZA SERIE A! MANDAS DA 11.5 E RECORD BRUCIATO",
    sommario: "Giornata 3 surreale nella lega: il Totoríino dimentica la formazione e rimedia uno 0 a tavolino.",
    mvps: [{ nome: "Konè M. (Jagerbomberas)", punti: "14.0", motivazione: "Doppietta spaziale." }],
    topScore: { squadra: "JAGERBOMBERAS", punti: "74.0" },
    fantasfiga: { squadra: "TOTORÍINO (0 pt)", descrizione: "Zero per dimenticanza mentre i suoi segnano 6 gol in Serie A!" },
    gufataPanchina: [{ mister: "BORUSSIA PDORTMUND", rimpianto: "Varela (14) e Bernardeschi (10) in panca." }],
    pagellone: [{ nome: "JAGERBOMBERAS", voto: "9", commento: "Konè illegale." }]
  },
  4: {
    titolo: "FANTASFIGA DA RECORD: MALEN ROSSO DA CAPITANO CONDANNA CAMPA A 64.5! KRSTOVIC SHOW (16 PT), SCROTONE NE FA 80",
    sommario: "La 4ª giornata regala un verdetto da infarto: Campa tocca con mano il pareggio ma Malen si fa espellere e con la fascia da capitano perde 1.5 punti extra, fermandosi a 64.5 contro i 66.5 del Totoríino. Krstovic ne fa 3 ma Young Girls perde con Ciotto, mentre Festa domina a casa di Nico con un roboante 80!",
    mvps: [
      {
        nome: "Krstovic (Young Girls)",
        punti: "16.0",
        motivazione: "Prestazione da dominatore dell'area di rigore: voto 16 da fantascienza!"
      },
      {
        nome: "De Bruyne (Vannachester City)",
        punti: "14.5",
        motivazione: "Doppietta e magie a tutto campo per rialzare la testa e regalare il 2-1 pesantissimo a Ste sul Borussia."
      }
    ],
    topScore: { squadra: "FC SCROTONE", punti: "80.0" },
    fantasfiga: {
      squadra: "NDICKAZZATE (64.5 pt - Malen rosso da capitano)",
      descrizione: "La beffa più atroce dell'anno: Campa ha il gol di Rabiot (10) e gioca punto a punto con Prave (66.5). Sarebbe bastato un 6 per fare 66 e strappare il pareggio 1-1. Invece Malen rimedia un'espulsione disastrosa che con la fascia da capitano gli costa 1.5 punti in più (fantavoto 3.5), inchiodando Ndickazzate a 64.5. Beffato per un punto e mezzo!"
    },
    gufataPanchina: [
      {
        mister: "FC SCROTONE",
        rimpianto: "Vince 3-1 facendo 80 punti, ma in panchina aveva Pinamonti (10 ⚽) e Tavares (10 ⚽)! Poteva infrangere la barriera dei 90."
      },
      {
        mister: "FC ETTANERA",
        rimpianto: "Isaksen fa 10 con gol dalla panchina: per fortuna di Ciotto, Ekkelenkamp e Orsolini bastano e avanzano."
      }
    ],
    pagellone: [
      { nome: "FC SCROTONE", voto: "9", commento: "80 punti tondi tondi, vittoria per 3-1 a casa di Nico e prova di forza devastante." },
      { nome: "FC ETTANERA", voto: "8.5", commento: "Ciotto batte pure le Young Girls nonostante la super prestazione di Krstovic. Cinismo ai massimi livelli." },
      { nome: "VANNACHESTER CITY", voto: "7.5", commento: "De Bruyne sale in cattedra e scaccia la crisi espugnando il fortino del Borussia." },
      { nome: "TOTORÍINO", voto: "6.5", commento: "Prestazione modesta (66.5) ma aiutata dal rosso di Malen che gli regala 3 punti d'oro." },
      { nome: "NDICKAZZATE", voto: "5", commento: "Il dio del fanta toglie e non restituisce: Malen rovina tutto e la beffa fa malissimo." }
    ]
  },
  5: {
    titolo: "VALANGA BORUSSIA: 89 PUNTI! RAIMONDO MOSTRUOSO (18.5), CROLLO TOTALE DI CIOTTO (55 PT)",
    sommario: "Giornata 5 pirotecnica e record infranti: Marra devasta il Totoríino stampando uno storico 89! Raimondo demolisce Nico con una tripletta spaziale, Scrotone ne rifila 3 a Ste e Campa asfalta FC Ettanera, che sprofonda nel peggior punteggio della stagione.",
    mvps: [
      {
        nome: "Raimondo (Young Girls)",
        punti: "18.5",
        motivazione: "Tripletta da marziano e voto mostruoso di 18.5: prestazione leggendaria che annienta Jagerbomberas da solo!"
      },
      {
        nome: "Varela G. (Borussia Pdortmund)",
        punti: "16.5",
        motivazione: "Doppietta spaziale, assist e dominio totale per guidare il Borussia allo storico punteggio record di 89!"
      }
    ],
    topScore: { squadra: "BORUSSIA PDORTMUND", punti: "89.0" },
    fantasfiga: {
      squadra: "FC ETTANERA (55.0 pt - Peggior Punteggio della Lega)",
      descrizione: "Caporetto totale per Ciotto: la squadra non scende in campo, Baturina non gioca, Wesley esce senza voto, Ekkelenkamp sprofonda con un 4.5 e, nonostante il gol di Isaksen, tocca il punto più basso della lega con soli 55 punti complessivi!"
    },
    gufataPanchina: [
      {
        mister: "BORUSSIA PDORTMUND",
        rimpianto: "Vince 4-1 facendo 89 punti, ma in panchina aveva pure Simeone con doppietta (15 pt) e Stankovic con rigore parato (13 pt)! Poteva superare i 100 punti!"
      },
      {
        mister: "TOTORÍINO",
        rimpianto: "Ne prende 4 da Marra, ma in panchina teneva Calò da 11.5 (gol), Gaspar da 10.5 (gol) e Liberali da 10 (gol)! Quasi 35 punti sprecati tra le riserve."
      },
      {
        mister: "JAGERBOMBERAS",
        rimpianto: "Bonny segna e prende 10 in panchina mentre Kolo Muani fa 5 ed Esposito prende il giallo."
      }
    ],
    pagellone: [
      { nome: "BORUSSIA PDORTMUND", voto: "10", commento: "89 punti storici, 4-1 sul Totoríino e primato blindato. Macchina da guerra." },
      { nome: "YOUNG GIRLS", voto: "9.5", commento: "Raimondo da Playstation (18.5) e 3-0 secco a Nico: spettacolo puro." },
      { nome: "FC SCROTONE", voto: "8.5", commento: "Altro 3-0 e oltre 80 punti sul campo: Festa vola in alto." },
      { nome: "NDICKAZZATE", voto: "7.5", commento: "Gila e Rabiot regalano una vittoria agevole su un'Ettanera fantasma." },
      { nome: "FC ETTANERA", voto: "4", commento: "Peggior punteggio stagionale (55 pt): blackout inspiegabile per Ciotto." }
    ]
  },
  6: {
    titolo: "PARTITA DEL SECOLO: 5-4 BORUSSIA SU SCROTONE (90 A 84)! KRSTOVIC E MCTOMINAY SPAZIALI",
    sommario: "La 6ª giornata riscrive la storia della lega: Borussia batte Scrotone 5-4 in un match irreale con 90 punti per Marra e 84 per Festa! Campa asfalta Nico che lascia Douglas Luiz (12.5) in panca, Prave stende Ciotto e le Young Girls volano.",
    mvps: [
      {
        nome: "Krstovic (Young Girls)",
        punti: "15.5",
        motivazione: "Doppietta da fuoriclasse assoluto e prestazione stellare per espugnare il campo del Vannachester City!"
      },
      {
        nome: "Douvikas (FC Scrotone)",
        punti: "14.5",
        motivazione: "Doppietta da urlo che quasi regala il miracolo a Festa nella partita più incredibile mai vista."
      }
    ],
    topScore: { squadra: "BORUSSIA PDORTMUND", punti: "90.0" },
    fantasfiga: {
      squadra: "FC SCROTONE (84 pt - Sconfitto 4-5)",
      descrizione: "La beffa delle beffe: Festa fa una prestazione mostruosa da 84 punti (che avrebbe vinto con margine contro qualunque altra squadra della lega) ma trova davanti un Borussia Pdortmund alieno che ne stampa 90 con McTominay, Zielinski e Varela. Risultato finale: 4-5 e zero punti in classifica!"
    },
    gufataPanchina: [
      {
        mister: "JAGERBOMBERAS",
        rimpianto: "Nico perde 3-1 contro Campa tenendosi in panchina Douglas Luiz che segna e piazza un clamoroso 12.5!"
      },
      {
        mister: "BORUSSIA PDORTMUND",
        rimpianto: "Vince facendo 90 punti, ma in panchina aveva Vlasic col gol (10.5) e Butez imbattuto (7)!"
      },
      {
        mister: "TOTORÍINO",
        rimpianto: "Jimenez segna e prende 10 in panchina, ma per fortuna di Prave i 3 punti arrivano comunque."
      }
    ],
    pagellone: [
      { nome: "BORUSSIA PDORTMUND", voto: "10", commento: "90 punti tondi, 5 gol e primato incontrastato: che show." },
      { nome: "FC SCROTONE", voto: "9", commento: "Fa 84 punti e gioca una partita leggendaria: perde solo per colpa del destino." },
      { nome: "NDICKAZZATE", voto: "8.5", commento: "Campa ritrova lo smalto dei giorni migliori: 81 punti e 3-1 a domicilio a Nico." },
      { nome: "YOUNG GIRLS", voto: "8", commento: "Krstovic da Playstation e primato mantenuto." },
      { nome: "FC ETTANERA", voto: "4.5", commento: "Zero gol e sconfitta netta: Ciotto non riesce a pungere." }
    ]
  },
  7: {
    titolo: "LA DEMOCRAZIA SALVA FESTA: 93 PUNTI RECORD E 5-1 A MANNO! PARI SHOW TRA CAMPA E STE (3-3)",
    sommario: "La 7ª giornata incorona la giustizia sportiva e punisce crudelmente Manno: Festa rischiava lo 0 per un bug dell'app, la lega gli approva la formazione del turno precedente e Scrotone polverizza ogni record storico con un fantasmagorico 93! Totoríino travolge Nico 3-0, Ciotto espugna il campo di Marra e tra Ndickazzate e Vannachester finisce in uno spettacolare 3-3.",
    mvps: [
      {
        nome: "Cissè A. (FC Scrotone)",
        punti: "13.5",
        motivazione: "Doppietta d'autore e padrone assoluto del centrocampo: trascina lo Scrotone alla vittoria più schiacciante della storia della lega!"
      },
      {
        nome: "Paz N. (Vannachester City)",
        punti: "12.5",
        motivazione: "Gol e giocate d'alta scuola nel pazzo 3-3 contro Campa: una certezza assoluta."
      }
    ],
    topScore: { squadra: "FC SCROTONE", punti: "93.0" },
    fantasfiga: {
      squadra: "YOUNG GIRLS (71.5 pt)",
      descrizione: "La beffa del secolo: Manno fa un'ottima prestazione da 71.5 con i gol di Politano e Raimondo (più Baldanzi da 12.5 lasciato in panchina), ma vede Festa salvato a tavolino dalla democrazia della lega. Risultato? Festa gli cala sul muso un 93 illegale, rifilandogli una cinquina (1-5) che grida vendetta agli dei del fanta!"
    },
    gufataPanchina: [
      {
        mister: "FC SCROTONE",
        rimpianto: "Fa 93 punti, ma in panchina teneva pure De Ketelaere (12.5 con gol)! Una macchina da guerra senza precedenti."
      },
      {
        mister: "YOUNG GIRLS",
        rimpianto: "Ne prende 5 da Festa, ma tra le riserve c'era Baldanzi col gol pesante da 12.5 punti!"
      },
      {
        mister: "BORUSSIA PDORTMUND",
        rimpianto: "Perde 2-1 contro Ciotto, ma in panchina Delprato prende 6.5 e Bartesaghi addirittura segna."
      }
    ],
    pagellone: [
      { nome: "FC SCROTONE", voto: "10 E LODE", commento: "93 punti storici, 5 gol e lezione di calcio a tutti: benedetta sia la democrazia della lega." },
      { nome: "YOUNG GIRLS", voto: "7 (DI SOLIDARIETÀ)", commento: "Fa 71.5 e finisce asfaltato per 5-1 da un avversario ripescato per bontà della lega: una ferita aperta che brucerà per mesi." },
      { nome: "TOTORÍINO", voto: "8.5", commento: "Prave cala il tris con Calò, Zaccagni e la coppia Adams-Esposito: 3-0 senza appello." },
      { nome: "FC ETTANERA", voto: "8", commento: "Ciotto corsaro a casa della capolista Borussia: Isaksen e Baturina firmano il colpaccio." },
      { nome: "NDICKAZZATE & VANNACHESTER", voto: "7.5", commento: "3-3 meraviglioso per chi ama il fanta: Okoye para un rigore (11.5) e l'attacco di Ste risponde colpo su colpo." },
      { nome: "JAGERBOMBERAS", voto: "4", commento: "58 punti, crollo totale su ogni reparto e weekend da dimenticare in fretta." }
    ]
  },
  8: {
    titolo: "CIOTTO E CAMPA A VALANGA (80 E 82 PT)! MARRA PIEGA MANNO 3-2, VANNACHESTER ANCORA AL BUIO",
    sommario: "L'8ª giornata regala spettacolo: FC Ettanera travolge Jagerbomberas con un secco 3-0[cite: 41], Ndickazzate supera lo Scrotone 3-2 a colpi di bonus[cite: 43] e il Borussia Pdortmund vince il big match contro le Young Girls per 3-2[cite: 42]. Vannachester City cade di nuovo di misura contro il Totoríino che ringrazia i gol di Calò e Mastantuono[cite: 44].",
    mvps: [
      {
        nome: "Moreira (Borussia Pdortmund)",
        punti: "13.5",
        motivazione: "Gol su rigore, assist e leadership assoluta nel match scudetto vinto contro le Young Girls![cite: 42]"
      },
      {
        nome: "Messias (FC Scrotone)",
        punti: "13.0",
        motivazione: "Gol da cineteca e prestazione stellare che tiene in bilico fino all'ultimo la battaglia contro Campa.[cite: 43]"
      }
    ],
    topScore: { squadra: "NDICKAZZATE", punti: "82.0" },
    fantasfiga: {
      squadra: "JAGERBOMBERAS (Nico - 59 pt)",
      descrizione: "Crisi nera per Nico: la squadra si ferma a 59 punti, affonda 3-0 contro Ettanera[cite: 41] e vede Obert farsi espellere dalla panchina[cite: 41], mentre Bonny e Dimarco restano senza voto[cite: 41]."
    },
    gufataPanchina: [
      {
        mister: "BORUSSIA PDORTMUND",
        rimpianto: "Vince 3-2 facendo 80.5[cite: 42], ma tra le riserve Laurientè mette a referto una doppietta da 14 e Pellegrino un gol da 10[cite: 42]!"
      },
      {
        mister: "YOUNG GIRLS",
        rimpianto: "Perde 3-2 per soli 5 punti[cite: 42], lasciando in panchina Cristante (12 con gol)[cite: 42] e N'Dicka (9.5 con gol)[cite: 42]!"
      },
      {
        mister: "FC ETTANERA",
        rimpianto: "Fa 80 punti sul campo[cite: 41], ma in panchina aveva pure Valdepenas (9.5 ⚽)[cite: 41], Boga (10 ⚽)[cite: 41] e Skorupski (10 con rigore parato)[cite: 41]!"
      }
    ],
    pagellone: [
      { nome: "NDICKAZZATE", voto: "9", commento: "82 punti tondi e 3-2 spettacolare a Festa: Da Cunha e Malen trascinatori veri[cite: 43]." },
      { nome: "FC ETTANERA", voto: "8.5", commento: "Ritorno in grande stile: 80 punti, 3-0 netto a Nico e attacco atomico[cite: 41]." },
      { nome: "BORUSSIA PDORTMUND", voto: "8", commento: "Vince 3-2 lo scontro diretto con le Young Girls e consolida la vetta[cite: 42]." },
      { nome: "TOTORÍINO", voto: "7", commento: "Calò e Mastantuono non sbagliano[cite: 44]: 1-0 sofferto ma pesantissimo contro Ste[cite: 44]." },
      { nome: "VANNACHESTER CITY", voto: "5", commento: "61 punti e terzo ko consecutivo[cite: 44]: il gol di Mora non basta a risvegliare l'attacco[cite: 44]." },
      { nome: "JAGERBOMBERAS", voto: "4", commento: "Seconda sconfitta di fila sotto i 60 punti[cite: 39, 41]: serve una scossa immediata." }
    ]
  },
  9: {
    titolo: "MANNO VOLA A 81.5 PT E REGOLA CAMPA! STE RITROVA LA VITTORIA CON LA DIFESA GOLEADOR, PARI TRA NICO E MARRA",
    sommario: "La 9ª giornata premia le Young Girls: Manno demolisce Ndickazzate per 3-1 grazie ai gol di Pulisic, Frattesi e Krstovic. Vannachester City rialza la testa piegando Ciotto 2-1 con i timbri pesanti di Hermoso, Bremer e Mora. Scrotone vince di misura sul Totoríino, mentre Nico strappa un punto d'oro fermando la capolista Borussia sull'1-1.",
    mvps: [
      {
        nome: "Hermoso (Vannachester City)",
        punti: "11.5",
        motivazione: "Gol su rigore decisivo e prestazione da leader difensivo per scacciare la crisi di Ste!"
      },
      {
        nome: "Thuram (FC Scrotone)",
        punti: "11.5",
        motivazione: "Rigore trasformato da capitano e solito lavoro encomiabile per regalare l'1-0 fondamentale a Festa."
      }
    ],
    topScore: { squadra: "YOUNG GIRLS", punti: "81.5" },
    fantasfiga: {
      squadra: "TOTORÍINO (60 pt)",
      descrizione: "Attacco a secco, Zaccagni e Pavlovic non a referto dal primo minuto: Prave si arena a quota 60 punti e cede di misura allo Scrotone."
    },
    gufataPanchina: [
      {
        mister: "FC ETTANERA",
        rimpianto: "Perde 2-1 contro Ste lasciando in panchina Orsolini con gol e voto 10!"
      },
      {
        mister: "BORUSSIA PDORTMUND",
        rimpianto: "Pellegrino M. entra e timbra un 11 con gol da riserva, punti che avrebbero regalato a Marra i 3 punti contro Nico."
      },
      {
        mister: "JAGERBOMBERAS",
        rimpianto: "Esposito F.P. timbra il 9.5 con gol dalla panchina, e Caprile fa 9.5 con rigore parato!"
      }
    ],
    pagellone: [
      { nome: "YOUNG GIRLS", voto: "9", commento: "81.5 punti e 3-1 convincente su Campa: Pulisic, Frattesi e Krstovic inarrestabili." },
      { nome: "VANNACHESTER CITY", voto: "8", commento: "Vittoria scaccia-crisi firmata dai difensori goleador (Hermoso e Bremer) e da Mora." },
      { nome: "FC SCROTONE", voto: "7.5", commento: "Cissè e Thuram piegano il Totoríino: 3 punti d'oro per la classifica di Festa." },
      { nome: "JAGERBOMBERAS", voto: "7", commento: "Nico resiste contro il Borussia e strappa un 1-1 prezioso per il morale." },
      { nome: "TOTORÍINO", voto: "4.5", commento: "60 punti totali e zero gol segnati: passo falso netto per Prave." }
    ]
  },
  10: {
    titolo: "STORIA SCRITTA: 97 PUNTI NDICKAZZATE! MALEN POKER DA 22 PT E 6-3 AL BORUSSIA, TRIPLETE ESPOSITO PER NICO",
    sommario: "La 10ª giornata riscrive ogni record della Juenfantabuster: Campa dematerializza il primato precedente stampando uno stratosferico 97 sul campo del Borussia Pdortmund (3-6) trascinato dai 4 gol di Malen! Jagerbomberas rinasce battendo Ste 3-2 con la tripletta di Esposito F.P., Scrotone stende Ciotto 2-0 e le Young Girls passano sul campo del Totoríino.",
    mvps: [
      {
        nome: "Malen (Ndickazzate)",
        punti: "22.0",
        motivazione: "Poker leggendario e fantavoto da 22: una prestazione extraterrestre che fa crollare la capolista a domicilio e consegna il record di lega a Campa!"
      },
      {
        nome: "Esposito F.P. (Jagerbomberas)",
        punti: "17.0",
        motivazione: "Tripletta monumentale per scacciare la crisi di Nico e piegare il Vannachester City al fotofinish."
      }
    ],
    topScore: { squadra: "NDICKAZZATE", punti: "97.0" },
    fantasfiga: {
      squadra: "BORUSSIA PDORTMUND (79.5 pt - Sconfitto 3-6)",
      descrizione: "Marra sfiora gli 80 punti con la doppietta di Varela G. (15) e il gol di McTominay (11), un punteggio con cui avrebbe vinto quasi ovunque, ma si trova davanti un Malen in modalità dio del calcio che guida Campa fino all'irreale soglia dei 97 punti!"
    },
    gufataPanchina: [
      {
        mister: "FC ETTANERA",
        rimpianto: "Perde 2-0 contro Festa lasciando in panchina Zaniolo con gol e voto 11!"
      },
      {
        mister: "BORUSSIA PDORTMUND",
        rimpianto: "Ramos G. timbra il gol e prende 10 in panchina, mentre Butez para un rigore (7) a guardare Stankovic che ne subisce 4."
      },
      {
        mister: "YOUNG GIRLS",
        rimpianto: "Vince 2-0 sul Totoríino, ma tra le riserve aveva pure Milinkovic-Savic (7 con rigore parato) e Rowe (7.5)."
      }
    ],
    pagellone: [
      { nome: "NDICKAZZATE", voto: "10 E LODE", commento: "97 punti da libro dei Guinness, 6 gol al Borussia e Malen da 22: leggenda assoluta." },
      { nome: "JAGERBOMBERAS", voto: "8.5", commento: "Esposito F.P. formato tripletta e Kolo Muani glaciale dal dischetto: Nico torna a ruggire." },
      { nome: "FC SCROTONE", voto: "8", commento: "De Ketelaere doppietta e difesa goleador con Ramon e Zortea: 2-0 solido a casa di Ciotto." },
      { nome: "YOUNG GIRLS", voto: "7.5", commento: "Frattesi e Pulisic non perdonano: vittoria pulita e vetta della classifica." },
      { nome: "TOTORÍINO", voto: "4.5", commento: "57 punti complessivi e zero gol segnati: Prave fermo al palo." }
    ]
  },
  11: {
    titolo: "CAMPA INARRESTABILE: 84 PT E POKER AL TOTORÍINO! DOPPIETTE THURAM-DOUVIKAS PER FESTA, STE STENDE LA CAPOLISTA",
    sommario: "L'11ª giornata ridisegna gli equilibri: Ndickazzate schianta il Totoríino 4-2 toccando quota 84 punti con un Soulè formato doppietta e il solito Malen. FC Scrotone abbatte Jagerbomberas 2-0 grazie ai quattro gol della coppia Thuram-Douvikas, Vannachester City sorprende il Borussia Pdortmund (2-1) e Ciotto sbanca il campo delle Young Girls.",
    mvps: [
      {
        nome: "Soulè (Ndickazzate)",
        punti: "15.0",
        motivazione: "Doppietta da fenomeno e voto 8 puro: trascina Campa al poker contro il Totoríino!"
      },
      {
        nome: "Thuram & Douvikas (FC Scrotone)",
        punti: "14.5 / 14.0",
        motivazione: "Due doppiette gemelle nella stessa domenica: 28.5 punti in due che stendono Nico senza appello."
      }
    ],
    topScore: { squadra: "NDICKAZZATE", punti: "84.0" },
    fantasfiga: {
      squadra: "TOTORÍINO (77 pt - Sconfitto 2-4)",
      descrizione: "Beffa atroce per Prave: stampa un signor 77 fuori casa con i gol di Lautaro Martinez (10.5) e Che Adams (10) più un super Zaccagni da 9, ma incrocia il treno Ndickazzate da 84 punti!"
    },
    gufataPanchina: [
      {
        mister: "FC ETTANERA",
        rimpianto: "Vince 2-1 contro le Young Girls, ma in panchina teneva Bobcek autore di una tripletta clamorosa da 18 punti!"
      },
      {
        mister: "BORUSSIA PDORTMUND",
        rimpianto: "Perde 2-1 contro Ste con Castro S. in panchina (9.5 con gol) e Stankovic F. da 9.5 con rigore parato."
      },
      {
        mister: "VANNACHESTER CITY",
        rimpianto: "Muric para un rigore e fa 9 in panchina, ma per fortuna di Ste i 3 punti arrivano comunque."
      }
    ],
    pagellone: [
      { nome: "NDICKAZZATE", voto: "9", commento: "84 punti, Soulè da 15, Malen e Rabiot a segno: Campa è una macchina da guerra." },
      { nome: "FC SCROTONE", voto: "8.5", commento: "Attacco atomico con Thuram e Douvikas entrambi autori di una doppietta: 2-0 pulito." },
      { nome: "FC ETTANERA", voto: "8", commento: "Colpaccio esterno sul campo delle Young Girls firmato Isaksen e super Skorupski." },
      { nome: "VANNACHESTER CITY", voto: "7.5", commento: "Nico Paz da 13 e grande solidità: Ste batte il Borussia e rilancia le sue ambizioni." },
      { nome: "JAGERBOMBERAS", voto: "4.5", commento: "62 punti, zero gol e l'espulsione di Kolo Muani (3) che affossa Nico." }
    ]
  }
};

// 5. TABELLINI UFFICIALI DELLE GIORNATE
const MATCH_DATA = {
  1: [
    {
      home: "FC SCROTONE", away: "NDICKAZZATE", score: "2 - 1", homeFanta: "73", awayFanta: "69",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Meret", v: "7", fv: "4" }],
        dif: [{ name: "Zortea", v: "-", fv: "-" }, { name: "Tavares N.", v: "6.5", fv: "6.5" }, { name: "Ramon", v: "6", fv: "6" }, { name: "Bellanova", v: "5.5", fv: "5" }],
        cen: [{ name: "Zambo Anguissa", v: "5.5", fv: "5.5" }, { name: "Samardzic", v: "6", fv: "6" }, { name: "Cissè A.", v: "7", fv: "9.5 ⚽" }],
        att: [{ name: "Kean (C)", v: "6.5", fv: "7.5" }, { name: "Thuram", v: "7", fv: "10 ⚽" }, { name: "Douvikas", v: "5.5", fv: "5.5" }],
        bench: [
          { r: "P", name: "Provedel", v: "-", fv: "-" }, { r: "D", name: "Badiashile", v: "5", fv: "5" }, { r: "D", name: "Gabbia", v: "-", fv: "-" },
          { r: "C", name: "Caqueret", v: "6.5", fv: "6.5" }, { r: "C", name: "Gudmundsson A.", v: "7", fv: "10 ⚽" }, { r: "C", name: "Ricci S.", v: "SV", fv: "SV" },
          { r: "C", name: "Thorstvedt", v: "6", fv: "6" }, { r: "A", name: "De Ketelaere", v: "6", fv: "6" }, { r: "A", name: "Maldini", v: "7", fv: "10 ⚽" },
          { r: "A", name: "Pinamonti", v: "5", fv: "5" }, { r: "D", name: "Bernasconi", v: "-", fv: "-" }, { r: "D", name: "Miranda J.", v: "6.5", fv: "7.5" }
        ]
      },
      away11: {
        modulo: "4-3-3",
        por: [{ name: "Okoye", v: "6", fv: "4" }],
        dif: [{ name: "Spinazzola", v: "5.5", fv: "5.5" }, { name: "Ostigard", v: "4.5", fv: "4" }, { name: "Gila", v: "6.5", fv: "6.5" }, { name: "Vojvoda", v: "4.5", fv: "4.5" }],
        cen: [{ name: "Rabiot", v: "5", fv: "5" }, { name: "Da Cunha", v: "6.5", fv: "6.5" }, { name: "Colpani", v: "6", fv: "6" }],
        att: [{ name: "Piccoli", v: "6.5", fv: "9.5 ⚽" }, { name: "Malen (C)", v: "6", fv: "6" }, { name: "Cutrone", v: "SV", fv: "SV" }],
        bench: [
          { r: "P", name: "Bijlow", v: "5.5", fv: "1.5" }, { r: "D", name: "Stones", v: "-", fv: "-" }, { r: "D", name: "Halhal", v: "4.5", fv: "4" },
          { r: "D", name: "Cambiaso", v: "-", fv: "-" }, { r: "C", name: "Ederson D.S.", v: "7", fv: "10 ⚽" }, { r: "C", name: "Taylor K.", v: "6", fv: "6" },
          { r: "C", name: "Perrone", v: "6.5", fv: "6.5" }, { r: "C", name: "Vergara", v: "5.5", fv: "5" }, { r: "C", name: "Gonzalez N.", v: "6.5", fv: "6.5" },
          { r: "A", name: "Soulè", v: "7.5", fv: "11.5 ⚽ (Sub)" }, { r: "A", name: "Dovbyk", v: "7", fv: "9.5 ⚽" }, { r: "A", name: "Dia", v: "-", fv: "-" }
        ]
      }
    },
    {
      home: "JAGERBOMBERAS", away: "FC ETTANERA", score: "1 - 1", homeFanta: "67.5", awayFanta: "71",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Martinez Jo.", v: "6.5", fv: "4.5" }],
        dif: [{ name: "Obert", v: "6.5", fv: "6.5" }, { name: "Gallo", v: "5.5", fv: "5.5" }, { name: "Kalulu", v: "6.5", fv: "6.5" }, { name: "Dimarco (C)", v: "6.5", fv: "7.5" }],
        cen: [{ name: "Douglas Luiz", v: "5.5", fv: "5.5" }, { name: "Konè M.", v: "6", fv: "6" }, { name: "Calhanoglu", v: "6", fv: "6" }],
        att: [{ name: "Esposito F.P.", v: "6", fv: "6" }, { name: "Kolo Muani", v: "4.5", fv: "4.5" }, { name: "Adams A.", v: "5.5", fv: "5.5" }],
        bench: [
          { r: "P", name: "Falcone", v: "6.5", fv: "5" }, { r: "P", name: "Caprile", v: "6", fv: "7" }, { r: "D", name: "Valle", v: "7", fv: "8" },
          { r: "D", name: "Kelly L.", v: "-", fv: "-" }, { r: "D", name: "Kempf", v: "-", fv: "-" }, { r: "C", name: "Odgaard", v: "5.5", fv: "5.5" },
          { r: "C", name: "Adzic", v: "7", fv: "10 ⚽" }, { r: "C", name: "Loftus-Cheek", v: "5.5", fv: "5.5" }, { r: "C", name: "Mkhitaryan", v: "-", fv: "-" },
          { r: "A", name: "Vitinha O.", v: "5.5", fv: "5.5" }, { r: "A", name: "Zapata D.", v: "-", fv: "-" }, { r: "A", name: "Bonny", v: "SV", fv: "SV" }
        ]
      },
      away11: {
        modulo: "4-5-1",
        por: [{ name: "Skorupski", v: "6.5", fv: "4.5" }],
        dif: [{ name: "Dragusin", v: "5.5", fv: "6.5" }, { name: "Chalobah T.", v: "6", fv: "6" }, { name: "Valdepenas", v: "5", fv: "5" }, { name: "Wesley", v: "7", fv: "7" }],
        cen: [{ name: "Bernabè", v: "-", fv: "-" }, { name: "Baturina (C)", v: "7", fv: "9.5 ⚽" }, { name: "Atta", v: "6", fv: "6" }, { name: "Ekkelenkamp", v: "5.5", fv: "5.5" }, { name: "Alajbegovic", v: "5.5", fv: "5.5" }],
        att: [{ name: "Davis K.", v: "6.5", fv: "7.5" }],
        bench: [
          { r: "P", name: "Carnesecchi", v: "7", fv: "5" }, { r: "P", name: "Sportiello", v: "-", fv: "-" }, { r: "D", name: "Molina N.", v: "6", fv: "6" },
          { r: "D", name: "Holm", v: "6", fv: "5.5" }, { r: "A", name: "Bowie", v: "7", fv: "7" }, { r: "D", name: "Hien", v: "-", fv: "-" },
          { r: "D", name: "Scalvini", v: "5.5", fv: "5.5" }, { r: "C", name: "Isaksen", v: "5.5", fv: "5" }, { r: "C", name: "Orsolini", v: "-", fv: "-" },
          { r: "A", name: "Boga", v: "5.5", fv: "5.5" }, { r: "A", name: "Bobcek", v: "-", fv: "-" }, { r: "A", name: "Ghedjemis", v: "6", fv: "6" }
        ]
      }
    },
    {
      home: "VANNACHESTER CITY", away: "TOTORÍINO", score: "4 - 2", homeFanta: "85", awayFanta: "75",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Muric", v: "5.5", fv: "3.5" }],
        dif: [{ name: "Hermoso", v: "7", fv: "10 ⚽" }, { name: "Bremer", v: "6", fv: "6" }, { name: "Vasquez", v: "5", fv: "5" }, { name: "Di Lorenzo", v: "6", fv: "7" }],
        cen: [{ name: "Mora", v: "6", fv: "6" }, { name: "Paz N.", v: "7", fv: "10 ⚽" }, { name: "De Bruyne", v: "6", fv: "6" }],
        att: [{ name: "Tourè E.", v: "6", fv: "6" }, { name: "Hojlund", v: "7", fv: "10 ⚽" }, { name: "Diao", v: "7.5", fv: "13.5 ⚽⚽" }],
        bench: [
          { r: "P", name: "Vicario", v: "6", fv: "5" }, { r: "P", name: "De Gea", v: "6", fv: "4" }, { r: "D", name: "Lucumi", v: "6.5", fv: "6.5" },
          { r: "D", name: "Pavard", v: "-", fv: "-" }, { r: "D", name: "Buongiorno", v: "-", fv: "-" }, { r: "D", name: "Mina", v: "-", fv: "-" },
          { r: "C", name: "Chukwueze", v: "6.5", fv: "7.5" }, { r: "C", name: "Lobotka", v: "6.5", fv: "6.5" }, { r: "C", name: "Ferguson", v: "6", fv: "6" },
          { r: "A", name: "Raspadori", v: "-", fv: "-" }, { r: "A", name: "Santos A.", v: "6", fv: "6" }, { r: "C", name: "Fagioli", v: "5.5", fv: "5.5" }
        ]
      },
      away11: {
        modulo: "4-4-2",
        por: [{ name: "Maignan", v: "6", fv: "5" }],
        dif: [{ name: "Rrahmani", v: "5.5", fv: "5.5" }, { name: "Pavlovic", v: "6", fv: "6" }, { name: "Celik", v: "5.5", fv: "5.5" }, { name: "Dodò", v: "-", fv: "-" }],
        cen: [{ name: "Zaccagni", v: "6.5", fv: "7.5" }, { name: "Calò", v: "6.5", fv: "6.5" }, { name: "Diouf", v: "6", fv: "6" }, { name: "Barella", v: "5.5", fv: "5.5" }],
        att: [{ name: "Colombo", v: "6.5", fv: "7.5" }, { name: "Martinez L.(C)", v: "7.5", fv: "13 ⚽⚽" }],
        bench: [
          { r: "P", name: "Mandas", v: "6.5", fv: "5.5" }, { r: "D", name: "Zappacosta", v: "5.5", fv: "5.5" }, { r: "D", name: "Jimenez A.", v: "-", fv: "-" },
          { r: "D", name: "Gaspar K.", v: "5", fv: "4.5" }, { r: "C", name: "Conceicao", v: "6.5", fv: "6.5" }, { r: "C", name: "Saelemaekers", v: "5.5", fv: "5.5" },
          { r: "C", name: "Mastantuono", v: "5.5", fv: "5.5" }, { r: "C", name: "Liberali", v: "SV", fv: "SV" }, { r: "A", name: "Adams C.", v: "7", fv: "10 ⚽" },
          { r: "A", name: "Esposito Se.", v: "-", fv: "-" }, { r: "D", name: "Spence", v: "-", fv: "-" }, { r: "A", name: "Kevin Carlos", v: "-", fv: "-" }
        ]
      }
    },
    {
      home: "YOUNG GIRLS", away: "BORUSSIA PDORTMUND", score: "3 - 1", homeFanta: "80", awayFanta: "70.5",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Svilar", v: "6", fv: "5" }],
        dif: [{ name: "Valeri", v: "6.5", fv: "6.5" }, { name: "Mancini", v: "5", fv: "5" }, { name: "Bastoni", v: "5.5", fv: "5.5" }, { name: "Akanji", v: "6.5", fv: "7.5" }],
        cen: [{ name: "Frattesi", v: "7", fv: "10 ⚽" }, { name: "Modric", v: "6", fv: "6" }, { name: "Cristante", v: "6", fv: "6" }],
        att: [{ name: "Raimondo", v: "7.5", fv: "13.5 ⚽⚽" }, { name: "Krstovic", v: "5", fv: "5" }, { name: "Dybala (C)", v: "7", fv: "8" }],
        bench: [
          { r: "A", name: "Berardi", v: "6.5", fv: "6.5" }, { r: "C", name: "Baldanzi", v: "6", fv: "6" }, { r: "A", name: "Yeboah J.", v: "7", fv: "10 ⚽" },
          { r: "C", name: "Politano", v: "6.5", fv: "9.5 ⚽" }, { r: "C", name: "Rodriguez Je.", v: "-", fv: "-" }, { r: "C", name: "Pulisic", v: "-", fv: "-" },
          { r: "D", name: "Kossounou", v: "5.5", fv: "5.5" }, { r: "A", name: "Scamacca", v: "6", fv: "6" }, { r: "C", name: "Rowe", v: "-", fv: "-" },
          { r: "D", name: "Tiago Gabriel", v: "5", fv: "5" }, { r: "P", name: "Daffara", v: "-", fv: "-" }, { r: "D", name: "N'Dicka", v: "5.5", fv: "5.5" }
        ]
      },
      away11: {
        modulo: "3-4-3",
        por: [{ name: "Butez", v: "6", fv: "5" }],
        dif: [{ name: "Delprato", v: "6", fv: "6" }, { name: "Solet", v: "6", fv: "6" }, { name: "Couto", v: "7", fv: "8" }],
        cen: [{ name: "Jones C.", v: "6", fv: "6" }, { name: "Vlasic", v: "5.5", fv: "5.5" }, { name: "Zielinski (C)", v: "6.5", fv: "6.5" }, { name: "Bernardeschi", v: "6", fv: "6" }],
        att: [{ name: "Pellegrino M.", v: "6.5", fv: "9.5 ⚽" }, { name: "Ramos G.", v: "5", fv: "5" }, { name: "Castro S.", v: "6.5", fv: "6.5" }],
        bench: [
          { r: "D", name: "Bisseck", v: "6.5", fv: "6.5" }, { r: "D", name: "Bartesaghi", v: "-", fv: "-" }, { r: "D", name: "Carlos Augusto", v: "6.5", fv: "7.5" },
          { r: "D", name: "Kristensen T.", v: "-", fv: "-" }, { r: "C", name: "Casadei", v: "-", fv: "-" }, { r: "C", name: "Mandragora", v: "7.5", fv: "10.5 ⚽" },
          { r: "C", name: "McTominay", v: "-", fv: "-" }, { r: "D", name: "Martin", v: "-", fv: "-" }, { r: "A", name: "Laurienté", v: "6.5", fv: "6.5" },
          { r: "A", name: "Simeone", v: "6", fv: "6" }, { r: "P", name: "Stankovic F.", v: "6", fv: "3" }, { r: "C", name: "Moreira", v: "5", fv: "5" }
        ]
      }
    }
  ],
  2: [
    {
      home: "FC ETTANERA", away: "VANNACHESTER CITY", score: "1 - 0", homeFanta: "69.5", awayFanta: "65.5",
      home11: {
        modulo: "5-3-2",
        por: [{ name: "Carnesecchi", v: "6.5", fv: "4.5" }],
        dif: [
          { name: "Scalvini", v: "5.5", fv: "5.5" }, { name: "Valdepenas", v: "-", fv: "-" },
          { name: "Dragusin", v: "6.5", fv: "6.5" }, { name: "Chalobah T.", v: "-", fv: "-" },
          { name: "Wesley", v: "-", fv: "-" }
        ],
        cen: [{ name: "Atta", v: "6.5", fv: "6.5" }, { name: "Ekkelenkamp", v: "6.5", fv: "9.5 ⚽" }, { name: "Baturina (C)", v: "6", fv: "6" }],
        att: [{ name: "Davis K.", v: "6.5", fv: "7" }, { name: "Bowie", v: "7", fv: "10 ⚽" }],
        bench: [
          { r: "P", name: "Skorupski", v: "-", fv: "-" }, { r: "P", name: "Sportiello", v: "-", fv: "-" },
          { r: "C", name: "Isaksen", v: "5.5", fv: "5.5" }, { r: "C", name: "Alajbegovic", v: "6", fv: "6" },
          { r: "D", name: "Molina N.", v: "6", fv: "6 (Sub)" }, { r: "D", name: "Holm", v: "6", fv: "6 (Sub)" },
          { r: "D", name: "Hien", v: "-", fv: "-" }, { r: "C", name: "Bernabè", v: "6", fv: "6" },
          { r: "C", name: "Orsolini", v: "-", fv: "-" }, { r: "A", name: "Bobcek", v: "6", fv: "6" },
          { r: "A", name: "Boga", v: "-", fv: "-" }, { r: "A", name: "Ghedjemis", v: "6.5", fv: "6.5" }
        ]
      },
      away11: {
        modulo: "4-3-3",
        por: [{ name: "Vicario", v: "6", fv: "3" }],
        dif: [{ name: "Hermoso", v: "6", fv: "5.5" }, { name: "Lucumi", v: "6", fv: "5.5" }, { name: "Bremer", v: "5", fv: "5" }, { name: "Di Lorenzo", v: "6", fv: "6" }],
        cen: [{ name: "Mora", v: "6", fv: "6" }, { name: "Paz N.", v: "6.5", fv: "7.5" }, { name: "Fagioli", v: "7", fv: "8" }],
        att: [{ name: "Raspadori (C)", v: "6", fv: "6" }, { name: "Hojlund", v: "5.5", fv: "5.5" }, { name: "Diao", v: "6.5", fv: "5.5" }],
        bench: [
          { r: "P", name: "De Gea", v: "6", fv: "4" }, { r: "P", name: "Muric", v: "5.5", fv: "3.5" },
          { r: "D", name: "Vasquez", v: "6", fv: "8" }, { r: "D", name: "Pavard", v: "5.5", fv: "5.5" },
          { r: "D", name: "Mina", v: "-", fv: "-" }, { r: "D", name: "Buongiorno", v: "-", fv: "-" },
          { r: "C", name: "Chukwueze", v: "6", fv: "6" }, { r: "C", name: "De Bruyne", v: "6.5", fv: "6.5" },
          { r: "C", name: "Ferguson", v: "5.5", fv: "6.5" }, { r: "C", name: "Lobotka", v: "7.5", fv: "10.5 ⚽" },
          { r: "A", name: "Tourè E.", v: "5.5", fv: "5.5" }, { r: "A", name: "Santos A.", v: "-", fv: "-" }
        ]
      }
    },
    {
      home: "TOTORÍINO", away: "FC SCROTONE", score: "2 - 0", homeFanta: "73.5", awayFanta: "65.5",
      home11: {
        modulo: "4-4-2",
        por: [{ name: "Maignan", v: "6.5", fv: "4.5" }],
        dif: [{ name: "Rrahmani", v: "6.5", fv: "6.5" }, { name: "Pavlovic", v: "5.5", fv: "5" }, { name: "Celik", v: "5.5", fv: "5.5" }, { name: "Gaspar K.", v: "-", fv: "-" }],
        cen: [{ name: "Calò", v: "6.5", fv: "6.5" }, { name: "Conceicao", v: "5.5", fv: "5.5" }, { name: "Diouf", v: "6.5", fv: "7.5" }, { name: "Barella (C)", v: "7.5", fv: "10.5 ⚽" }],
        att: [{ name: "Adams C.", v: "-", fv: "-" }, { name: "Martinez L.", v: "-", fv: "-" }],
        bench: [
          { r: "P", name: "Mandas", v: "6.5", fv: "4.5" }, { r: "D", name: "Dodò", v: "-", fv: "-" },
          { r: "D", name: "Jimenez A.", v: "6.5", fv: "7.5 (Sub)" }, { r: "D", name: "Zappacosta", v: "-", fv: "-" },
          { r: "C", name: "Mastantuono", v: "8.5", fv: "17.5 ⚽⚽⚽" }, { r: "C", name: "Saelemaekers", v: "-", fv: "-" },
          { r: "C", name: "Zaccagni", v: "6.5", fv: "7" }, { r: "C", name: "Liberali", v: "-", fv: "-" },
          { r: "A", name: "Colombo", v: "5", fv: "2 (Sub)" }, { r: "A", name: "Esposito Se.", v: "7.5", fv: "10.5 ⚽" },
          { r: "D", name: "Spence", v: "-", fv: "-" }, { r: "A", name: "Kevin Carlos", v: "SV", fv: "SV" }
        ]
      },
      away11: {
        modulo: "4-3-3",
        por: [{ name: "Meret", v: "-", fv: "-" }],
        dif: [{ name: "Zortea", v: "-", fv: "-" }, { name: "Miranda J.", v: "5.5", fv: "5.5" }, { name: "Ramon", v: "7", fv: "10 ⚽" }, { name: "Bellanova", v: "5.5", fv: "5.5" }],
        cen: [{ name: "Zambo Anguissa", v: "-", fv: "-" }, { name: "Samardzic", v: "5", fv: "5" }, { name: "Cissè A.", v: "5.5", fv: "5.5" }],
        att: [{ name: "Kean (C)", v: "5.5", fv: "5.5" }, { name: "Thuram", v: "7.5", fv: "11.5 ⚽" }, { name: "Douvikas", v: "6", fv: "6" }],
        bench: [
          { r: "P", name: "Provedel", v: "-", fv: "-" }, { r: "D", name: "Badiashile", v: "-", fv: "-" },
          { r: "D", name: "Gabbia", v: "-", fv: "-" }, { r: "C", name: "Caqueret", v: "6", fv: "5.5 (Sub)" },
          { r: "C", name: "Gudmundsson A.", v: "6", fv: "6" }, { r: "C", name: "Ricci S.", v: "SV", fv: "SV" },
          { r: "C", name: "Thorstvedt", v: "5.5", fv: "5.5" }, { r: "A", name: "De Ketelaere", v: "5", fv: "5" },
          { r: "A", name: "Maldini", v: "7", fv: "10 ⚽" }, { r: "A", name: "Pinamonti", v: "5.5", fv: "5.5" },
          { r: "D", name: "Bernasconi", v: "6", fv: "6 (Sub)" }, { r: "D", name: "Tavares N.", v: "6", fv: "6" }
        ]
      }
    },
    {
      home: "NDICKAZZATE", away: "YOUNG GIRLS", score: "2 - 1", homeFanta: "73", awayFanta: "68",
      home11: {
        modulo: "4-4-2",
        por: [{ name: "Bijlow", v: "6.5", fv: "5.5" }],
        dif: [{ name: "Spinazzola", v: "6.5", fv: "6.5" }, { name: "Ostigard", v: "6", fv: "6" }, { name: "Gila", v: "5.5", fv: "5" }, { name: "Vojvoda", v: "5.5", fv: "5.5" }],
        cen: [{ name: "Gonzalez N.", v: "6.5", fv: "6.5" }, { name: "Da Cunha", v: "6.5", fv: "6.5" }, { name: "Vergara", v: "6", fv: "6" }, { name: "Rabiot", v: "6.5", fv: "7.5" }],
        att: [{ name: "Soulè", v: "6", fv: "6" }, { name: "Malen (C)", v: "7", fv: "10 ⚽" }],
        bench: [
          { r: "P", name: "Stolz", v: "-", fv: "-" }, { r: "D", name: "Stones", v: "5.5", fv: "5.5" },
          { r: "D", name: "Halhal", v: "-", fv: "-" }, { r: "D", name: "Cambiaso", v: "-", fv: "-" },
          { r: "C", name: "Perrone", v: "6.5", fv: "6.5" }, { r: "C", name: "Ederson D.S.", v: "5.5", fv: "5.5" },
          { r: "C", name: "Taylor K.", v: "6", fv: "6" }, { r: "C", name: "Colpani", v: "5.5", fv: "5.5" },
          { r: "A", name: "Piccoli", v: "5.5", fv: "5.5" }, { r: "A", name: "Dovbyk", v: "-", fv: "-" },
          { r: "A", name: "Cutrone", v: "6", fv: "6" }, { r: "A", name: "Dia", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "3-4-3",
        por: [{ name: "Svilar", v: "6.5", fv: "7.5 🧤" }],
        dif: [{ name: "Valeri", v: "6", fv: "6" }, { name: "Mancini", v: "7", fv: "7" }, { name: "Bastoni", v: "6.5", fv: "6.5" }],
        cen: [{ name: "Frattesi", v: "6", fv: "6" }, { name: "Modric", v: "5.5", fv: "5.5" }, { name: "Rowe", v: "5.5", fv: "5.5" }, { name: "Politano", v: "5.5", fv: "5.5" }],
        att: [{ name: "Raimondo", v: "6", fv: "6" }, { name: "Yeboah J.", v: "5.5", fv: "5.5" }, { name: "Dybala (C)", v: "6.5", fv: "6.5" }],
        bench: [
          { r: "A", name: "Berardi", v: "5.5", fv: "5.5" }, { r: "C", name: "Baldanzi", v: "6", fv: "6" },
          { r: "C", name: "Cristante", v: "6", fv: "6" }, { r: "D", name: "Akanji", v: "5.5", fv: "5.5" },
          { r: "C", name: "Rodriguez Je.", v: "6", fv: "6" }, { r: "C", name: "Pulisic", v: "6.5", fv: "7" },
          { r: "D", name: "Kossounou", v: "5", fv: "5" }, { r: "A", name: "Scamacca", v: "7", fv: "10 ⚽" },
          { r: "A", name: "Krstovic", v: "5.5", fv: "5.5" }, { r: "D", name: "Tiago Gabriel", v: "7", fv: "10 ⚽" },
          { r: "P", name: "Daffara", v: "-", fv: "-" }, { r: "D", name: "N'Dicka", v: "-", fv: "-" }
        ]
      }
    },
    {
      home: "BORUSSIA PDORTMUND", away: "JAGERBOMBERAS", score: "2 - 1", homeFanta: "74.5", awayFanta: "70",
      home11: {
        modulo: "3-4-3",
        por: [{ name: "Butez", v: "-", fv: "-" }],
        dif: [{ name: "Kristensen T.", v: "-", fv: "-" }, { name: "Bisseck", v: "-", fv: "-" }, { name: "Couto", v: "6", fv: "6" }],
        cen: [{ name: "Jones C.", v: "6.5", fv: "6.5" }, { name: "Vlasic", v: "5.5", fv: "5.5" }, { name: "Zielinski (C)", v: "7", fv: "8" }, { name: "Bernardeschi", v: "6", fv: "6" }],
        att: [{ name: "Pellegrino M.", v: "7", fv: "10 ⚽" }, { name: "Ramos G.", v: "5.5", fv: "5.5" }, { name: "Laurienté", v: "6.5", fv: "7.5" }],
        bench: [
          { r: "D", name: "Carlos Augusto", v: "7.5", fv: "10.5 ⚽ (Sub)" }, { r: "D", name: "Solet", v: "-", fv: "-" },
          { r: "D", name: "Bartesaghi", v: "-", fv: "-" }, { r: "D", name: "Delprato", v: "6", fv: "6 (Sub)" },
          { r: "D", name: "Martin", v: "-", fv: "-" }, { r: "C", name: "Mandragora", v: "6.5", fv: "6.5" },
          { r: "C", name: "Casadei", v: "-", fv: "-" }, { r: "C", name: "Moreira", v: "8", fv: "14 ⚽⚽" },
          { r: "A", name: "Castro S.", v: "5.5", fv: "5.5" }, { r: "A", name: "Simeone", v: "5.5", fv: "5.5" },
          { r: "C", name: "Varela G.", v: "6", fv: "6" }, { r: "P", name: "Stankovic F.", v: "6", fv: "2 (Sub)" }
        ]
      },
      away11: {
        modulo: "3-4-3",
        por: [{ name: "Martinez Jo.", v: "5", fv: "2" }],
        dif: [{ name: "Valle", v: "-", fv: "-" }, { name: "Kempf", v: "6", fv: "6" }, { name: "Kalulu", v: "5", fv: "5" }],
        cen: [{ name: "Adzic", v: "7", fv: "10 ⚽" }, { name: "Konè M.", v: "6", fv: "6" }, { name: "Calhanoglu", v: "-", fv: "-" }, { name: "Douglas Luiz", v: "4.5", fv: "4" }],
        att: [{ name: "Esposito F.P.", v: "7", fv: "10 ⚽" }, { name: "Kolo Muani", v: "5", fv: "6" }, { name: "Adams A.", v: "6.5", fv: "9.5" }],
        bench: [
          { r: "P", name: "Falcone", v: "5.5", fv: "3.5" }, { r: "P", name: "Caprile", v: "6.5", fv: "5.5" },
          { r: "D", name: "Obert", v: "6", fv: "6 (Sub)" }, { r: "D", name: "Gallo", v: "6.5", fv: "6.5" },
          { r: "D", name: "Kelly L.", v: "5", fv: "5" }, { r: "D", name: "Marusic", v: "-", fv: "-" },
          { r: "C", name: "Odgaard", v: "5.5", fv: "5.5 (Sub)" }, { r: "D", name: "Dimarco", v: "6", fv: "6" },
          { r: "C", name: "Loftus-Cheek", v: "5.5", fv: "5.5" }, { r: "A", name: "Bonny", v: "7", fv: "10 ⚽" },
          { r: "A", name: "Vitinha O.", v: "6", fv: "6" }, { r: "A", name: "Zapata D.", v: "5.5", fv: "5.5" }
        ]
      }
    }
  ],
  3: [
    {
      home: "NDICKAZZATE", away: "BORUSSIA PDORTMUND", score: "0 - 1", homeFanta: "61.5", awayFanta: "67.5",
      home11: {
        modulo: "4-4-2",
        por: [{ name: "Okoye", v: "6", fv: "5" }],
        dif: [
          { name: "Spinazzola", v: "-", fv: "-" },
          { name: "Ostigard", v: "5", fv: "5" },
          { name: "Gila", v: "6.5", fv: "6.5" },
          { name: "Vojvoda", v: "5.5", fv: "5.5" }
        ],
        cen: [
          { name: "Rabiot", v: "7", fv: "10 ⚽" },
          { name: "Da Cunha", v: "5.5", fv: "5.5" },
          { name: "Taylor K.", v: "6.5", fv: "6.5" },
          { name: "Perrone", v: "6", fv: "6" }
        ],
        att: [
          { name: "Piccoli", v: "5.5", fv: "5.5" },
          { name: "Malen (C)", v: "6", fv: "6" }
        ],
        bench: [
          { r: "P", name: "Bijlow", v: "6", fv: "4" }, { r: "D", name: "Stones", v: "-", fv: "-" },
          { r: "D", name: "Halhal", v: "-", fv: "-" }, { r: "D", name: "Cambiaso", v: "-", fv: "-" },
          { r: "C", name: "Ederson D.S.", v: "5.5", fv: "5.5" }, { r: "C", name: "Vergara", v: "-", fv: "-" },
          { r: "C", name: "Gonzalez N.", v: "6", fv: "6" }, { r: "C", name: "Colpani", v: "-", fv: "-" },
          { r: "A", name: "Soulè", v: "6.5", fv: "6.5" }, { r: "A", name: "Cutrone", v: "5.5", fv: "5.5" },
          { r: "A", name: "Dovbyk", v: "-", fv: "-" }, { r: "A", name: "Dia", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "3-4-3",
        por: [{ name: "Butez", v: "6", fv: "4" }],
        dif: [
          { name: "Carlos Augusto", v: "6.5", fv: "6.5" },
          { name: "Bisseck", v: "5", fv: "5" },
          { name: "Couto", v: "5.5", fv: "5 🟨" }
        ],
        cen: [
          { name: "Vlasic", v: "5.5", fv: "5.5" },
          { name: "Moreira", v: "7", fv: "10 ⚽" },
          { name: "Zielinski", v: "5.5", fv: "5.5" },
          { name: "Jones C.", v: "5.5", fv: "5.5" }
        ],
        att: [
          { name: "Pellegrino M.", v: "5.5", fv: "5.5" },
          { name: "Laurientè", v: "6", fv: "6" },
          { name: "Ramos G. (C)", v: "7", fv: "8" }
        ],
        bench: [
          { r: "D", name: "Solet", v: "-", fv: "-" }, { r: "D", name: "Bartesaghi", v: "SV", fv: "SV" },
          { r: "D", name: "Delprato", v: "6", fv: "5.5 🟨" }, { r: "C", name: "Bernardeschi", v: "7", fv: "10 ⚽" },
          { r: "C", name: "Mandragora", v: "6", fv: "7" }, { r: "C", name: "Casadei", v: "-", fv: "-" },
          { r: "A", name: "Simeone", v: "5.5", fv: "5.5" }, { r: "A", name: "Castro S.", v: "-", fv: "-" },
          { r: "C", name: "Varela G.", v: "7.5", fv: "14 ⚽" }, { r: "P", name: "Stankovic F.", v: "6", fv: "4" },
          { r: "D", name: "Kristensen T.", v: "5.5", fv: "5 🟨" }, { r: "D", name: "Martin", v: "-", fv: "-" }
        ]
      }
    },
    {
      home: "VANNACHESTER CITY", away: "JAGERBOMBERAS", score: "1 - 2", homeFanta: "68.5", awayFanta: "74",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Muric", v: "4.5", fv: "2.5" }],
        dif: [
          { name: "Di Lorenzo", v: "6", fv: "6" },
          { name: "Hermoso", v: "5.5", fv: "5.5" },
          { name: "Bremer", v: "7", fv: "11 ⚽" },
          { name: "Lucumì", v: "6.5", fv: "6.5" }
        ],
        cen: [
          { name: "Lobotka", v: "6", fv: "6" },
          { name: "Paz N.", v: "6", fv: "6" },
          { name: "Ferguson", v: "6", fv: "6" }
        ],
        att: [
          { name: "Diao", v: "5.5", fv: "5 🟨" },
          { name: "Hojlund", v: "5.5", fv: "5.5" },
          { name: "Tourè E.", v: "6.5", fv: "7.5" }
        ],
        bench: [
          { r: "P", name: "Vicario", v: "6.5", fv: "7.5 🧤" }, { r: "P", name: "De Gea", v: "7", fv: "5.5 🟨" },
          { r: "D", name: "Mina", v: "7", fv: "7" }, { r: "D", name: "Pavard", v: "-", fv: "-" },
          { r: "C", name: "Chukwueze", v: "6", fv: "6" }, { r: "C", name: "De Bruyne", v: "5.5", fv: "5.5" },
          { r: "C", name: "Fagioli", v: "6", fv: "6" }, { r: "C", name: "Mora", v: "-", fv: "-" },
          { r: "A", name: "Raspadori", v: "5.5", fv: "5.5" }, { r: "D", name: "Buongiorno", v: "-", fv: "-" },
          { r: "A", name: "Ekhator", v: "-", fv: "-" }, { r: "C", name: "Thuram K.", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "4-3-3",
        por: [{ name: "Caprile", v: "7", fv: "8 🧤" }],
        dif: [
          { name: "Obert", v: "6", fv: "6" },
          { name: "Gallo", v: "5.5", fv: "5.5" },
          { name: "Kalulu", v: "6", fv: "6" },
          { name: "Dimarco (C)", v: "5.5", fv: "5.5" }
        ],
        cen: [
          { name: "Konè M.", v: "8", fv: "14 ⚽⚽" },
          { name: "McKennie", v: "6.5", fv: "6.5" },
          { name: "Adzic", v: "7", fv: "10 ⚽" }
        ],
        att: [
          { name: "Esposito F.P.", v: "SV", fv: "SV" },
          { name: "Kolo Muani", v: "7", fv: "7" },
          { name: "Adams A.", v: "5", fv: "5" }
        ],
        bench: [
          { r: "P", name: "Martinez Jo.", v: "6.5", fv: "4.5" }, { r: "P", name: "Falcone", v: "6", fv: "3" },
          { r: "D", name: "Kelly L.", v: "SV", fv: "SV" }, { r: "D", name: "Kempf", v: "-", fv: "-" },
          { r: "D", name: "Valle", v: "5", fv: "5" }, { r: "D", name: "Marusic", v: "-", fv: "-" },
          { r: "C", name: "Douglas Luiz", v: "6", fv: "6" }, { r: "C", name: "Odgaard", v: "5.5", fv: "5.5" },
          { r: "C", name: "Loftus-Cheek", v: "5.5", fv: "5.5" }, { r: "A", name: "Bonny", v: "SV", fv: "SV" },
          { r: "A", name: "Vitinha O.", v: "SV", fv: "SV" }, { r: "A", name: "Zapata D.", v: "-", fv: "-" }
        ]
      }
    },
    {
      home: "FC SCROTONE", away: "FC ETTANERA", score: "0 - 0", homeFanta: "60.5", awayFanta: "65.5",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Paleari", v: "-", fv: "-" }],
        dif: [
          { name: "Zortea", v: "6", fv: "6" },
          { name: "Miranda J.", v: "6.5", fv: "6.5" },
          { name: "Ramon", v: "5.5", fv: "5.5" },
          { name: "Bellanova", v: "6", fv: "6" }
        ],
        cen: [
          { name: "Zambo Anguissa", v: "SV", fv: "SV" },
          { name: "Samardzic", v: "6", fv: "6" },
          { name: "Cissè A.", v: "-", fv: "-" }
        ],
        att: [
          { name: "Kean (C)", v: "6", fv: "6" },
          { name: "Thuram", v: "6.5", fv: "7.5" },
          { name: "Douvikas", v: "6", fv: "6" }
        ],
        bench: [
          { r: "P", name: "Provedel", v: "-", fv: "-" }, { r: "D", name: "Badiashile", v: "-", fv: "-" },
          { r: "D", name: "Gabbia", v: "-", fv: "-" }, { r: "C", name: "Caqueret", v: "-", fv: "-" },
          { r: "C", name: "Gudmundsson A.", v: "SV", fv: "SV" }, { r: "C", name: "Ricci S.", v: "5.5", fv: "5.5 (Sub)" },
          { r: "C", name: "Thorstvedt", v: "5.5", fv: "5.5 (Sub)" }, { r: "A", name: "De Ketelaere", v: "6", fv: "6" },
          { r: "A", name: "Maldini", v: "7", fv: "11 ⚽" }, { r: "A", name: "Pinamonti", v: "SV", fv: "SV" },
          { r: "D", name: "Bernasconi", v: "5.5", fv: "5.5" }, { r: "D", name: "Tavares N.", v: "6.5", fv: "7.5" }
        ]
      },
      away11: {
        modulo: "4-4-2",
        por: [{ name: "Carnesecchi", v: "6.5", fv: "4.5" }],
        dif: [
          { name: "Chalobah T.", v: "5.5", fv: "5.5" },
          { name: "Dragusin", v: "6.5", fv: "6.5" },
          { name: "Wesley", v: "6.5", fv: "6.5" },
          { name: "Scalvini", v: "5", fv: "5" }
        ],
        cen: [
          { name: "Atta", v: "5.5", fv: "5.5" },
          { name: "Ekkelenkamp", v: "6", fv: "6" },
          { name: "Baturina (C)", v: "5.5", fv: "5.5" },
          { name: "Bernabè", v: "-", fv: "-" }
        ],
        att: [
          { name: "Davis K.", v: "6", fv: "6" },
          { name: "Ghedjemis", v: "7", fv: "7" }
        ],
        bench: [
          { r: "P", name: "Skorupski", v: "5", fv: "4" }, { r: "P", name: "Sportiello", v: "-", fv: "-" },
          { r: "D", name: "Molina N.", v: "6.5", fv: "7.5" }, { r: "D", name: "Holm", v: "SV", fv: "SV" },
          { r: "C", name: "Orsolini", v: "6", fv: "6 (Sub)" }, { r: "C", name: "Zaniolo", v: "5.5", fv: "5 🟨" },
          { r: "C", name: "Alajbegovic", v: "5.5", fv: "5.5" }, { r: "C", name: "Isaksen", v: "SV", fv: "SV" },
          { r: "D", name: "Valdepenas", v: "6", fv: "6" }, { r: "A", name: "Bobcek", v: "-", fv: "-" },
          { r: "A", name: "Bowie", v: "6", fv: "6" }, { r: "A", name: "Boga", v: "-", fv: "-" }
        ]
      }
    },
    {
      home: "YOUNG GIRLS", away: "TOTORÍINO", score: "2 - 0", homeFanta: "73", awayFanta: "0",
      home11: {
        modulo: "3-4-3",
        por: [{ name: "Milinkovic-Savic", v: "7", fv: "6" }],
        dif: [
          { name: "Akanji", v: "6", fv: "5.5 🟨" },
          { name: "Mancini", v: "6", fv: "6" },
          { name: "Bastoni", v: "5.5", fv: "5 🟨" }
        ],
        cen: [
          { name: "Frattesi", v: "6", fv: "6" },
          { name: "Pulisic", v: "7.5", fv: "11.5 ⚽" },
          { name: "Baldanzi", v: "5.5", fv: "5.5" },
          { name: "Politano", v: "6.5", fv: "7.5" }
        ],
        att: [
          { name: "Scamacca", v: "5.5", fv: "5.5" },
          { name: "Berardi", v: "5.5", fv: "5.5" },
          { name: "Dybala (C)", v: "7", fv: "7" }
        ],
        bench: [
          { r: "A", name: "Raimondo", v: "6", fv: "5.5 🟨" }, { r: "D", name: "Valeri", v: "6.5", fv: "6.5" },
          { r: "C", name: "Rodriguez Je.", v: "6", fv: "6" }, { r: "A", name: "Yeboah J.", v: "4.5", fv: "1.5 🟥" },
          { r: "C", name: "Modric", v: "6.5", fv: "6.5" }, { r: "C", name: "Cristante", v: "6.5", fv: "6.5" },
          { r: "C", name: "Rowe", v: "5.5", fv: "5.5" }, { r: "A", name: "Krstovic", v: "5", fv: "5" },
          { r: "D", name: "Kossounou", v: "-", fv: "-" }, { r: "D", name: "Heggem", v: "5.5", fv: "5.5" },
          { r: "P", name: "Daffara", v: "-", fv: "-" }, { r: "D", name: "N'Dicka", v: "6", fv: "5.5 🟨" }
        ]
      },
      away11: null
    }
  ],
  4: [
    // MATCH 1: BORUSSIA PDORTMUND vs VANNACHESTER CITY (1 - 2)
    {
      home: "BORUSSIA PDORTMUND", away: "VANNACHESTER CITY", score: "1 - 2", homeFanta: "68", awayFanta: "73.5",
      home11: {
        modulo: "3-4-3",
        por: [{ name: "Butez", v: "6", fv: "7 🧤" }],
        dif: [
          { name: "Carlos Augusto", v: "6.5", fv: "6.5" },
          { name: "Bisseck", v: "6", fv: "6" },
          { name: "Couto", v: "6", fv: "6" }
        ],
        cen: [
          { name: "Vlasic", v: "6", fv: "6" },
          { name: "Moreira", v: "6.5", fv: "6.5" },
          { name: "Zielinski", v: "-", fv: "-" },
          { name: "Bernardeschi", v: "SV", fv: "SV" }
        ],
        att: [
          { name: "Pellegrino M.", v: "6", fv: "6" },
          { name: "Laurientè", v: "6.5", fv: "6.5" },
          { name: "Ramos G. (C)", v: "6", fv: "5.5 🟨" }
        ],
        bench: [
          { r: "D", name: "Solet", v: "6", fv: "6" }, { r: "D", name: "Bartesaghi", v: "-", fv: "-" },
          { r: "D", name: "Delprato", v: "5.5", fv: "5.5" }, { r: "C", name: "McTominay", v: "6", fv: "6 (Sub)" },
          { r: "C", name: "Mandragora", v: "6", fv: "6 (Sub)" }, { r: "C", name: "Casadei", v: "-", fv: "-" },
          { r: "A", name: "Varela G.", v: "6", fv: "6" }, { r: "A", name: "Simeone", v: "6", fv: "6" },
          { r: "A", name: "Castro S.", v: "-", fv: "-" }, { r: "P", name: "Stankovic F.", v: "6.5", fv: "3.5" },
          { r: "D", name: "Kristensen T.", v: "6", fv: "6" }, { r: "D", name: "Martin", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "4-3-3",
        por: [{ name: "Vicario", v: "6", fv: "5" }],
        dif: [
          { name: "Di Lorenzo", v: "6.5", fv: "6.5" },
          { name: "Hermoso", v: "6", fv: "6" },
          { name: "Bremer", v: "6", fv: "6" },
          { name: "Lucumi", v: "5.5", fv: "5.5" }
        ],
        cen: [
          { name: "De Bruyne", v: "7.5", fv: "14.5 ⚽⚽" },
          { name: "Paz N. (C)", v: "6", fv: "6" },
          { name: "Chukwueze", v: "5.5", fv: "5.5" }
        ],
        att: [
          { name: "Diao", v: "6", fv: "5.5 🟨" },
          { name: "Hojlund", v: "6.5", fv: "6.5" },
          { name: "Tourè E.", v: "5.5", fv: "5.5" }
        ],
        bench: [
          { r: "P", name: "Muric", v: "6", fv: "5" }, { r: "P", name: "De Gea", v: "5.5", fv: "3.5" },
          { r: "D", name: "Mina", v: "6.5", fv: "6.5" }, { r: "D", name: "Pavard", v: "6", fv: "6" },
          { r: "C", name: "Ferguson", v: "6.5", fv: "6.5" }, { r: "C", name: "Lobotka", v: "6", fv: "6" },
          { r: "C", name: "Fagioli", v: "5.5", fv: "5.5" }, { r: "C", name: "Mora", v: "-", fv: "-" },
          { r: "A", name: "Raspadori", v: "-", fv: "-" }, { r: "D", name: "Buongiorno", v: "-", fv: "-" },
          { r: "A", name: "Ekhator", v: "-", fv: "-" }, { r: "C", name: "Thuram K.", v: "-", fv: "-" }
        ]
      }
    },

    // MATCH 2: TOTORÍINO vs NDICKAZZATE (1 - 0)
    {
      home: "TOTORÍINO", away: "NDICKAZZATE", score: "1 - 0", homeFanta: "66.5", awayFanta: "64.5",
      home11: {
        modulo: "4-4-2",
        por: [{ name: "Maignan", v: "6.5", fv: "5.5" }],
        dif: [
          { name: "Pavlovic", v: "6", fv: "5.5 🟨" },
          { name: "Rrahmani", v: "6.5", fv: "6" },
          { name: "Jimenez A.", v: "6", fv: "6" },
          { name: "Celik", v: "6", fv: "6" }
        ],
        cen: [
          { name: "Zaccagni", v: "6", fv: "6" },
          { name: "Conceicao", v: "5.5", fv: "5.5" },
          { name: "Diouf", v: "6", fv: "6" },
          { name: "Barella", v: "-", fv: "-" }
        ],
        att: [
          { name: "Adams C.", v: "6", fv: "6" },
          { name: "Martinez L. (C)", v: "6", fv: "6" }
        ],
        bench: [
          { r: "P", name: "Mandas", v: "6.5", fv: "5.5" }, { r: "D", name: "Dodò", v: "SV", fv: "SV" },
          { r: "D", name: "Gaspar K.", v: "-", fv: "-" }, { r: "D", name: "Zappacosta", v: "5.5", fv: "5.5" },
          { r: "D", name: "Spence", v: "6", fv: "6" }, { r: "C", name: "Mastantuono", v: "6", fv: "6 (Sub)" },
          { r: "C", name: "Calò", v: "6", fv: "6" }, { r: "C", name: "Saelemaekers", v: "-", fv: "-" },
          { r: "C", name: "Liberali", v: "-", fv: "-" }, { r: "A", name: "Esposito Se.", v: "6.5", fv: "6.5" },
          { r: "A", name: "Colombo", v: "-", fv: "-" }, { r: "A", name: "Kevin Carlos", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "3-5-2",
        por: [{ name: "Okoye", v: "4.5", fv: "2.5" }],
        dif: [
          { name: "Spinazzola", v: "6", fv: "6" },
          { name: "Ostigard", v: "6.5", fv: "6.5" },
          { name: "Gila", v: "6.5", fv: "6.5" }
        ],
        cen: [
          { name: "Rabiot", v: "7", fv: "10 ⚽" },
          { name: "Da Cunha", v: "6.5", fv: "6.5" },
          { name: "Taylor K.", v: "6.5", fv: "6.5" },
          { name: "Ederson D.S.", v: "6", fv: "6" },
          { name: "Gonzalez N.", v: "5.5", fv: "5.5" }
        ],
        att: [
          { name: "Piccoli", v: "6.5", fv: "6.5" },
          { name: "Malen (C)", v: "4.5", fv: "3.5 🟥" }
        ],
        bench: [
          { r: "P", name: "Bijlow", v: "6", fv: "5" }, { r: "D", name: "Vojvoda", v: "5.5", fv: "5.5" },
          { r: "D", name: "Halhal", v: "5", fv: "5" }, { r: "D", name: "Stones", v: "-", fv: "-" },
          { r: "C", name: "Perrone", v: "5.5", fv: "5.5" }, { r: "D", name: "Cambiaso", v: "5.5", fv: "5.5" },
          { r: "C", name: "Colpani", v: "-", fv: "-" }, { r: "C", name: "Vergara", v: "-", fv: "-" },
          { r: "A", name: "Soulè", v: "5.5", fv: "5 🟨" }, { r: "A", name: "Cutrone", v: "-", fv: "-" },
          { r: "A", name: "Dovbyk", v: "-", fv: "-" }, { r: "A", name: "Dia", v: "-", fv: "-" }
        ]
      }
    },

    // MATCH 3: FC ETTANERA vs YOUNG GIRLS (2 - 1)
    {
      home: "FC ETTANERA", away: "YOUNG GIRLS", score: "2 - 1", homeFanta: "73", awayFanta: "69.5",
      home11: {
        modulo: "4-5-1",
        por: [{ name: "Carnesecchi", v: "6", fv: "5" }],
        dif: [
          { name: "Scalvini", v: "6", fv: "6" },
          { name: "Dragusin", v: "5", fv: "5" },
          { name: "Wesley", v: "6", fv: "6" },
          { name: "Molina N.", v: "6", fv: "6" }
        ],
        cen: [
          { name: "Alajbegovic", v: "6.5", fv: "7.5" },
          { name: "Ekkelenkamp", v: "7", fv: "10 ⚽" },
          { name: "Baturina (C)", v: "5.5", fv: "5 🟨" },
          { name: "Atta", v: "-", fv: "-" },
          { name: "Orsolini", v: "7.5", fv: "10.5 ⚽" }
        ],
        att: [
          { name: "Davis K.", v: "6", fv: "6" }
        ],
        bench: [
          { r: "P", name: "Skorupski", v: "-", fv: "-" }, { r: "P", name: "Sportiello", v: "-", fv: "-" },
          { r: "A", name: "Ghedjemis", v: "5.5", fv: "5.5" }, { r: "D", name: "Chalobah T.", v: "6.5", fv: "6.5" },
          { r: "D", name: "Valdepenas", v: "5.5", fv: "5.5" }, { r: "D", name: "Hien", v: "-", fv: "-" },
          { r: "C", name: "Bernabè", v: "5.5", fv: "5.5 (Sub)" }, { r: "C", name: "Isaksen", v: "7", fv: "10 ⚽" },
          { r: "A", name: "Bowie", v: "6", fv: "6" }, { r: "D", name: "Holm", v: "-", fv: "-" },
          { r: "A", name: "Bobcek", v: "5.5", fv: "5.5" }, { r: "A", name: "Boga", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "3-4-3",
        por: [{ name: "Svilar", v: "-", fv: "-" }],
        dif: [
          { name: "Akanji", v: "-", fv: "-" },
          { name: "Mancini", v: "6.5", fv: "6.5" },
          { name: "Bastoni", v: "-", fv: "-" }
        ],
        cen: [
          { name: "Frattesi", v: "6", fv: "6" },
          { name: "Pulisic", v: "5.5", fv: "5.5" },
          { name: "Baldanzi", v: "-", fv: "-" },
          { name: "Politano", v: "SV", fv: "SV" }
        ],
        att: [
          { name: "Krstovic", v: "8", fv: "16 ⚽⚽" },
          { name: "Berardi", v: "5.5", fv: "5 🟨" },
          { name: "Dybala (C)", v: "6", fv: "6" }
        ],
        bench: [
          { r: "P", name: "Milinkovic-Savic", v: "-", fv: "-" }, { r: "D", name: "Tiago Gabriel", v: "5.5", fv: "5.5 (Sub)" },
          { r: "D", name: "Heggem", v: "6", fv: "5.5 🟨 (Sub)" }, { r: "C", name: "Rowe", v: "6", fv: "6 (Sub)" },
          { r: "C", name: "Modric", v: "6.5", fv: "7.5 (Sub)" }, { r: "C", name: "Rodriguez Je.", v: "6", fv: "6" },
          { r: "A", name: "Yeboah J.", v: "6", fv: "6" }, { r: "A", name: "Scamacca", v: "-", fv: "-" },
          { r: "C", name: "Cristante", v: "-", fv: "-" }, { r: "P", name: "Daffara", v: "-", fv: "-" },
          { r: "D", name: "Valeri", v: "5", fv: "5" }, { r: "D", name: "N'Dicka", v: "6", fv: "6" }
        ]
      }
    },

    // MATCH 4: JAGERBOMBERAS vs FC SCROTONE (1 - 3)
    {
      home: "JAGERBOMBERAS", away: "FC SCROTONE", score: "1 - 3", homeFanta: "71", awayFanta: "80",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Caprile", v: "7", fv: "7" }],
        dif: [
          { name: "Obert", v: "5.5", fv: "5.5" },
          { name: "Gallo", v: "5.5", fv: "5.5" },
          { name: "Kalulu", v: "6", fv: "6" },
          { name: "Dimarco (C)", v: "6.5", fv: "6.5" }
        ],
        cen: [
          { name: "Konè M.", v: "6", fv: "5.5 🟨" },
          { name: "McKennie", v: "5.5", fv: "5 🟨" },
          { name: "Adzic", v: "6", fv: "6" }
        ],
        att: [
          { name: "Esposito F.P.", v: "7", fv: "7" },
          { name: "Kolo Muani", v: "6", fv: "9 ⚽" },
          { name: "Adams A.", v: "5.5", fv: "5.5" }
        ],
        bench: [
          { r: "P", name: "Martinez Jo.", v: "6", fv: "7 🧤" }, { r: "P", name: "Falcone", v: "5.5", fv: "3.5" },
          { r: "D", name: "Kelly L.", v: "-", fv: "-" }, { r: "D", name: "Valle", v: "-", fv: "-" },
          { r: "D", name: "Kempf", v: "SV", fv: "SV" }, { r: "D", name: "Marusic", v: "-", fv: "-" },
          { r: "C", name: "Douglas Luiz", v: "6", fv: "6" }, { r: "C", name: "Odgaard", v: "-", fv: "-" },
          { r: "C", name: "Loftus-Cheek", v: "-", fv: "-" }, { r: "A", name: "Vitinha O.", v: "5.5", fv: "5 🟨" },
          { r: "A", name: "Bonny", v: "6", fv: "6" }, { r: "A", name: "Zapata D.", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "4-3-3",
        por: [{ name: "Provedel", v: "-", fv: "-" }],
        dif: [
          { name: "Zortea", v: "6", fv: "6" },
          { name: "Miranda J.", v: "6.5", fv: "6.5" },
          { name: "Ramon", v: "7", fv: "8" },
          { name: "Bellanova", v: "7", fv: "7" }
        ],
        cen: [
          { name: "Zambo Anguissa", v: "-", fv: "-" },
          { name: "Samardzic", v: "6", fv: "6" },
          { name: "Ricci S.", v: "-", fv: "-" }
        ],
        att: [
          { name: "Kean (C)", v: "-", fv: "-" },
          { name: "Thuram", v: "7", fv: "10 ⚽" },
          { name: "Douvikas", v: "5.5", fv: "5.5" }
        ],
        bench: [
          { r: "P", name: "Meret", v: "6", fv: "7 🧤 (Sub)" }, { r: "P", name: "Paleari", v: "-", fv: "-" },
          { r: "D", name: "Gabbia", v: "5.5", fv: "5.5" }, { r: "C", name: "Caqueret", v: "6", fv: "6 (Sub)" },
          { r: "C", name: "Gudmundsson A.", v: "-", fv: "-" }, { r: "C", name: "Cissè A.", v: "SV", fv: "SV" },
          { r: "C", name: "Thorstvedt", v: "5.5", fv: "5 🟨 (Sub)" }, { r: "A", name: "Maldini", v: "7", fv: "10 ⚽ (Sub)" },
          { r: "A", name: "De Ketelaere", v: "6", fv: "6" }, { r: "A", name: "Pinamonti", v: "7", fv: "10 ⚽" },
          { r: "D", name: "Bernasconi", v: "6", fv: "6" }, { r: "D", name: "Tavares N.", v: "7", fv: "10 ⚽" }
        ]
      }
    }
  ],
  5: [
    // MATCH 1: YOUNG GIRLS vs JAGERBOMBERAS (3 - 0)
    {
      home: "YOUNG GIRLS", away: "JAGERBOMBERAS", score: "3 - 0", homeFanta: "82.5", awayFanta: "64.5",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Svilar", v: "-", fv: "-" }],
        dif: [
          { name: "Akanji", v: "6", fv: "6" },
          { name: "Bastoni", v: "6", fv: "6" },
          { name: "Tiago Gabriel", v: "7", fv: "7" },
          { name: "Mancini", v: "-", fv: "-" }
        ],
        cen: [
          { name: "Frattesi", v: "6", fv: "6" },
          { name: "Politano", v: "6", fv: "6" },
          { name: "Pulisic", v: "6.5", fv: "6.5" }
        ],
        att: [
          { name: "Krstovic", v: "6.5", fv: "9.5 ⚽" },
          { name: "Raimondo", v: "8.5", fv: "18.5 ⚽⚽⚽" },
          { name: "Dybala (C)", v: "-", fv: "-" }
        ],
        bench: [
          { r: "P", name: "Milinkovic-Savic", v: "-", fv: "-" },
          { r: "D", name: "Heggem", v: "-", fv: "-" },
          { r: "D", name: "Valeri", v: "5.5", fv: "5.5 (Sub)" },
          { r: "C", name: "Modric", v: "6.5", fv: "6.5" },
          { r: "C", name: "Baldanzi", v: "-", fv: "-" },
          { r: "C", name: "Cristante", v: "-", fv: "-" },
          { r: "C", name: "Rowe", v: "5", fv: "5" },
          { r: "A", name: "Berardi", v: "7", fv: "10 ⚽ (Sub)" },
          { r: "A", name: "Scamacca", v: "6", fv: "6" },
          { r: "A", name: "Yeboah J.", v: "6", fv: "6" },
          { r: "D", name: "Kossounou", v: "-", fv: "-" },
          { r: "D", name: "N'Dicka", v: "6", fv: "6" }
        ]
      },
      away11: {
        modulo: "4-3-3",
        por: [{ name: "Caprile", v: "5.5", fv: "1.5" }],
        dif: [
          { name: "Kempf", v: "6.5", fv: "6.5" },
          { name: "Valle", v: "6.5", fv: "7 🟨" },
          { name: "Kalulu", v: "5.5", fv: "5.5" },
          { name: "Dimarco (C)", v: "6", fv: "6" }
        ],
        cen: [
          { name: "Calhanoglu", v: "6", fv: "6" },
          { name: "McKennie", v: "5.5", fv: "5.5" },
          { name: "Adzic", v: "-", fv: "-" }
        ],
        att: [
          { name: "Esposito F.P.", v: "5.5", fv: "5 🟨" },
          { name: "Kolo Muani", v: "5", fv: "5" },
          { name: "Adams A.", v: "7", fv: "10 ⚽" }
        ],
        bench: [
          { r: "P", name: "Martinez Jo.", v: "6", fv: "5" },
          { r: "P", name: "Falcone", v: "6", fv: "7 🧤" },
          { r: "D", name: "Gallo", v: "7", fv: "8" },
          { r: "D", name: "Obert", v: "4", fv: "4" },
          { r: "D", name: "Marusic", v: "-", fv: "-" },
          { r: "D", name: "Kelly L.", v: "-", fv: "-" },
          { r: "C", name: "Douglas Luiz", v: "5.5", fv: "5.5 (Sub)" },
          { r: "C", name: "Mkhitaryan", v: "6.5", fv: "6.5" },
          { r: "C", name: "Loftus-Cheek", v: "6", fv: "6" },
          { r: "A", name: "Vitinha O.", v: "5.5", fv: "5.5" },
          { r: "A", name: "Bonny", v: "7", fv: "10 ⚽" },
          { r: "A", name: "Zapata D.", v: "SV", fv: "SV" }
        ]
      }
    },

    // MATCH 2: FC SCROTONE vs VANNACHESTER CITY (3 - 0)
    {
      home: "FC SCROTONE", away: "VANNACHESTER CITY", score: "3 - 0", homeFanta: "80.5", awayFanta: "63.5",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Meret", v: "6", fv: "5" }],
        dif: [
          { name: "Tavares N.", v: "7", fv: "8" },
          { name: "Miranda J.", v: "6.5", fv: "7 🟨" },
          { name: "Ramon", v: "7", fv: "6.5 🟨" },
          { name: "Bellanova", v: "6", fv: "7" }
        ],
        cen: [
          { name: "Gudmundsson A.", v: "-", fv: "-" },
          { name: "Samardzic", v: "5.5", fv: "5.5" },
          { name: "Cissè A.", v: "-", fv: "-" }
        ],
        att: [
          { name: "Maldini", v: "5", fv: "5" },
          { name: "Thuram (C)", v: "7", fv: "9.5 ⚽🟨" },
          { name: "Douvikas", v: "7", fv: "10 ⚽" }
        ],
        bench: [
          { r: "P", name: "Provedel", v: "-", fv: "-" },
          { r: "P", name: "Paleari", v: "-", fv: "-" },
          { r: "D", name: "Gabbia", v: "-", fv: "-" },
          { r: "C", name: "Caqueret", v: "6.5", fv: "7.5 (Sub)" },
          { r: "C", name: "Messias", v: "5.5", fv: "5.5 (Sub)" },
          { r: "D", name: "Zortea", v: "5.5", fv: "5.5" },
          { r: "C", name: "Thorstvedt", v: "6.5", fv: "9.5 ⚽" },
          { r: "A", name: "Kean", v: "-", fv: "-" },
          { r: "A", name: "De Ketelaere", v: "5", fv: "5" },
          { r: "A", name: "Pinamonti", v: "6", fv: "7" },
          { r: "D", name: "Bernasconi", v: "5", fv: "5" },
          { r: "C", name: "Zambo Anguissa", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "4-4-2",
        por: [{ name: "Vicario", v: "6", fv: "3" }],
        dif: [
          { name: "Di Lorenzo", v: "5.5", fv: "5.5" },
          { name: "Mina", v: "4", fv: "4" },
          { name: "Bremer", v: "4.5", fv: "4.5" },
          { name: "Hermoso", v: "6", fv: "6" }
        ],
        cen: [
          { name: "De Bruyne", v: "5", fv: "2 🟥" },
          { name: "Paz N. (C)", v: "7.5", fv: "12 ⚽🟨" },
          { name: "Mora", v: "6", fv: "6" },
          { name: "Chukwueze", v: "6", fv: "6" }
        ],
        att: [
          { name: "Santos A.", v: "6.5", fv: "6.5" },
          { name: "Hojlund", v: "6.5", fv: "6.5" }
        ],
        bench: [
          { r: "P", name: "Muric", v: "4", fv: "1" },
          { r: "P", name: "De Gea", v: "5.5", fv: "2.5" },
          { r: "D", name: "Lucumi", v: "5", fv: "5" },
          { r: "D", name: "Vasquez", v: "5.5", fv: "5 🟨" },
          { r: "D", name: "Pavard", v: "-", fv: "-" },
          { r: "C", name: "Lobotka", v: "6", fv: "6" },
          { r: "C", name: "Fagioli", v: "6", fv: "6" },
          { r: "C", name: "Ferguson", v: "5.5", fv: "5.5" },
          { r: "A", name: "Tourè E.", v: "5.5", fv: "5.5" },
          { r: "A", name: "Raspadori", v: "-", fv: "-" },
          { r: "A", name: "Diao", v: "-", fv: "-" },
          { r: "A", name: "Ekhator", v: "-", fv: "-" }
        ]
      }
    },

    // MATCH 3: TOTORÍINO vs BORUSSIA PDORTMUND (1 - 4)
    {
      home: "TOTORÍINO", away: "BORUSSIA PDORTMUND", score: "1 - 4", homeFanta: "68.5", awayFanta: "89",
      home11: {
        modulo: "4-4-2",
        por: [{ name: "Maignan", v: "6.5", fv: "4.5" }],
        dif: [
          { name: "Pavlovic", v: "6", fv: "6" },
          { name: "Rrahmani", v: "5", fv: "5" },
          { name: "Jimenez A.", v: "5.5", fv: "5.5" },
          { name: "Celik", v: "5", fv: "5" }
        ],
        cen: [
          { name: "Zaccagni", v: "6.5", fv: "7 🟨" },
          { name: "Conceicao (C)", v: "5.5", fv: "5.5" },
          { name: "Mastantuono", v: "6", fv: "5.5 🟨" },
          { name: "Barella", v: "6.5", fv: "7.5" }
        ],
        att: [
          { name: "Adams C.", v: "7", fv: "10 ⚽" },
          { name: "Esposito Se.", v: "6.5", fv: "7.5" }
        ],
        bench: [
          { r: "P", name: "Mandas", v: "6", fv: "7 🧤" },
          { r: "D", name: "Dodò", v: "6", fv: "6" },
          { r: "D", name: "Gaspar K.", v: "7.5", fv: "10.5 ⚽" },
          { r: "D", name: "Zappacosta", v: "5.5", fv: "5.5" },
          { r: "D", name: "Spence", v: "-", fv: "-" },
          { r: "C", name: "Diouf", v: "6.5", fv: "6.5" },
          { r: "C", name: "Calò", v: "7.5", fv: "11.5 ⚽" },
          { r: "C", name: "Saelemaekers", v: "-", fv: "-" },
          { r: "C", name: "Liberali", v: "7", fv: "10 ⚽" },
          { r: "A", name: "Martinez L.", v: "-", fv: "-" },
          { r: "A", name: "Colombo", v: "-", fv: "-" },
          { r: "A", name: "Kevin Carlos", v: "5.5", fv: "5.5" }
        ]
      },
      away11: {
        modulo: "4-3-3",
        por: [{ name: "Butez", v: "6.5", fv: "5.5" }],
        dif: [
          { name: "Carlos Augusto", v: "7.5", fv: "12 ⚽🟨" },
          { name: "Bisseck", v: "6", fv: "6" },
          { name: "Couto", v: "-", fv: "-" },
          { name: "Solet", v: "4.5", fv: "4.5" }
        ],
        cen: [
          { name: "McTominay", v: "5.5", fv: "5.5" },
          { name: "Moreira", v: "7", fv: "8" },
          { name: "Zielinski", v: "6.5", fv: "7.5" }
        ],
        att: [
          { name: "Castro S. (C)", v: "7", fv: "10 ⚽" },
          { name: "Laurientè", v: "5.5", fv: "5.5" },
          { name: "Varela G.", v: "8.5", fv: "16.5 ⚽⚽" }
        ],
        bench: [
          { r: "D", name: "Bartesaghi", v: "-", fv: "-" },
          { r: "D", name: "Delprato", v: "5", fv: "5 (Sub)" },
          { r: "C", name: "Vlasic", v: "6.5", fv: "6.5" },
          { r: "C", name: "Mandragora", v: "6", fv: "6" },
          { r: "C", name: "Bernardeschi", v: "6", fv: "5.5 🟨" },
          { r: "C", name: "Casadei", v: "6", fv: "6" },
          { r: "A", name: "Ramos G.", v: "6.5", fv: "6.5" },
          { r: "A", name: "Simeone", v: "8", fv: "15 ⚽⚽" },
          { r: "A", name: "Pellegrino M.", v: "5", fv: "5" },
          { r: "P", name: "Stankovic F.", v: "8", fv: "13 🧤" },
          { r: "D", name: "Kristensen T.", v: "-", fv: "-" },
          { r: "D", name: "Martin", v: "-", fv: "-" }
        ]
      }
    },

    // MATCH 4: NDICKAZZATE vs FC ETTANERA (2 - 0)
    {
      home: "NDICKAZZATE", away: "FC ETTANERA", score: "2 - 0", homeFanta: "72", awayFanta: "55",
      home11: {
        modulo: "4-4-2",
        por: [{ name: "Okoye", v: "6.5", fv: "3.5" }],
        dif: [
          { name: "Spinazzola", v: "5.5", fv: "5.5" },
          { name: "Ostigard", v: "5.5", fv: "5 🟨" },
          { name: "Gila", v: "7", fv: "10 ⚽" },
          { name: "Vojvoda", v: "5", fv: "5" }
        ],
        cen: [
          { name: "Da Cunha", v: "6", fv: "6" },
          { name: "Rabiot", v: "7.5", fv: "12 ⚽🟨" },
          { name: "Taylor K.", v: "6.5", fv: "6 🟨" },
          { name: "Ederson D.S.", v: "5", fv: "4.5 🟨" }
        ],
        att: [
          { name: "Piccoli", v: "6", fv: "6" },
          { name: "Soulè (C)", v: "7", fv: "6.5 🟨" }
        ],
        bench: [
          { r: "P", name: "Bijlow", v: "6", fv: "4" },
          { r: "D", name: "Cambiaso", v: "6", fv: "6" },
          { r: "D", name: "Halhal", v: "6.5", fv: "6.5" },
          { r: "D", name: "Stones", v: "-", fv: "-" },
          { r: "C", name: "Perrone", v: "6", fv: "6" },
          { r: "C", name: "Colpani", v: "6.5", fv: "6.5" },
          { r: "A", name: "Cutrone", v: "SV", fv: "SV" },
          { r: "C", name: "Gonzalez N.", v: "5", fv: "5" },
          { r: "C", name: "Vergara", v: "-", fv: "-" },
          { r: "A", name: "Dovbyk", v: "5.5", fv: "5.5" },
          { r: "A", name: "Malen", v: "-", fv: "-" },
          { r: "A", name: "Dia", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "4-4-2",
        por: [{ name: "Carnesecchi", v: "6.5", fv: "6.5 🧤" }],
        dif: [
          { name: "Dragusin", v: "5", fv: "5" },
          { name: "Wesley", v: "SV", fv: "SV" },
          { name: "Molina N.", v: "-", fv: "-" },
          { name: "Valdepenas", v: "5.5", fv: "5.5" }
        ],
        cen: [
          { name: "Bernabè", v: "6", fv: "6" },
          { name: "Ekkelenkamp", v: "4.5", fv: "4.5" },
          { name: "Baturina (C)", v: "-", fv: "-" },
          { name: "Isaksen", v: "7", fv: "11 ⚽" }
        ],
        att: [
          { name: "Davis K.", v: "5", fv: "5" },
          { name: "Ghedjemis", v: "6.5", fv: "6.5" }
        ],
        bench: [
          { r: "P", name: "Skorupski", v: "6", fv: "3" },
          { r: "P", name: "Sportiello", v: "-", fv: "-" },
          { r: "A", name: "Bowie", v: "5.5", fv: "5 🟨" },
          { r: "D", name: "Scalvini", v: "-", fv: "-" },
          { r: "C", name: "Alajbegovic", v: "6", fv: "6 (Sub)" },
          { r: "D", name: "Hien", v: "-", fv: "-" },
          { r: "C", name: "Atta", v: "-", fv: "-" },
          { r: "D", name: "Chalobah T.", v: "SV", fv: "SV" },
          { r: "C", name: "Orsolini", v: "-", fv: "-" },
          { r: "C", name: "Zaniolo", v: "-", fv: "-" },
          { r: "A", name: "Bobcek", v: "-", fv: "-" },
          { r: "D", name: "Holm", v: "-", fv: "-" }
        ]
      }
    }
  ],
  6: [
    // MATCH 1: JAGERBOMBERAS vs NDICKAZZATE (1 - 3)
    {
      home: "JAGERBOMBERAS", away: "NDICKAZZATE", score: "1 - 3", homeFanta: "69.5", awayFanta: "81",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Martinez Jo.", v: "-", fv: "-" }],
        dif: [
          { name: "Kempf", v: "6.5", fv: "6.5" },
          { name: "Valle", v: "-", fv: "-" },
          { name: "Kalulu", v: "6.5", fv: "6.5" },
          { name: "Dimarco (C)", v: "6", fv: "6" }
        ],
        cen: [
          { name: "Calhanoglu", v: "6", fv: "6" },
          { name: "McKennie", v: "7", fv: "10 ⚽" },
          { name: "Adzic", v: "5.5", fv: "5.5" }
        ],
        att: [
          { name: "Bonny", v: "6", fv: "6" },
          { name: "Kolo Muani", v: "5.5", fv: "5.5" },
          { name: "Adams A.", v: "5.5", fv: "5.5" }
        ],
        bench: [
          { r: "P", name: "Falcone", v: "6", fv: "4" },
          { r: "P", name: "Caprile", v: "6", fv: "4 (Sub)" },
          { r: "D", name: "Gallo", v: "6", fv: "6 (Sub)" },
          { r: "D", name: "Obert", v: "5", fv: "5" },
          { r: "D", name: "Marusic", v: "-", fv: "-" },
          { r: "D", name: "Kelly L.", v: "-", fv: "-" },
          { r: "C", name: "Douglas Luiz", v: "7.5", fv: "12.5 ⚽" },
          { r: "C", name: "Mkhitaryan", v: "5.5", fv: "5.5" },
          { r: "C", name: "Loftus-Cheek", v: "6", fv: "6" },
          { r: "A", name: "Esposito F.P.", v: "5.5", fv: "5.5" },
          { r: "A", name: "Vitinha O.", v: "-", fv: "-" },
          { r: "A", name: "Zapata D.", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "4-4-2",
        por: [{ name: "Bijlow", v: "7", fv: "8 🧤" }],
        dif: [
          { name: "Cambiaso", v: "5.5", fv: "5.5" },
          { name: "Ostigard", v: "6.5", fv: "6.5" },
          { name: "Gila", v: "-", fv: "-" },
          { name: "Halhal", v: "6", fv: "6" }
        ],
        cen: [
          { name: "Da Cunha", v: "6", fv: "6" },
          { name: "Rabiot", v: "-", fv: "-" },
          { name: "Taylor K.", v: "7", fv: "11 ⚽" },
          { name: "Perrone", v: "6.5", fv: "6.5" }
        ],
        att: [
          { name: "Soulè", v: "7", fv: "10 ⚽" },
          { name: "Malen", v: "5.5", fv: "6.5" }
        ],
        bench: [
          { r: "P", name: "Stolz", v: "-", fv: "-" },
          { r: "D", name: "Vojvoda", v: "5.5", fv: "5.5 (Sub)" },
          { r: "D", name: "Spinazzola", v: "6.5", fv: "6.5" },
          { r: "D", name: "Stones", v: "-", fv: "-" },
          { r: "C", name: "Gonzalez N.", v: "-", fv: "-" },
          { r: "C", name: "Ederson D.S.", v: "5.5", fv: "8 ⚽ (Sub)" },
          { r: "C", name: "Colpani", v: "-", fv: "-" },
          { r: "C", name: "Vergara", v: "6", fv: "6" },
          { r: "A", name: "Dovbyk", v: "-", fv: "-" },
          { r: "A", name: "Cutrone", v: "SV", fv: "SV" },
          { r: "A", name: "Piccoli", v: "-", fv: "-" },
          { r: "A", name: "Dia", v: "-", fv: "-" }
        ]
      }
    },

    // MATCH 2: FC ETTANERA vs TOTORÍINO (0 - 2)
    {
      home: "FC ETTANERA", away: "TOTORÍINO", score: "0 - 2", homeFanta: "64", awayFanta: "75",
      home11: {
        modulo: "3-4-3",
        por: [{ name: "Carnesecchi", v: "6", fv: "2" }],
        dif: [
          { name: "Dragusin", v: "6.5", fv: "6.5" },
          { name: "Wesley", v: "5.5", fv: "6.5" },
          { name: "Valdepenas", v: "5", fv: "4.5 🟨" }
        ],
        cen: [
          { name: "Bernabè", v: "5.5", fv: "5.5" },
          { name: "Ekkelenkamp", v: "5.5", fv: "5.5" },
          { name: "Baturina (C)", v: "5.5", fv: "5.5" },
          { name: "Isaksen", v: "6.5", fv: "6.5" }
        ],
        att: [
          { name: "Davis K.", v: "5", fv: "5" },
          { name: "Ghedjemis", v: "8", fv: "12" },
          { name: "Bowie", v: "5", fv: "5" }
        ],
        bench: [
          { r: "P", name: "Skorupski", v: "6", fv: "7 🧤" },
          { r: "P", name: "Sportiello", v: "-", fv: "-" },
          { r: "D", name: "Molina N.", v: "6.5", fv: "6.5" },
          { r: "D", name: "Scalvini", v: "-", fv: "-" },
          { r: "C", name: "Alajbegovic", v: "SV", fv: "SV" },
          { r: "D", name: "Hien", v: "-", fv: "-" },
          { r: "C", name: "Atta", v: "-", fv: "-" },
          { r: "D", name: "Chalobah T.", v: "-", fv: "-" },
          { r: "C", name: "Orsolini", v: "-", fv: "-" },
          { r: "C", name: "Zaniolo", v: "5.5", fv: "5.5" },
          { r: "A", name: "Boga", v: "6", fv: "6" },
          { r: "A", name: "Bobcek", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "3-5-2",
        por: [{ name: "Mandas", v: "6.5", fv: "5.5" }],
        dif: [
          { name: "Pavlovic", v: "6.5", fv: "6.5" },
          { name: "Celik", v: "-", fv: "-" },
          { name: "Rrahmani", v: "-", fv: "-" }
        ],
        cen: [
          { name: "Zaccagni", v: "6", fv: "6" },
          { name: "Diouf", v: "6", fv: "7" },
          { name: "Mastantuono", v: "6.5", fv: "6.5" },
          { name: "Barella", v: "6", fv: "6" },
          { name: "Calò", v: "7.5", fv: "10.5 ⚽" }
        ],
        att: [
          { name: "Esposito Se.", v: "SV", fv: "SV" },
          { name: "Adams C. (C)", v: "6.5", fv: "6.5" }
        ],
        bench: [
          { r: "P", name: "Maignan", v: "6", fv: "7 🧤" },
          { r: "D", name: "Jimenez A.", v: "7", fv: "10 ⚽ (Sub)" },
          { r: "D", name: "Gaspar K.", v: "5", fv: "4 🟥 (Sub)" },
          { r: "D", name: "Zappacosta", v: "6", fv: "7" },
          { r: "C", name: "Conceicao", v: "-", fv: "-" },
          { r: "C", name: "Liberali", v: "-", fv: "-" },
          { r: "D", name: "Spence", v: "-", fv: "-" },
          { r: "C", name: "Saelemaekers", v: "-", fv: "-" },
          { r: "A", name: "Martinez L.", v: "-", fv: "-" },
          { r: "A", name: "Colombo", v: "6", fv: "6 (Sub)" },
          { r: "A", name: "Kevin Carlos", v: "5.5", fv: "5.5" },
          { r: "D", name: "Dodò", v: "5.5", fv: "5 🟨" }
        ]
      }
    },

    // MATCH 3: FC SCROTONE vs BORUSSIA PDORTMUND (4 - 5)
    {
      home: "FC SCROTONE", away: "BORUSSIA PDORTMUND", score: "4 - 5", homeFanta: "84", awayFanta: "90",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Meret", v: "6.5", fv: "3.5" }],
        dif: [
          { name: "Tavares N.", v: "6.5", fv: "6.5" },
          { name: "Miranda J.", v: "6.5", fv: "7.5" },
          { name: "Ramon", v: "6.5", fv: "6.5" },
          { name: "Bellanova", v: "5.5", fv: "5.5" }
        ],
        cen: [
          { name: "Gudmundsson A.", v: "-", fv: "-" },
          { name: "Samardzic", v: "5.5", fv: "5.5" },
          { name: "Cissè A.", v: "SV", fv: "SV" }
        ],
        att: [
          { name: "Maldini", v: "5", fv: "5" },
          { name: "Thuram (C)", v: "7.5", fv: "11.5 ⚽" },
          { name: "Douvikas", v: "7.5", fv: "14.5 ⚽⚽" }
        ],
        bench: [
          { r: "P", name: "Provedel", v: "5.5", fv: "4.5" },
          { r: "P", name: "Paleari", v: "-", fv: "-" },
          { r: "D", name: "Zortea", v: "6", fv: "6" },
          { r: "C", name: "Caqueret", v: "6.5", fv: "7.5 (Sub)" },
          { r: "C", name: "Messias", v: "6", fv: "6 (Sub)" },
          { r: "D", name: "Gabbia", v: "-", fv: "-" },
          { r: "C", name: "Thorstvedt", v: "-", fv: "-" },
          { r: "A", name: "Kean", v: "-", fv: "-" },
          { r: "A", name: "Pinamonti", v: "-", fv: "-" },
          { r: "A", name: "De Ketelaere", v: "7", fv: "8" },
          { r: "D", name: "Bernasconi", v: "5", fv: "5" },
          { r: "C", name: "Ricci S.", v: "5.5", fv: "5.5" }
        ]
      },
      away11: {
        modulo: "4-3-3",
        por: [{ name: "Stankovic F.", v: "6", fv: "5" }],
        dif: [
          { name: "Carlos Augusto", v: "6.5", fv: "6.5" },
          { name: "Bisseck", v: "6", fv: "6" },
          { name: "Kristensen T.", v: "5", fv: "5" },
          { name: "Solet", v: "-", fv: "-" }
        ],
        cen: [
          { name: "McTominay", v: "7.5", fv: "13.5 ⚽⚽" },
          { name: "Moreira", v: "-", fv: "-" },
          { name: "Zielinski", v: "7", fv: "10 ⚽" }
        ],
        att: [
          { name: "Castro S.", v: "6.5", fv: "6.5" },
          { name: "Simeone", v: "7", fv: "8" },
          { name: "Varela G. (C)", v: "7", fv: "10 ⚽" }
        ],
        bench: [
          { r: "D", name: "Bartesaghi", v: "7", fv: "7 (Sub)" },
          { r: "D", name: "Delprato", v: "5.5", fv: "5.5" },
          { r: "D", name: "Martin", v: "-", fv: "-" },
          { r: "C", name: "Bernardeschi", v: "7", fv: "9.5 ⚽🟨 (Sub)" },
          { r: "C", name: "Vlasic", v: "7.5", fv: "10.5 ⚽" },
          { r: "C", name: "Mandragora", v: "6.5", fv: "6.5" },
          { r: "C", name: "Casadei", v: "-", fv: "-" },
          { r: "A", name: "Ramos G.", v: "5.5", fv: "5 🟨" },
          { r: "A", name: "Laurientè", v: "5.5", fv: "5.5" },
          { r: "A", name: "Pellegrino M.", v: "5.5", fv: "5.5" },
          { r: "P", name: "Butez", v: "6", fv: "7 🧤" },
          { r: "P", name: "Montipò", v: "-", fv: "-" }
        ]
      }
    },

    // MATCH 4: VANNACHESTER CITY vs YOUNG GIRLS (1 - 2)
    {
      home: "VANNACHESTER CITY", away: "YOUNG GIRLS", score: "1 - 2", homeFanta: "71", awayFanta: "75",
      home11: {
        modulo: "4-4-2",
        por: [{ name: "Vicario", v: "6", fv: "7 🧤" }],
        dif: [
          { name: "Vasquez", v: "6", fv: "6" },
          { name: "Lucumì", v: "6.5", fv: "6.5" },
          { name: "Bremer", v: "6.5", fv: "6.5" },
          { name: "Hermoso", v: "6", fv: "6" }
        ],
        cen: [
          { name: "Mora", v: "6", fv: "6" },
          { name: "Fagioli", v: "6", fv: "7" },
          { name: "Paz N.", v: "-", fv: "-" },
          { name: "De Bruyne", v: "6.5", fv: "6.5" }
        ],
        att: [
          { name: "Tourè E.", v: "5.5", fv: "5.5" },
          { name: "Hojlund", v: "6", fv: "6" }
        ],
        bench: [
          { r: "P", name: "Muric", v: "-", fv: "-" },
          { r: "P", name: "De Gea", v: "7.5", fv: "5.5" },
          { r: "D", name: "Mina", v: "-", fv: "-" },
          { r: "D", name: "Di Lorenzo", v: "6.5", fv: "6.5" },
          { r: "C", name: "Lobotka", v: "6", fv: "6 (Sub)" },
          { r: "C", name: "Ferguson", v: "6.5", fv: "6.5" },
          { r: "C", name: "Chukwueze", v: "-", fv: "-" },
          { r: "A", name: "Diao", v: "-", fv: "-" },
          { r: "A", name: "Ekhator", v: "-", fv: "-" },
          { r: "A", name: "Raspadori", v: "-", fv: "-" },
          { r: "C", name: "Thuram K.", v: "-", fv: "-" },
          { r: "A", name: "Santos A.", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "4-3-3",
        por: [{ name: "Svilar", v: "-", fv: "-" }],
        dif: [
          { name: "Akanji", v: "6.5", fv: "6.5" },
          { name: "Bastoni", v: "6", fv: "6" },
          { name: "Tiago Gabriel", v: "5.5", fv: "5.5" },
          { name: "Mancini", v: "5.5", fv: "5.5" }
        ],
        cen: [
          { name: "Frattesi", v: "6", fv: "6" },
          { name: "Politano", v: "7", fv: "8" },
          { name: "Pulisic", v: "7", fv: "11 ⚽" }
        ],
        att: [
          { name: "Krstovic", v: "8.5", fv: "15.5 ⚽⚽" },
          { name: "Raimondo", v: "5.5", fv: "5 🟨" },
          { name: "Yeboah J.", v: "6.5", fv: "6.5" }
        ],
        bench: [
          { r: "P", name: "Milinkovic-Savic", v: "-", fv: "-" },
          { r: "D", name: "Heggem", v: "-", fv: "-" },
          { r: "D", name: "Valeri", v: "5.5", fv: "5.5" },
          { r: "C", name: "Modric", v: "7", fv: "7.5" },
          { r: "C", name: "Baldanzi", v: "-", fv: "-" },
          { r: "C", name: "Cristante", v: "6", fv: "5.5 🟨" },
          { r: "C", name: "Rowe", v: "6", fv: "6" },
          { r: "A", name: "Berardi", v: "5.5", fv: "5 🟨" },
          { r: "A", name: "Scamacca", v: "-", fv: "-" },
          { r: "A", name: "Dybala", v: "-", fv: "-" },
          { r: "D", name: "Kossounou", v: "-", fv: "-" },
          { r: "D", name: "N'Dicka", v: "6", fv: "6" }
        ]
      }
    }
  ],
  7: [
    // MATCH 1: YOUNG GIRLS vs FC SCROTONE (1 - 5)
    {
      home: "YOUNG GIRLS", away: "FC SCROTONE", score: "1 - 5", homeFanta: "71.5", awayFanta: "93",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Milinkovic-Savic", v: "7", fv: "6" }],
        dif: [
          { name: "Akanji", v: "6", fv: "6" },
          { name: "Bastoni", v: "6", fv: "5.5 🟨" },
          { name: "Valeri", v: "6", fv: "6" },
          { name: "Mancini", v: "5.5", fv: "5.5" }
        ],
        cen: [
          { name: "Frattesi", v: "6", fv: "3 🟥" },
          { name: "Politano", v: "7", fv: "12 ⚽" },
          { name: "Pulisic", v: "5", fv: "5" }
        ],
        att: [
          { name: "Krstovic (C)", v: "5.5", fv: "5.5" },
          { name: "Raimondo", v: "7", fv: "10 ⚽" },
          { name: "Yeboah J.", v: "5.5", fv: "5.5" }
        ],
        bench: [
          { r: "P", name: "Svilar", v: "-", fv: "-" },
          { r: "D", name: "N'Dicka", v: "6", fv: "6" },
          { r: "D", name: "Heggem", v: "6", fv: "5.5 🟨" },
          { r: "D", name: "Tiago Gabriel", v: "5", fv: "4.5 🟨" },
          { r: "C", name: "Modric", v: "5.5", fv: "5.5" },
          { r: "C", name: "Rowe", v: "5.5", fv: "5.5" },
          { r: "C", name: "Cristante", v: "6", fv: "6" },
          { r: "C", name: "Baldanzi", v: "7.5", fv: "12.5 ⚽" },
          { r: "A", name: "Dybala", v: "-", fv: "-" },
          { r: "A", name: "Berardi", v: "5", fv: "4.5 🟨" },
          { r: "A", name: "Scamacca", v: "-", fv: "-" },
          { r: "D", name: "Kossounou", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "4-3-3",
        por: [{ name: "Meret", v: "-", fv: "-" }],
        dif: [
          { name: "Tavares N.", v: "6.5", fv: "6.5" },
          { name: "Miranda J.", v: "7", fv: "8" },
          { name: "Ramon", v: "6.5", fv: "9.5 ⚽" },
          { name: "Bellanova", v: "-", fv: "-" }
        ],
        cen: [
          { name: "Gudmundsson A.", v: "-", fv: "-" },
          { name: "Samardzic", v: "-", fv: "-" },
          { name: "Cissè A.", v: "7.5", fv: "13.5 ⚽⚽" }
        ],
        att: [
          { name: "Maldini", v: "7", fv: "10 ⚽" },
          { name: "Thuram (C)", v: "6.5", fv: "7.5" },
          { name: "Douvikas", v: "5.5", fv: "5.5" }
        ],
        bench: [
          { r: "P", name: "Provedel", v: "7", fv: "8 🧤 (Sub)" },
          { r: "P", name: "Paleari", v: "-", fv: "-" },
          { r: "D", name: "Zortea", v: "6.5", fv: "7.5 (Sub)" },
          { r: "C", name: "Caqueret", v: "6", fv: "6 (Sub)" },
          { r: "C", name: "Messias", v: "6", fv: "6 (Sub)" },
          { r: "D", name: "Gabbia", v: "-", fv: "-" },
          { r: "C", name: "Thorstvedt", v: "5", fv: "4 🟥" },
          { r: "A", name: "Kean", v: "-", fv: "-" },
          { r: "A", name: "Pinamonti", v: "6", fv: "6" },
          { r: "A", name: "De Ketelaere", v: "7.5", fv: "12.5 ⚽" },
          { r: "D", name: "Bernasconi", v: "5.5", fv: "5.5" },
          { r: "C", name: "Ricci S.", v: "SV", fv: "SV" }
        ]
      }
    },

    // MATCH 2: TOTORÍINO vs JAGERBOMBERAS (3 - 0)
    {
      home: "TOTORÍINO", away: "JAGERBOMBERAS", score: "3 - 0", homeFanta: "79.5", awayFanta: "58",
      home11: {
        modulo: "3-5-2",
        por: [{ name: "Maignan", v: "6", fv: "2" }],
        dif: [
          { name: "Zappacosta", v: "5.5", fv: "5.5" },
          { name: "Pavlovic", v: "5.5", fv: "5.5" },
          { name: "Jimenez A.", v: "6.5", fv: "7.5" }
        ],
        cen: [
          { name: "Zaccagni", v: "7.5", fv: "9.5 ⚽" },
          { name: "Diouf", v: "6", fv: "6" },
          { name: "Barella (C)", v: "6", fv: "5.5 🟨" },
          { name: "Calò", v: "7.5", fv: "11.5 ⚽" },
          { name: "Mastantuono", v: "6.5", fv: "6.5" }
        ],
        att: [
          { name: "Esposito Se.", v: "7", fv: "10 ⚽" },
          { name: "Adams C.", v: "7", fv: "10 ⚽" }
        ],
        bench: [
          { r: "P", name: "Mandas", v: "6", fv: "4" },
          { r: "D", name: "Gaspar K.", v: "-", fv: "-" },
          { r: "D", name: "Spence", v: "SV", fv: "SV" },
          { r: "D", name: "Celik", v: "-", fv: "-" },
          { r: "D", name: "Rrahmani", v: "6", fv: "6" },
          { r: "D", name: "Dodò", v: "-", fv: "-" },
          { r: "C", name: "Conceicao", v: "-", fv: "-" },
          { r: "C", name: "Liberali", v: "-", fv: "-" },
          { r: "A", name: "Colombo", v: "SV", fv: "SV" },
          { r: "A", name: "Kevin Carlos", v: "-", fv: "-" },
          { r: "C", name: "Saelemaekers", v: "-", fv: "-" },
          { r: "P", name: "Palmisani", v: "6.5", fv: "5.5" }
        ]
      },
      away11: {
        modulo: "4-3-3",
        por: [{ name: "Falcone", v: "7", fv: "2" }],
        dif: [
          { name: "Kempf", v: "6", fv: "6" },
          { name: "Valle", v: "5.5", fv: "5.5" },
          { name: "Kalulu", v: "4.5", fv: "4.5" },
          { name: "Dimarco (C)", v: "5.5", fv: "5.5" }
        ],
        cen: [
          { name: "Calhanoglu", v: "6.5", fv: "6.5" },
          { name: "McKennie", v: "5.5", fv: "5.5" },
          { name: "Adzic", v: "-", fv: "-" }
        ],
        att: [
          { name: "Bonny", v: "5.5", fv: "5.5" },
          { name: "Kolo Muani", v: "5", fv: "5" },
          { name: "Adams A.", v: "6.5", fv: "6.5" }
        ],
        bench: [
          { r: "P", name: "Martinez Jo.", v: "-", fv: "-" },
          { r: "P", name: "Caprile", v: "6.5", fv: "2.5" },
          { r: "D", name: "Gallo", v: "5", fv: "5" },
          { r: "D", name: "Obert", v: "5.5", fv: "6.5" },
          { r: "D", name: "Marusic", v: "-", fv: "-" },
          { r: "D", name: "Kelly L.", v: "-", fv: "-" },
          { r: "C", name: "Douglas Luiz", v: "5", fv: "5 (Sub)" },
          { r: "C", name: "Mkhitaryan", v: "-", fv: "-" },
          { r: "C", name: "Loftus-Cheek", v: "-", fv: "-" },
          { r: "A", name: "Esposito F.P.", v: "6", fv: "6" },
          { r: "A", name: "Vitinha O.", v: "6.5", fv: "6.5" },
          { r: "A", name: "Zapata D.", v: "-", fv: "-" }
        ]
      }
    },

    // MATCH 3: NDICKAZZATE vs VANNACHESTER CITY (3 - 3)
    {
      home: "NDICKAZZATE", away: "VANNACHESTER CITY", score: "3 - 3", homeFanta: "79.5", awayFanta: "81",
      home11: {
        modulo: "4-4-2",
        por: [{ name: "Okoye", v: "6.5", fv: "11.5 🧤" }],
        dif: [
          { name: "Cambiaso", v: "4", fv: "4" },
          { name: "Ostigard", v: "6.5", fv: "6.5" },
          { name: "Spinazzola", v: "-", fv: "-" },
          { name: "Vojvoda", v: "6", fv: "6" }
        ],
        cen: [
          { name: "Da Cunha", v: "6.5", fv: "6.5" },
          { name: "Vergara", v: "6", fv: "6" },
          { name: "Taylor K.", v: "7.5", fv: "11 ⚽🟨" },
          { name: "Perrone", v: "5", fv: "5" }
        ],
        att: [
          { name: "Soulè", v: "6", fv: "6" },
          { name: "Malen (C)", v: "7", fv: "10 ⚽" }
        ],
        bench: [
          { r: "P", name: "Bijlow", v: "6.5", fv: "7.5 🧤" },
          { r: "D", name: "Gila", v: "-", fv: "-" },
          { r: "D", name: "Halhal", v: "6", fv: "4 ⚽ (Sub)" },
          { r: "D", name: "Stones", v: "-", fv: "-" },
          { r: "C", name: "Gonzalez N.", v: "-", fv: "-" },
          { r: "C", name: "Ederson D.S.", v: "5", fv: "5" },
          { r: "C", name: "Colpani", v: "5.5", fv: "5.5" },
          { r: "C", name: "Rabiot", v: "-", fv: "-" },
          { r: "A", name: "Dovbyk", v: "-", fv: "-" },
          { r: "A", name: "Cutrone", v: "-", fv: "-" },
          { r: "A", name: "Piccoli", v: "-", fv: "-" },
          { r: "A", name: "Dia", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "4-4-2",
        por: [{ name: "Vicario", v: "6", fv: "4" }],
        dif: [
          { name: "Mina", v: "5", fv: "5" },
          { name: "Di Lorenzo", v: "6", fv: "7" },
          { name: "Bremer", v: "5", fv: "5" },
          { name: "Hermoso", v: "-", fv: "-" }
        ],
        cen: [
          { name: "Mora", v: "7.5", fv: "10.5 ⚽" },
          { name: "De Bruyne", v: "7", fv: "10 ⚽" },
          { name: "Paz N. (C)", v: "7.5", fv: "12.5 ⚽" },
          { name: "Fagioli", v: "5", fv: "5" }
        ],
        att: [
          { name: "Hojlund", v: "7", fv: "10 ⚽" },
          { name: "Tourè E.", v: "5", fv: "5" }
        ],
        bench: [
          { r: "P", name: "De Gea", v: "6.5", fv: "4.5" },
          { r: "P", name: "Muric", v: "-", fv: "-" },
          { r: "D", name: "Lucumi", v: "5.5", fv: "5.5 (Sub)" },
          { r: "D", name: "Vasquez", v: "6.5", fv: "6.5" },
          { r: "D", name: "Buongiorno", v: "-", fv: "-" },
          { r: "D", name: "Pavard", v: "-", fv: "-" },
          { r: "C", name: "Ferguson", v: "6.5", fv: "6.5" },
          { r: "C", name: "Lobotka", v: "SV", fv: "SV" },
          { r: "C", name: "Chukwueze", v: "-", fv: "-" },
          { r: "C", name: "Thuram K.", v: "-", fv: "-" },
          { r: "A", name: "Diao", v: "-", fv: "-" },
          { r: "A", name: "Santos A.", v: "-", fv: "-" }
        ]
      }
    },

    // MATCH 4: BORUSSIA PDORTMUND vs FC ETTANERA (1 - 2)
    {
      home: "BORUSSIA PDORTMUND", away: "FC ETTANERA", score: "1 - 2", homeFanta: "68", awayFanta: "73",
      home11: {
        modulo: "4-4-2",
        por: [{ name: "Butez", v: "-", fv: "-" }],
        dif: [
          { name: "Carlos Augusto", v: "6.5", fv: "6.5" },
          { name: "Bisseck", v: "5.5", fv: "5.5" },
          { name: "Kristensen T.", v: "SV", fv: "SV" },
          { name: "Couto", v: "6.5", fv: "7.5" }
        ],
        cen: [
          { name: "McTominay", v: "6.5", fv: "6.5" },
          { name: "Vlasic", v: "5.5", fv: "5.5" },
          { name: "Zielinski", v: "6", fv: "6" },
          { name: "Bernardeschi", v: "6", fv: "6" }
        ],
        att: [
          { name: "Castro S.", v: "5.5", fv: "5.5" },
          { name: "Varela G. (C)", v: "7", fv: "10 ⚽" }
        ],
        bench: [
          { r: "P", name: "Stankovic F.", v: "6", fv: "4 (Sub)" },
          { r: "P", name: "Montipò", v: "-", fv: "-" },
          { r: "D", name: "Bartesaghi", v: "5", fv: "3 ⚽" },
          { r: "D", name: "Delprato", v: "6.5", fv: "6.5 (Sub)" },
          { r: "D", name: "Martin", v: "-", fv: "-" },
          { r: "C", name: "Mandragora", v: "-", fv: "-" },
          { r: "C", name: "Casadei", v: "-", fv: "-" },
          { r: "A", name: "Simeone", v: "6.5", fv: "6.5" },
          { r: "A", name: "Ramos G.", v: "5", fv: "5" },
          { r: "A", name: "Pellegrino M.", v: "5", fv: "4.5 🟨" },
          { r: "A", name: "Laurientè", v: "5.5", fv: "5.5" },
          { r: "C", name: "Jones C.", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "3-5-2",
        por: [{ name: "Carnesecchi", v: "6", fv: "4" }],
        dif: [
          { name: "Dragusin", v: "6", fv: "6" },
          { name: "Wesley", v: "6", fv: "6" },
          { name: "Molina N.", v: "6.5", fv: "7.5" }
        ],
        cen: [
          { name: "Bernabè", v: "5", fv: "2 🟥" },
          { name: "Ekkelenkamp", v: "6", fv: "6" },
          { name: "Baturina (C)", v: "7", fv: "10 ⚽" },
          { name: "Isaksen", v: "8", fv: "12 ⚽" },
          { name: "Zaniolo", v: "6", fv: "5.5 🟨" }
        ],
        att: [
          { name: "Davis K.", v: "5.5", fv: "5.5" },
          { name: "Ghedjemis", v: "6.5", fv: "7.5" }
        ],
        bench: [
          { r: "P", name: "Skorupski", v: "6.5", fv: "4.5" },
          { r: "P", name: "Sportiello", v: "-", fv: "-" },
          { r: "D", name: "Valdepenas", v: "-", fv: "-" },
          { r: "D", name: "Scalvini", v: "5.5", fv: "5.5" },
          { r: "C", name: "Alajbegovic", v: "6", fv: "6" },
          { r: "D", name: "Hien", v: "-", fv: "-" },
          { r: "C", name: "Atta", v: "-", fv: "-" },
          { r: "D", name: "Chalobah T.", v: "-", fv: "-" },
          { r: "C", name: "Orsolini", v: "-", fv: "-" },
          { r: "A", name: "Bowie", v: "5.5", fv: "5.5" },
          { r: "A", name: "Boga", v: "5.5", fv: "5.5" },
          { r: "A", name: "Bobcek", v: "-", fv: "-" }
        ]
      }
    }
  ],
  8: [
    // MATCH 1: FC ETTANERA vs JAGERBOMBERAS (3 - 0)
    {
      home: "FC ETTANERA", away: "JAGERBOMBERAS", score: "3 - 0", homeFanta: "80", awayFanta: "59",
      home11: {
        modulo: "3-5-2",
        por: [{ name: "Carnesecchi", v: "5.5", fv: "2.5" }],
        dif: [
          { name: "Dragusin", v: "5", fv: "4.5 🟨" },
          { name: "Wesley", v: "6.5", fv: "7.5" },
          { name: "Scalvini", v: "5", fv: "5" }
        ],
        cen: [
          { name: "Bernabè", v: "-", fv: "-" },
          { name: "Ekkelenkamp", v: "5.5", fv: "5.5" },
          { name: "Baturina (C)", v: "6.5", fv: "6.5" },
          { name: "Isaksen", v: "7.5", fv: "11.5 ⚽" },
          { name: "Zaniolo", v: "6", fv: "9 ⚽" }
        ],
        att: [
          { name: "Davis K.", v: "5", fv: "5" },
          { name: "Ghedjemis", v: "7.5", fv: "11.5 ⚽" }
        ],
        bench: [
          { r: "P", name: "Skorupski", v: "7", fv: "10 🧤" },
          { r: "P", name: "Sportiello", v: "-", fv: "-" },
          { r: "D", name: "Molina N.", v: "6", fv: "6" },
          { r: "D", name: "Valdepenas", v: "6.5", fv: "9.5 ⚽" },
          { r: "C", name: "Orsolini", v: "-", fv: "-" },
          { r: "C", name: "Alajbegovic", v: "7.5", fv: "11 ⚽🟨 (Sub)" },
          { r: "A", name: "Boga", v: "7", fv: "10 ⚽" },
          { r: "A", name: "Bowie", v: "5.5", fv: "5.5" },
          { r: "A", name: "Bobcek", v: "-", fv: "-" },
          { r: "D", name: "Chalobah T.", v: "-", fv: "-" },
          { r: "D", name: "Hien", v: "-", fv: "-" },
          { r: "C", name: "Atta", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "4-3-3",
        por: [{ name: "Falcone", v: "6", fv: "4" }],
        dif: [
          { name: "Kempf", v: "6.5", fv: "6.5" },
          { name: "Gallo", v: "6", fv: "6" },
          { name: "Kalulu", v: "6", fv: "6" },
          { name: "Dimarco (C)", v: "SV", fv: "SV" }
        ],
        cen: [
          { name: "Calhanoglu", v: "5.5", fv: "5.5" },
          { name: "McKennie", v: "5.5", fv: "5.5" },
          { name: "Adzic", v: "5", fv: "5" }
        ],
        att: [
          { name: "Bonny", v: "SV", fv: "SV" },
          { name: "Kolo Muani", v: "5", fv: "5" },
          { name: "Adams A.", v: "5.5", fv: "5.5" }
        ],
        bench: [
          { r: "P", name: "Martinez Jo.", v: "6", fv: "3" },
          { r: "P", name: "Caprile", v: "6.5", fv: "4.5" },
          { r: "D", name: "Valle", v: "SV", fv: "SV" },
          { r: "D", name: "Obert", v: "5", fv: "4 🟥 (Sub)" },
          { r: "D", name: "Marusic", v: "-", fv: "-" },
          { r: "D", name: "Kelly L.", v: "-", fv: "-" },
          { r: "C", name: "Douglas Luiz", v: "6", fv: "5.5 🟨" },
          { r: "C", name: "Mkhitaryan", v: "5.5", fv: "5.5" },
          { r: "C", name: "Loftus-Cheek", v: "-", fv: "-" },
          { r: "A", name: "Esposito F.P.", v: "SV", fv: "SV" },
          { r: "A", name: "Vitinha O.", v: "6", fv: "6 (Sub)" },
          { r: "A", name: "Zapata D.", v: "5.5", fv: "5.5" }
        ]
      }
    },

    // MATCH 2: BORUSSIA PDORTMUND vs YOUNG GIRLS (3 - 2)
    {
      home: "BORUSSIA PDORTMUND", away: "YOUNG GIRLS", score: "3 - 2", homeFanta: "80.5", awayFanta: "75.5",
      home11: {
        modulo: "4-4-2",
        por: [{ name: "Butez", v: "6", fv: "7 🧤" }],
        dif: [
          { name: "Carlos Augusto", v: "4.5", fv: "4 🟨" },
          { name: "Bisseck", v: "5.5", fv: "5.5" },
          { name: "Delprato", v: "6.5", fv: "6.5" },
          { name: "Couto", v: "6.5", fv: "6.5" }
        ],
        cen: [
          { name: "McTominay", v: "5", fv: "5" },
          { name: "Moreira", v: "8", fv: "13.5 ⚽🟨" },
          { name: "Zielinski", v: "5.5", fv: "5.5" },
          { name: "Bernardeschi", v: "6.5", fv: "9.5 ⚽" }
        ],
        att: [
          { name: "Simeone", v: "5.5", fv: "5.5" },
          { name: "Varela G. (C)", v: "7", fv: "10 ⚽" }
        ],
        bench: [
          { r: "P", name: "Stankovic F.", v: "6.5", fv: "5.5" },
          { r: "P", name: "Montipò", v: "-", fv: "-" },
          { r: "D", name: "Bartesaghi", v: "SV", fv: "SV" },
          { r: "D", name: "Kristensen T.", v: "-", fv: "-" },
          { r: "D", name: "Martin", v: "-", fv: "-" },
          { r: "C", name: "Vlasic", v: "5.5", fv: "5.5" },
          { r: "C", name: "Mandragora", v: "-", fv: "-" },
          { r: "C", name: "Casadei", v: "-", fv: "-" },
          { r: "A", name: "Castro S.", v: "6.5", fv: "7.5" },
          { r: "A", name: "Ramos G.", v: "6", fv: "6" },
          { r: "A", name: "Laurientè", v: "8", fv: "14 ⚽⚽" },
          { r: "A", name: "Pellegrino M.", v: "7", fv: "10 ⚽" }
        ]
      },
      away11: {
        modulo: "4-3-3",
        por: [{ name: "Daffara", v: "7", fv: "8 🧤" }],
        dif: [
          { name: "Akanji", v: "6", fv: "7" },
          { name: "Bastoni", v: "6.5", fv: "9.5 ⚽" },
          { name: "Tiago Gabriel", v: "5", fv: "5" },
          { name: "Mancini", v: "SV", fv: "SV" }
        ],
        cen: [
          { name: "Baldanzi", v: "-", fv: "-" },
          { name: "Politano", v: "5.5", fv: "5.5" },
          { name: "Pulisic", v: "7", fv: "10 ⚽" }
        ],
        att: [
          { name: "Krstovic (C)", v: "5", fv: "5" },
          { name: "Raimondo", v: "6", fv: "6" },
          { name: "Yeboah J.", v: "5.5", fv: "5.5" }
        ],
        bench: [
          { r: "P", name: "Svilar", v: "-", fv: "-" },
          { r: "D", name: "Valeri", v: "6.5", fv: "6.5 (Sub)" },
          { r: "D", name: "N'Dicka", v: "6.5", fv: "9.5 ⚽" },
          { r: "D", name: "Heggem", v: "-", fv: "-" },
          { r: "C", name: "Frattesi", v: "5.5", fv: "5.5 (Sub)" },
          { r: "C", name: "Modric", v: "7", fv: "7" },
          { r: "C", name: "Rowe", v: "5", fv: "5" },
          { r: "C", name: "Cristante", v: "7.5", fv: "12 ⚽🟨" },
          { r: "A", name: "Dybala", v: "-", fv: "-" },
          { r: "A", name: "Berardi", v: "5.5", fv: "5.5" },
          { r: "A", name: "Scamacca", v: "-", fv: "-" },
          { r: "D", name: "Kossounou", v: "-", fv: "-" }
        ]
      }
    },

    // MATCH 3: NDICKAZZATE vs FC SCROTONE (3 - 2)
    {
      home: "NDICKAZZATE", away: "FC SCROTONE", score: "3 - 2", homeFanta: "82", awayFanta: "73.5",
      home11: {
        modulo: "4-4-2",
        por: [{ name: "Bijlow", v: "6.5", fv: "5.5" }],
        dif: [
          { name: "Cambiaso", v: "6", fv: "7" },
          { name: "Ostigard", v: "6.5", fv: "6.5" },
          { name: "Gila", v: "6.5", fv: "6.5" },
          { name: "Vojvoda", v: "5", fv: "5" }
        ],
        cen: [
          { name: "Da Cunha", v: "7", fv: "11 ⚽" },
          { name: "Vergara", v: "5.5", fv: "5.5" },
          { name: "Taylor K.", v: "6.5", fv: "6.5" },
          { name: "Perrone", v: "6", fv: "6" }
        ],
        att: [
          { name: "Soulè", v: "7.5", fv: "9.5" },
          { name: "Malen (C)", v: "7", fv: "10 ⚽" }
        ],
        bench: [
          { r: "P", name: "Stolz", v: "-", fv: "-" },
          { r: "D", name: "Halhal", v: "6", fv: "6" },
          { r: "D", name: "Spinazzola", v: "-", fv: "-" },
          { r: "D", name: "Stones", v: "-", fv: "-" },
          { r: "C", name: "Gonzalez N.", v: "-", fv: "-" },
          { r: "C", name: "Ederson D.S.", v: "5", fv: "5" },
          { r: "C", name: "Colpani", v: "-", fv: "-" },
          { r: "C", name: "Rabiot", v: "7", fv: "10 ⚽" },
          { r: "A", name: "Dovbyk", v: "SV", fv: "SV" },
          { r: "A", name: "Cutrone", v: "4.5", fv: "1.5 🟥" },
          { r: "A", name: "Piccoli", v: "-", fv: "-" },
          { r: "A", name: "Dia", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "4-3-3",
        por: [{ name: "Meret", v: "6.5", fv: "4.5" }],
        dif: [
          { name: "Tavares N.", v: "6", fv: "6" },
          { name: "Miranda J.", v: "7", fv: "8" },
          { name: "Ramon", v: "6.5", fv: "6.5" },
          { name: "Bellanova", v: "-", fv: "-" }
        ],
        cen: [
          { name: "Zambo Anguissa", v: "5.5", fv: "5.5" },
          { name: "Messias", v: "8", fv: "13 ⚽" },
          { name: "Cissè A.", v: "SV", fv: "SV" }
        ],
        att: [
          { name: "Maldini", v: "6", fv: "6" },
          { name: "Thuram (C)", v: "5", fv: "5" },
          { name: "Douvikas", v: "6.5", fv: "6.5" }
        ],
        bench: [
          { r: "P", name: "Provedel", v: "-", fv: "-" },
          { r: "P", name: "Paleari", v: "-", fv: "-" },
          { r: "D", name: "Zortea", v: "5", fv: "4.5 🟨 (Sub)" },
          { r: "C", name: "Samardzic", v: "SV", fv: "SV" },
          { r: "C", name: "Caqueret", v: "6", fv: "6 (Sub)" },
          { r: "D", name: "Gabbia", v: "-", fv: "-" },
          { r: "C", name: "Gudmundsson A.", v: "-", fv: "-" },
          { r: "A", name: "Kean", v: "-", fv: "-" },
          { r: "A", name: "Pinamonti", v: "7", fv: "9.5 ⚽" },
          { r: "A", name: "De Ketelaere", v: "5.5", fv: "5.5" },
          { r: "D", name: "Bernasconi", v: "5", fv: "5" },
          { r: "C", name: "Ricci S.", v: "6", fv: "6" }
        ]
      }
    },

    // MATCH 4: TOTORÍINO vs VANNACHESTER CITY (1 - 0)
    {
      home: "TOTORÍINO", away: "VANNACHESTER CITY", score: "1 - 0", homeFanta: "68.5", awayFanta: "61",
      home11: {
        modulo: "3-5-2",
        por: [{ name: "Mandas", v: "6", fv: "5" }],
        dif: [
          { name: "Zappacosta", v: "4.5", fv: "2.5 🟥" },
          { name: "Pavlovic", v: "7", fv: "7" },
          { name: "Jimenez A.", v: "5", fv: "5" }
        ],
        cen: [
          { name: "Zaccagni", v: "6", fv: "6" },
          { name: "Diouf", v: "5.5", fv: "5.5" },
          { name: "Barella (C)", v: "5", fv: "5" },
          { name: "Calò", v: "7.5", fv: "10.5 ⚽" },
          { name: "Mastantuono", v: "7", fv: "10 ⚽" }
        ],
        att: [
          { name: "Esposito Se.", v: "6.5", fv: "7.5" },
          { name: "Adams C.", v: "5.5", fv: "5.5" }
        ],
        bench: [
          { r: "P", name: "Maignan", v: "7", fv: "6" },
          { r: "D", name: "Gaspar K.", v: "-", fv: "-" },
          { r: "D", name: "Spence", v: "6", fv: "6" },
          { r: "D", name: "Dodò", v: "-", fv: "-" },
          { r: "C", name: "Conceicao", v: "-", fv: "-" },
          { r: "C", name: "Liberali", v: "6", fv: "6" },
          { r: "A", name: "Colombo", v: "SV", fv: "SV" },
          { r: "A", name: "Kevin Carlos", v: "SV", fv: "SV" },
          { r: "A", name: "Martinez L.", v: "-", fv: "-" },
          { r: "D", name: "Rrahmani", v: "6", fv: "6" },
          { r: "A", name: "Sulemana K.", v: "5.5", fv: "5.5" },
          { r: "P", name: "Palmisani", v: "6", fv: "7 🧤" }
        ]
      },
      away11: {
        modulo: "4-4-2",
        por: [{ name: "De Gea", v: "5", fv: "3" }],
        dif: [
          { name: "Di Lorenzo", v: "5.5", fv: "5.5" },
          { name: "Vasquez", v: "6.5", fv: "6.5" },
          { name: "Bremer", v: "6", fv: "6" },
          { name: "Hermoso", v: "6", fv: "6" }
        ],
        cen: [
          { name: "Mora", v: "7", fv: "10 ⚽" },
          { name: "De Bruyne", v: "6", fv: "6" },
          { name: "Paz N. (C)", v: "6", fv: "6" },
          { name: "Fagioli", v: "5.5", fv: "5.5" }
        ],
        att: [
          { name: "Hojlund", v: "-", fv: "-" },
          { name: "Tourè E.", v: "6.5", fv: "6.5" }
        ],
        bench: [
          { r: "P", name: "Vicario", v: "6.5", fv: "7.5 🧤" },
          { r: "P", name: "Muric", v: "-", fv: "-" },
          { r: "D", name: "Lucumi", v: "6", fv: "5.5 🟨" },
          { r: "D", name: "Mina", v: "-", fv: "-" },
          { r: "D", name: "Buongiorno", v: "-", fv: "-" },
          { r: "D", name: "Pavard", v: "-", fv: "-" },
          { r: "C", name: "Ferguson", v: "6", fv: "6" },
          { r: "C", name: "Lobotka", v: "-", fv: "-" },
          { r: "C", name: "Chukwueze", v: "-", fv: "-" },
          { r: "C", name: "Thuram K.", v: "-", fv: "-" },
          { r: "A", name: "Diao", v: "-", fv: "-" },
          { r: "A", name: "Santos A.", v: "-", fv: "-" }
        ]
      }
    }
  ],
  9: [
    // MATCH 1: JAGERBOMBERAS vs BORUSSIA PDORTMUND (1 - 1)
    {
      home: "JAGERBOMBERAS", away: "BORUSSIA PDORTMUND", score: "1 - 1", homeFanta: "71", awayFanta: "67.5",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Martinez Jo.", v: "6", fv: "7 🧤" }],
        dif: [
          { name: "Kempf", v: "5", fv: "5" },
          { name: "Gallo", v: "6", fv: "6" },
          { name: "Kalulu", v: "6", fv: "6" },
          { name: "Dimarco (C)", v: "6.5", fv: "6.5" }
        ],
        cen: [
          { name: "Calhanoglu", v: "6", fv: "6" },
          { name: "Douglas Luiz", v: "6", fv: "7" },
          { name: "Odgaard", v: "7", fv: "7" }
        ],
        att: [
          { name: "Bonny", v: "6", fv: "6" },
          { name: "Kolo Muani", v: "7", fv: "7.5 🟨" },
          { name: "Adams A.", v: "5.5", fv: "5.5" }
        ],
        bench: [
          { r: "P", name: "Falcone", v: "7", fv: "6" },
          { r: "P", name: "Caprile", v: "7.5", fv: "9.5 🧤" },
          { r: "D", name: "Valle", v: "5", fv: "5" },
          { r: "D", name: "Kelly L.", v: "-", fv: "-" },
          { r: "D", name: "Marusic", v: "-", fv: "-" },
          { r: "C", name: "Adzic", v: "5.5", fv: "5.5" },
          { r: "C", name: "Mkhitaryan", v: "6", fv: "6" },
          { r: "C", name: "McKennie", v: "6", fv: "6" },
          { r: "C", name: "Konè M.", v: "6.5", fv: "6.5" },
          { r: "A", name: "Esposito F.P.", v: "7", fv: "9.5 ⚽🟨" },
          { r: "A", name: "Vitinha O.", v: "6", fv: "6" },
          { r: "A", name: "Zapata D.", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "4-4-2",
        por: [{ name: "Stankovic F.", v: "6.5", fv: "5.5" }],
        dif: [
          { name: "Carlos Augusto", v: "6.5", fv: "6.5" },
          { name: "Bisseck", v: "-", fv: "-" },
          { name: "Delprato", v: "6", fv: "5.5 🟨" },
          { name: "Couto", v: "5.5", fv: "5.5" }
        ],
        cen: [
          { name: "McTominay", v: "6", fv: "6" },
          { name: "Moreira", v: "6.5", fv: "6.5" },
          { name: "Vlasic", v: "5.5", fv: "5.5" },
          { name: "Bernardeschi", v: "6.5", fv: "6.5" }
        ],
        att: [
          { name: "Simeone", v: "6.5", fv: "6.5" },
          { name: "Varela G. (C)", v: "5.5", fv: "5.5" }
        ],
        bench: [
          { r: "P", name: "Butez", v: "-", fv: "-" },
          { r: "D", name: "Solet", v: "6.5", fv: "6.5 (Sub)" },
          { r: "D", name: "Bartesaghi", v: "-", fv: "-" },
          { r: "D", name: "Kristensen T.", v: "-", fv: "-" },
          { r: "D", name: "Martin", v: "-", fv: "-" },
          { r: "C", name: "Zielinski", v: "7", fv: "7" },
          { r: "C", name: "Mandragora", v: "-", fv: "-" },
          { r: "C", name: "Casadei", v: "SV", fv: "SV" },
          { r: "A", name: "Castro S.", v: "SV", fv: "SV" },
          { r: "A", name: "Ramos G.", v: "6.5", fv: "7.5" },
          { r: "A", name: "Laurientè", v: "5", fv: "5" },
          { r: "A", name: "Pellegrino M.", v: "7", fv: "11 ⚽" }
        ]
      }
    },

    // MATCH 2: YOUNG GIRLS vs NDICKAZZATE (3 - 1)
    {
      home: "YOUNG GIRLS", away: "NDICKAZZATE", score: "3 - 1", homeFanta: "81.5", awayFanta: "66",
      home11: {
        modulo: "3-5-2",
        por: [{ name: "Daffara", v: "7", fv: "5" }],
        dif: [
          { name: "Akanji", v: "6", fv: "6" },
          { name: "Bastoni", v: "7", fv: "7" },
          { name: "Tiago Gabriel", v: "6.5", fv: "6.5" }
        ],
        cen: [
          { name: "Baldanzi", v: "6", fv: "7" },
          { name: "Politano", v: "6", fv: "6" },
          { name: "Pulisic", v: "7", fv: "10.5 ⚽🟨" },
          { name: "Modric", v: "6.5", fv: "6.5" },
          { name: "Frattesi", v: "7", fv: "10 ⚽" }
        ],
        att: [
          { name: "Krstovic (C)", v: "7", fv: "10 ⚽" },
          { name: "Berardi", v: "-", fv: "-" }
        ],
        bench: [
          { r: "P", name: "Svilar", v: "-", fv: "-" },
          { r: "D", name: "Mancini", v: "-", fv: "-" },
          { r: "D", name: "Valeri", v: "5.5", fv: "5.5" },
          { r: "D", name: "N'Dicka", v: "6.5", fv: "6.5" },
          { r: "C", name: "Rowe", v: "6", fv: "6" },
          { r: "C", name: "Cristante", v: "6.5", fv: "6.5" },
          { r: "A", name: "Yeboah J.", v: "6", fv: "6 (Sub)" },
          { r: "A", name: "Scamacca", v: "-", fv: "-" },
          { r: "C", name: "Rodriguez Je.", v: "-", fv: "-" },
          { r: "A", name: "Dybala", v: "-", fv: "-" },
          { r: "A", name: "Raimondo", v: "-", fv: "-" },
          { r: "D", name: "Kossounou", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "4-4-2",
        por: [{ name: "Okoye", v: "5.5", fv: "3.5" }],
        dif: [
          { name: "Cambiaso", v: "-", fv: "-" },
          { name: "Ostigard", v: "5.5", fv: "5.5" },
          { name: "Gila", v: "6.5", fv: "6 🟨" },
          { name: "Vojvoda", v: "5.5", fv: "5.5" }
        ],
        cen: [
          { name: "Da Cunha", v: "5", fv: "5" },
          { name: "Ederson D.S.", v: "5.5", fv: "5 🟨" },
          { name: "Taylor K.", v: "6.5", fv: "6.5" },
          { name: "Rabiot", v: "6.5", fv: "7 🟨" }
        ],
        att: [
          { name: "Soulè", v: "6.5", fv: "6.5" },
          { name: "Malen (C)", v: "6.5", fv: "7.5" }
        ],
        bench: [
          { r: "P", name: "Bijlow", v: "6", fv: "4" },
          { r: "D", name: "Halhal", v: "6.5", fv: "6.5 (Sub)" },
          { r: "D", name: "Spinazzola", v: "-", fv: "-" },
          { r: "D", name: "Stones", v: "-", fv: "-" },
          { r: "C", name: "Vergara", v: "5.5", fv: "5 🟨" },
          { r: "C", name: "Gonzalez N.", v: "-", fv: "-" },
          { r: "C", name: "Colpani", v: "SV", fv: "SV" },
          { r: "C", name: "Perrone", v: "5.5", fv: "5.5" },
          { r: "A", name: "Dovbyk", v: "-", fv: "-" },
          { r: "A", name: "Cutrone", v: "-", fv: "-" },
          { r: "A", name: "Piccoli", v: "6", fv: "6" },
          { r: "A", name: "Dia", v: "-", fv: "-" }
        ]
      }
    },

    // MATCH 3: FC SCROTONE vs TOTORÍINO (1 - 0)
    {
      home: "FC SCROTONE", away: "TOTORÍINO", score: "1 - 0", homeFanta: "69.5", awayFanta: "60",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Meret", v: "-", fv: "-" }],
        dif: [
          { name: "Tavares N.", v: "6.5", fv: "6.5" },
          { name: "Miranda J.", v: "6", fv: "6" },
          { name: "Ramon", v: "5", fv: "5" },
          { name: "Bellanova", v: "-", fv: "-" }
        ],
        cen: [
          { name: "Zambo Anguissa", v: "5.5", fv: "5.5" },
          { name: "Messias", v: "6", fv: "6" },
          { name: "Cissè A.", v: "7", fv: "10 ⚽" }
        ],
        att: [
          { name: "Maldini", v: "6.5", fv: "6.5" },
          { name: "Thuram (C)", v: "7.5", fv: "11.5 ⚽" },
          { name: "Douvikas", v: "5", fv: "5" }
        ],
        bench: [
          { r: "P", name: "Provedel", v: "-", fv: "-" },
          { r: "P", name: "Paleari", v: "-", fv: "-" },
          { r: "D", name: "Zortea", v: "6", fv: "6 (Sub)" },
          { r: "C", name: "Samardzic", v: "-", fv: "-" },
          { r: "C", name: "Caqueret", v: "6", fv: "6" },
          { r: "D", name: "Gabbia", v: "-", fv: "-" },
          { r: "C", name: "Gudmundsson A.", v: "-", fv: "-" },
          { r: "A", name: "Kean", v: "-", fv: "-" },
          { r: "A", name: "Pinamonti", v: "5.5", fv: "5.5" },
          { r: "A", name: "De Ketelaere", v: "5.5", fv: "5 🟨" },
          { r: "D", name: "Bernasconi", v: "6", fv: "6" },
          { r: "C", name: "Ricci S.", v: "5.5", fv: "5.5" }
        ]
      },
      away11: {
        modulo: "3-5-2",
        por: [{ name: "Mandas", v: "7", fv: "7" }],
        dif: [
          { name: "Zappacosta", v: "6", fv: "6" },
          { name: "Pavlovic", v: "-", fv: "-" },
          { name: "Jimenez A.", v: "6.5", fv: "6.5" }
        ],
        cen: [
          { name: "Zaccagni", v: "-", fv: "-" },
          { name: "Diouf", v: "SV", fv: "SV" },
          { name: "Barella (C)", v: "6.5", fv: "6.5" },
          { name: "Calò", v: "6.5", fv: "6.5" },
          { name: "Mastantuono", v: "6", fv: "6" }
        ],
        att: [
          { name: "Esposito Se.", v: "5.5", fv: "5.5" },
          { name: "Adams C.", v: "6", fv: "6" }
        ],
        bench: [
          { r: "P", name: "Maignan", v: "6.5", fv: "5.5" },
          { r: "D", name: "Gaspar K.", v: "5.5", fv: "3.5 (Sub)" },
          { r: "D", name: "Spence", v: "6.5", fv: "7.5" },
          { r: "D", name: "Dodò", v: "-", fv: "-" },
          { r: "C", name: "Conceicao", v: "-", fv: "-" },
          { r: "C", name: "Liberali", v: "6", fv: "6 (Sub)" },
          { r: "A", name: "Colombo", v: "5.5", fv: "5.5" },
          { r: "A", name: "Kevin Carlos", v: "5.5", fv: "5.5" },
          { r: "A", name: "Martinez L.", v: "-", fv: "-" },
          { r: "D", name: "Rrahmani", v: "6", fv: "6" },
          { r: "A", name: "Sulemana K.", v: "-", fv: "-" },
          { r: "P", name: "Palmisani", v: "6.5", fv: "5.5" }
        ]
      }
    },

    // MATCH 4: VANNACHESTER CITY vs FC ETTANERA (2 - 1)
    {
      home: "VANNACHESTER CITY", away: "FC ETTANERA", score: "2 - 1", homeFanta: "72.5", awayFanta: "67.5",
      home11: {
        modulo: "4-4-2",
        por: [{ name: "Vicario", v: "6.5", fv: "4.5" }],
        dif: [
          { name: "Lucumì", v: "5", fv: "5" },
          { name: "Bremer", v: "6", fv: "8.5 ⚽🟨" },
          { name: "Hermoso", v: "7.5", fv: "11.5 ⚽" },
          { name: "Mina", v: "-", fv: "-" }
        ],
        cen: [
          { name: "Mora", v: "7", fv: "10 ⚽" },
          { name: "Paz N. (C)", v: "5", fv: "5" },
          { name: "De Bruyne", v: "6", fv: "6" },
          { name: "Fagioli", v: "6", fv: "6" }
        ],
        att: [
          { name: "Tourè E.", v: "5", fv: "5" },
          { name: "Hojlund", v: "5.5", fv: "5.5" }
        ],
        bench: [
          { r: "P", name: "De Gea", v: "5", fv: "3" },
          { r: "P", name: "Muric", v: "6", fv: "3" },
          { r: "D", name: "Vasquez", v: "4.5", fv: "4.5 (Sub)" },
          { r: "D", name: "Pavard", v: "SV", fv: "SV" },
          { r: "D", name: "Di Lorenzo", v: "-", fv: "-" },
          { r: "C", name: "Ferguson", v: "6.5", fv: "6.5" },
          { r: "C", name: "Chukwueze", v: "-", fv: "-" },
          { r: "C", name: "Lobotka", v: "-", fv: "-" },
          { r: "A", name: "Ekhator", v: "SV", fv: "SV" },
          { r: "A", name: "Diao", v: "-", fv: "-" },
          { r: "A", name: "Raspadori", v: "-", fv: "-" },
          { r: "A", name: "Santos A.", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "3-5-2",
        por: [{ name: "Carnesecchi", v: "7", fv: "9 🧤" }],
        dif: [
          { name: "Dragusin", v: "5", fv: "5" },
          { name: "Wesley", v: "6.5", fv: "6.5" },
          { name: "Scalvini", v: "6.5", fv: "6.5" }
        ],
        cen: [
          { name: "Alajbegovic", v: "6", fv: "6" },
          { name: "Ekkelenkamp", v: "6", fv: "6" },
          { name: "Baturina (C)", v: "5.5", fv: "5.5" },
          { name: "Isaksen", v: "6.5", fv: "6.5" },
          { name: "Zaniolo", v: "5.5", fv: "5.5" }
        ],
        att: [
          { name: "Davis K.", v: "5.5", fv: "5.5" },
          { name: "Ghedjemis", v: "6", fv: "6" }
        ],
        bench: [
          { r: "P", name: "Skorupski", v: "6.5", fv: "5.5" },
          { r: "P", name: "Sportiello", v: "-", fv: "-" },
          { r: "D", name: "Molina N.", v: "6.5", fv: "6.5" },
          { r: "D", name: "Valdepenas", v: "-", fv: "-" },
          { r: "C", name: "Bernabè", v: "-", fv: "-" },
          { r: "C", name: "Orsolini", v: "7", fv: "10 ⚽" },
          { r: "A", name: "Boga", v: "5.5", fv: "5.5" },
          { r: "A", name: "Bowie", v: "5.5", fv: "5.5" },
          { r: "A", name: "Bobcek", v: "6", fv: "6" },
          { r: "D", name: "Chalobah T.", v: "-", fv: "-" },
          { r: "D", name: "Hien", v: "-", fv: "-" },
          { r: "C", name: "Atta", v: "-", fv: "-" }
        ]
      }
    }
  ],
  10: [
    // MATCH 1: TOTORÍINO vs YOUNG GIRLS (0 - 2)
    {
      home: "TOTORÍINO", away: "YOUNG GIRLS", score: "0 - 2", homeFanta: "57", awayFanta: "74",
      home11: {
        modulo: "3-5-2",
        por: [{ name: "Mandas", v: "6.5", fv: "7.5 🧤" }],
        dif: [
          { name: "Spence", v: "5.5", fv: "5.5" },
          { name: "Zappacosta", v: "5", fv: "4.5 🟨" },
          { name: "Jimenez A.", v: "5", fv: "5" }
        ],
        cen: [
          { name: "Zaccagni", v: "-", fv: "-" },
          { name: "Liberali", v: "6", fv: "6" },
          { name: "Barella (C)", v: "7", fv: "7" },
          { name: "Calò", v: "5", fv: "4.5 🟨" },
          { name: "Mastantuono", v: "5", fv: "5" }
        ],
        att: [
          { name: "Esposito Se.", v: "5", fv: "5" },
          { name: "Adams C.", v: "6", fv: "6" }
        ],
        bench: [
          { r: "P", name: "Maignan", v: "6", fv: "5" },
          { r: "D", name: "Gaspar K.", v: "-", fv: "-" },
          { r: "C", name: "Saelemaekers", v: "-", fv: "-" },
          { r: "D", name: "Dodò", v: "-", fv: "-" },
          { r: "C", name: "Conceicao", v: "-", fv: "-" },
          { r: "C", name: "Diouf", v: "-", fv: "-" },
          { r: "A", name: "Tourè E.", v: "6", fv: "6 (Sub)" },
          { r: "A", name: "Kevin Carlos", v: "-", fv: "-" },
          { r: "A", name: "Martinez L.", v: "SV", fv: "SV" },
          { r: "D", name: "Rrahmani", v: "6.5", fv: "6.5" },
          { r: "A", name: "Sulemana K.", v: "-", fv: "-" },
          { r: "D", name: "Celik", v: "6", fv: "6" }
        ]
      },
      away11: {
        modulo: "3-5-2",
        por: [{ name: "Svilar", v: "7", fv: "6" }],
        dif: [
          { name: "Akanji", v: "6", fv: "6" },
          { name: "Bastoni", v: "5", fv: "5" },
          { name: "Tiago Gabriel", v: "5.5", fv: "5.5" }
        ],
        cen: [
          { name: "Frattesi", v: "7", fv: "10 ⚽" },
          { name: "Politano", v: "6.5", fv: "6.5" },
          { name: "Pulisic", v: "7.5", fv: "10.5 ⚽" },
          { name: "Modric", v: "7", fv: "7" },
          { name: "Cristante", v: "6.5", fv: "6.5" }
        ],
        att: [
          { name: "Krstovic (C)", v: "5.5", fv: "5.5" },
          { name: "Dybala", v: "6", fv: "6" }
        ],
        bench: [
          { r: "P", name: "Milinkovic-Savic", v: "6", fv: "7 🧤" },
          { r: "D", name: "Mancini", v: "6.5", fv: "6.5" },
          { r: "D", name: "Valeri", v: "5", fv: "4.5 🟨" },
          { r: "D", name: "N'Dicka", v: "6.5", fv: "6.5" },
          { r: "C", name: "Baldanzi", v: "6", fv: "6" },
          { r: "C", name: "Rowe", v: "6.5", fv: "7.5" },
          { r: "A", name: "Scamacca", v: "SV", fv: "SV" },
          { r: "A", name: "Yeboah J.", v: "5.5", fv: "5.5" },
          { r: "A", name: "Berardi", v: "5", fv: "5" },
          { r: "C", name: "Rodriguez Je.", v: "-", fv: "-" },
          { r: "A", name: "Raimondo", v: "-", fv: "-" },
          { r: "D", name: "Kossounou", v: "-", fv: "-" }
        ]
      }
    },

    // MATCH 2: FC ETTANERA vs FC SCROTONE (0 - 2)
    {
      home: "FC ETTANERA", away: "FC SCROTONE", score: "0 - 2", homeFanta: "65.5", awayFanta: "76",
      home11: {
        modulo: "3-5-2",
        por: [{ name: "Carnesecchi", v: "-", fv: "-" }],
        dif: [
          { name: "Dragusin", v: "4.5", fv: "4 🟨" },
          { name: "Wesley", v: "8", fv: "11" },
          { name: "Scalvini", v: "4", fv: "3.5 🟨" }
        ],
        cen: [
          { name: "Orsolini (C)", v: "5.5", fv: "5.5" },
          { name: "Ekkelenkamp", v: "6", fv: "6" },
          { name: "Isaksen", v: "6.5", fv: "7.5" },
          { name: "Alajbegovic", v: "5.5", fv: "5.5" },
          { name: "Baturina", v: "6.5", fv: "6.5" }
        ],
        att: [
          { name: "Davis K.", v: "-", fv: "-" },
          { name: "Ghedjemis", v: "5.5", fv: "5.5" }
        ],
        bench: [
          { r: "P", name: "Skorupski", v: "6.5", fv: "5.5 (Sub)" },
          { r: "P", name: "Sportiello", v: "5.5", fv: "1.5" },
          { r: "D", name: "Molina N.", v: "5.5", fv: "5.5" },
          { r: "D", name: "Valdepenas", v: "5.5", fv: "5.5" },
          { r: "C", name: "Bernabè", v: "-", fv: "-" },
          { r: "C", name: "Zaniolo", v: "7", fv: "11 ⚽" },
          { r: "A", name: "Boga", v: "SV", fv: "SV" },
          { r: "A", name: "Bowie", v: "5.5", fv: "5.5 (Sub)" },
          { r: "A", name: "Bobcek", v: "-", fv: "-" },
          { r: "D", name: "Chalobah T.", v: "-", fv: "-" },
          { r: "D", name: "Hien", v: "-", fv: "-" },
          { r: "C", name: "Atta", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "4-3-3",
        por: [{ name: "Meret", v: "-", fv: "-" }],
        dif: [
          { name: "Zortea", v: "6", fv: "9 ⚽" },
          { name: "Gabbia", v: "-", fv: "-" },
          { name: "Ramon", v: "7.5", fv: "11.5 ⚽" },
          { name: "Bellanova", v: "5", fv: "5" }
        ],
        cen: [
          { name: "Zambo Anguissa", v: "6", fv: "5.5 🟨" },
          { name: "Messias", v: "6.5", fv: "7.5" },
          { name: "Cissè A.", v: "7", fv: "9.5 ⚽🟨" }
        ],
        att: [
          { name: "De Ketelaere (C)", v: "7.5", fv: "14.5 ⚽⚽" },
          { name: "Pinamonti", v: "6", fv: "6" },
          { name: "Douvikas", v: "6", fv: "6" }
        ],
        bench: [
          { r: "P", name: "Provedel", v: "-", fv: "-" },
          { r: "P", name: "Paleari", v: "-", fv: "-" },
          { r: "A", name: "Maldini", v: "6.5", fv: "6.5" },
          { r: "C", name: "Samardzic", v: "-", fv: "-" },
          { r: "C", name: "Caqueret", v: "-", fv: "-" },
          { r: "C", name: "Thorstvedt", v: "5.5", fv: "5 🟨" },
          { r: "C", name: "Gudmundsson A.", v: "-", fv: "-" },
          { r: "A", name: "Kean", v: "-", fv: "-" },
          { r: "A", name: "Thuram", v: "7", fv: "8" },
          { r: "D", name: "Miranda J.", v: "-", fv: "-" },
          { r: "D", name: "Bernasconi", v: "SV", fv: "SV" },
          { r: "C", name: "Ricci S.", v: "6", fv: "6" }
        ]
      }
    },

    // MATCH 3: JAGERBOMBERAS vs VANNACHESTER CITY (3 - 2)
    {
      home: "JAGERBOMBERAS", away: "VANNACHESTER CITY", score: "3 - 2", homeFanta: "81", awayFanta: "74.5",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Martinez Jo.", v: "7", fv: "3" }],
        dif: [
          { name: "Kempf", v: "6", fv: "6" },
          { name: "Gallo", v: "5", fv: "5" },
          { name: "Valle", v: "SV", fv: "SV" },
          { name: "Dimarco (C)", v: "6.5", fv: "7.5" }
        ],
        cen: [
          { name: "Calhanoglu", v: "6.5", fv: "6.5" },
          { name: "Konè M.", v: "6.5", fv: "6.5" },
          { name: "McKennie", v: "6.5", fv: "6.5" }
        ],
        att: [
          { name: "Esposito F.P.", v: "8", fv: "17 ⚽⚽⚽" },
          { name: "Kolo Muani", v: "7", fv: "10 ⚽" },
          { name: "Adams A.", v: "5", fv: "5" }
        ],
        bench: [
          { r: "P", name: "Falcone", v: "6", fv: "3" },
          { r: "P", name: "Caprile", v: "6.5", fv: "4.5" },
          { r: "D", name: "Obert", v: "5.5", fv: "5.5 (Sub)" },
          { r: "D", name: "Kelly L.", v: "6.5", fv: "6.5" },
          { r: "D", name: "Marusic", v: "-", fv: "-" },
          { r: "C", name: "Douglas Luiz", v: "5.5", fv: "5.5" },
          { r: "C", name: "Mkhitaryan", v: "6", fv: "6" },
          { r: "C", name: "Odgaard", v: "6", fv: "6" },
          { r: "C", name: "Adzic", v: "-", fv: "-" },
          { r: "A", name: "Vitinha O.", v: "6", fv: "6" },
          { r: "A", name: "Zapata D.", v: "6", fv: "6" },
          { r: "A", name: "Bonny", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "4-4-2",
        por: [{ name: "Vicario", v: "6", fv: "7 🧤" }],
        dif: [
          { name: "Lucumi", v: "-", fv: "-" },
          { name: "Bremer", v: "6.5", fv: "6.5" },
          { name: "Hermoso", v: "6.5", fv: "6.5" },
          { name: "Vasquez", v: "6.5", fv: "6.5" }
        ],
        cen: [
          { name: "Mora", v: "7", fv: "10 ⚽" },
          { name: "Paz N. (C)", v: "6", fv: "6" },
          { name: "De Bruyne", v: "6.5", fv: "6.5" },
          { name: "Fagioli", v: "-", fv: "-" }
        ],
        att: [
          { name: "Colombo", v: "SV", fv: "SV" },
          { name: "Hojlund", v: "6", fv: "6" }
        ],
        bench: [
          { r: "P", name: "De Gea", v: "5.5", fv: "2.5" },
          { r: "P", name: "Muric", v: "6", fv: "4" },
          { r: "D", name: "Pavard", v: "5.5", fv: "5.5 (Sub)" },
          { r: "D", name: "Mina", v: "-", fv: "-" },
          { r: "D", name: "Di Lorenzo", v: "-", fv: "-" },
          { r: "C", name: "Ferguson", v: "6", fv: "6 (Sub)" },
          { r: "C", name: "Chukwueze", v: "-", fv: "-" },
          { r: "C", name: "Lobotka", v: "-", fv: "-" },
          { r: "A", name: "Ekhator", v: "-", fv: "-" },
          { r: "A", name: "Diao", v: "-", fv: "-" },
          { r: "A", name: "Raspadori", v: "6", fv: "6 (Sub)" },
          { r: "A", name: "Santos A.", v: "-", fv: "-" }
        ]
      }
    },

    // MATCH 4: BORUSSIA PDORTMUND vs NDICKAZZATE (3 - 6)
    {
      home: "BORUSSIA PDORTMUND", away: "NDICKAZZATE", score: "3 - 6", homeFanta: "79.5", awayFanta: "97",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Stankovic F.", v: "6", fv: "2" }],
        dif: [
          { name: "Carlos Augusto", v: "5.5", fv: "5 🟨" },
          { name: "Bisseck", v: "-", fv: "-" },
          { name: "Delprato", v: "5", fv: "5" },
          { name: "Couto", v: "7", fv: "9" }
        ],
        cen: [
          { name: "McTominay", v: "7", fv: "11 ⚽" },
          { name: "Moreira", v: "7", fv: "8" },
          { name: "Zielinski", v: "-", fv: "-" }
        ],
        att: [
          { name: "Pellegrino M.", v: "5", fv: "5" },
          { name: "Varela G. (C)", v: "8", fv: "15 ⚽⚽" },
          { name: "Laurientè", v: "6", fv: "6" }
        ],
        bench: [
          { r: "P", name: "Butez", v: "6", fv: "7 🧤" },
          { r: "D", name: "Solet", v: "6", fv: "5.5 🟨 (Sub)" },
          { r: "D", name: "Bartesaghi", v: "6", fv: "6" },
          { r: "D", name: "Kristensen T.", v: "-", fv: "-" },
          { r: "D", name: "Martin", v: "-", fv: "-" },
          { r: "C", name: "Bernardeschi", v: "6", fv: "5.5 🟨 (Sub)" },
          { r: "C", name: "Ederson D.S.", v: "5.5", fv: "5.5" },
          { r: "C", name: "Jones C.", v: "5", fv: "5" },
          { r: "A", name: "Castro S.", v: "-", fv: "-" },
          { r: "A", name: "Ramos G.", v: "7", fv: "10 ⚽" },
          { r: "A", name: "Simeone", v: "6", fv: "6" },
          { r: "C", name: "Mandragora", v: "5.5", fv: "5.5" }
        ]
      },
      away11: {
        modulo: "4-4-2",
        por: [{ name: "Bijlow", v: "6.5", fv: "7.5 🧤" }],
        dif: [
          { name: "Cambiaso", v: "6", fv: "6" },
          { name: "Ostigard", v: "6.5", fv: "6.5" },
          { name: "Gila", v: "6.5", fv: "6.5" },
          { name: "Vojvoda", v: "SV", fv: "SV" }
        ],
        cen: [
          { name: "Da Cunha", v: "7", fv: "10 ⚽" },
          { name: "Perrone", v: "6", fv: "6" },
          { name: "Taylor K.", v: "7", fv: "8" },
          { name: "Rabiot", v: "7.5", fv: "10.5" }
        ],
        att: [
          { name: "Soulè", v: "6.5", fv: "6.5" },
          { name: "Malen (C)", v: "9", fv: "22 ⚽⚽⚽⚽" }
        ],
        bench: [
          { r: "P", name: "Okoye", v: "6.5", fv: "5.5" },
          { r: "D", name: "Halhal", v: "4", fv: "4 (Sub)" },
          { r: "D", name: "Spinazzola", v: "6", fv: "6" },
          { r: "D", name: "Stones", v: "-", fv: "-" },
          { r: "C", name: "Vergara", v: "SV", fv: "SV" },
          { r: "C", name: "Gonzalez N.", v: "-", fv: "-" },
          { r: "C", name: "Colpani", v: "-", fv: "-" },
          { r: "C", name: "Vlasic", v: "5.5", fv: "5.5" },
          { r: "A", name: "Dovbyk", v: "-", fv: "-" },
          { r: "A", name: "Cutrone", v: "-", fv: "-" },
          { r: "A", name: "Piccoli", v: "SV", fv: "SV" },
          { r: "A", name: "Dia", v: "-", fv: "-" }
        ]
      }
    }
  ],
  11: [
    // MATCH 1: VANNACHESTER CITY vs BORUSSIA PDORTMUND (2 - 1)
    {
      home: "VANNACHESTER CITY", away: "BORUSSIA PDORTMUND", score: "2 - 1", homeFanta: "73.5", awayFanta: "66",
      home11: {
        modulo: "4-4-2",
        por: [{ name: "De Gea", v: "6.5", fv: "5.5" }],
        dif: [
          { name: "Pavard", v: "-", fv: "-" },
          { name: "Bremer", v: "5", fv: "5" },
          { name: "Hermoso", v: "7", fv: "7" },
          { name: "Vasquez", v: "5", fv: "5" }
        ],
        cen: [
          { name: "Mora", v: "7", fv: "8" },
          { name: "Paz N. (C)", v: "8", fv: "13 ⚽" },
          { name: "De Bruyne", v: "-", fv: "-" },
          { name: "Fagioli", v: "5", fv: "5" }
        ],
        att: [
          { name: "Raspadori", v: "-", fv: "-" },
          { name: "Hojlund", v: "5", fv: "5" }
        ],
        bench: [
          { r: "P", name: "Vicario", v: "5.5", fv: "2.5" },
          { r: "P", name: "Muric", v: "7", fv: "9 🧤" },
          { r: "D", name: "Lucumi", v: "6", fv: "6 (Sub)" },
          { r: "D", name: "Di Lorenzo", v: "-", fv: "-" },
          { r: "D", name: "Mina", v: "-", fv: "-" },
          { r: "C", name: "Ferguson", v: "5.5", fv: "5.5 (Sub)" },
          { r: "C", name: "Chukwueze", v: "-", fv: "-" },
          { r: "C", name: "Lobotka", v: "-", fv: "-" },
          { r: "A", name: "Diao", v: "-", fv: "-" },
          { r: "A", name: "Ekhator", v: "6", fv: "6 (Sub)" },
          { r: "A", name: "Santos A.", v: "-", fv: "-" },
          { r: "C", name: "Thuram K.", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "4-4-2",
        por: [{ name: "Butez", v: "6", fv: "7 🧤" }],
        dif: [
          { name: "Carlos Augusto", v: "6.5", fv: "6 🟨" },
          { name: "Bisseck", v: "6.5", fv: "6.5" },
          { name: "Delprato", v: "5", fv: "4.5 🟨" },
          { name: "Couto", v: "6.5", fv: "6.5" }
        ],
        cen: [
          { name: "McTominay", v: "5.5", fv: "5.5" },
          { name: "Moreira", v: "6.5", fv: "6 🟨" },
          { name: "Zielinski", v: "6", fv: "6" },
          { name: "Ederson D.S.", v: "SV", fv: "SV" }
        ],
        att: [
          { name: "Ramos G.", v: "5.5", fv: "5.5" },
          { name: "Varela G. (C)", v: "5.5", fv: "5.5" }
        ],
        bench: [
          { r: "P", name: "Stankovic F.", v: "7.5", fv: "9.5 🧤" },
          { r: "D", name: "Solet", v: "6.5", fv: "6.5" },
          { r: "D", name: "Bartesaghi", v: "-", fv: "-" },
          { r: "D", name: "Kristensen T.", v: "6", fv: "6" },
          { r: "D", name: "Martin", v: "-", fv: "-" },
          { r: "C", name: "Bernardeschi", v: "5.5", fv: "5.5 (Sub)" },
          { r: "C", name: "Jones C.", v: "6.5", fv: "6.5" },
          { r: "C", name: "Mandragora", v: "6", fv: "6" },
          { r: "A", name: "Pellegrino M.", v: "5.5", fv: "5.5" },
          { r: "A", name: "Simeone", v: "6", fv: "6" },
          { r: "A", name: "Laurientè", v: "5.5", fv: "5.5" },
          { r: "A", name: "Castro S.", v: "6.5", fv: "9.5 ⚽" }
        ]
      }
    },

    // MATCH 2: NDICKAZZATE vs TOTORÍINO (4 - 2)
    {
      home: "NDICKAZZATE", away: "TOTORÍINO", score: "4 - 2", homeFanta: "84", awayFanta: "77",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Bijlow", v: "5.5", fv: "1.5" }],
        dif: [
          { name: "Cambiaso", v: "6.5", fv: "6.5" },
          { name: "Stones", v: "6", fv: "6" },
          { name: "Gila", v: "6.5", fv: "6.5" },
          { name: "Vojvoda", v: "6", fv: "6" }
        ],
        cen: [
          { name: "Da Cunha", v: "6.5", fv: "6 🟨" },
          { name: "Rabiot", v: "7", fv: "11 ⚽" },
          { name: "Taylor K.", v: "-", fv: "-" }
        ],
        att: [
          { name: "Soulè", v: "8", fv: "15 ⚽⚽" },
          { name: "Malen (C)", v: "7.5", fv: "11.5 ⚽" },
          { name: "Piccoli", v: "5.5", fv: "5.5" }
        ],
        bench: [
          { r: "P", name: "Okoye", v: "6.5", fv: "7.5 🧤" },
          { r: "D", name: "Halhal", v: "6", fv: "6" },
          { r: "D", name: "Spinazzola", v: "6.5", fv: "6.5" },
          { r: "D", name: "Ostigard", v: "-", fv: "-" },
          { r: "C", name: "Perrone", v: "6", fv: "6 (Sub)" },
          { r: "C", name: "Gonzalez N.", v: "-", fv: "-" },
          { r: "C", name: "Colpani", v: "-", fv: "-" },
          { r: "C", name: "Vlasic", v: "5.5", fv: "5.5" },
          { r: "C", name: "Vergara", v: "-", fv: "-" },
          { r: "A", name: "Dovbyk", v: "-", fv: "-" },
          { r: "A", name: "Cutrone", v: "-", fv: "-" },
          { r: "A", name: "Dia", v: "5.5", fv: "5.5" }
        ]
      },
      away11: {
        modulo: "3-5-2",
        por: [{ name: "Mandas", v: "7", fv: "6" }],
        dif: [
          { name: "Spence", v: "-", fv: "-" },
          { name: "Rrahmani", v: "6", fv: "6" },
          { name: "Jimenez A.", v: "5", fv: "5" }
        ],
        cen: [
          { name: "Zaccagni", v: "7", fv: "9" },
          { name: "Liberali", v: "6", fv: "6" },
          { name: "Barella (C)", v: "7.5", fv: "7 🟨" },
          { name: "Calò", v: "6.5", fv: "6.5" },
          { name: "Mastantuono", v: "5", fv: "5" }
        ],
        att: [
          { name: "Martinez L.", v: "7.5", fv: "10.5 ⚽" },
          { name: "Adams C.", v: "7", fv: "10 ⚽" }
        ],
        bench: [
          { r: "P", name: "Maignan", v: "6", fv: "7 🧤" },
          { r: "D", name: "Gaspar K.", v: "5", fv: "4.5 🟨 (Sub)" },
          { r: "C", name: "Saelemaekers", v: "-", fv: "-" },
          { r: "D", name: "Dodò", v: "-", fv: "-" },
          { r: "C", name: "Conceicao", v: "5.5", fv: "5.5" },
          { r: "C", name: "Diouf", v: "7", fv: "8" },
          { r: "A", name: "Tourè E.", v: "5.5", fv: "5.5" },
          { r: "A", name: "Kevin Carlos", v: "-", fv: "-" },
          { r: "A", name: "Esposito Se.", v: "5.5", fv: "5.5" },
          { r: "D", name: "Zappacosta", v: "6", fv: "6" },
          { r: "A", name: "Sulemana K.", v: "-", fv: "-" },
          { r: "D", name: "Celik", v: "5.5", fv: "5.5" }
        ]
      }
    },

    // MATCH 3: YOUNG GIRLS vs FC ETTANERA (1 - 2)
    {
      home: "YOUNG GIRLS", away: "FC ETTANERA", score: "1 - 2", homeFanta: "68", awayFanta: "77",
      home11: {
        modulo: "3-5-2",
        por: [{ name: "Svilar", v: "6", fv: "7 🧤" }],
        dif: [
          { name: "Akanji", v: "6.5", fv: "6.5" },
          { name: "Bastoni", v: "-", fv: "-" },
          { name: "Mancini", v: "-", fv: "-" }
        ],
        cen: [
          { name: "Frattesi", v: "6.5", fv: "6.5" },
          { name: "Politano", v: "5.5", fv: "5.5" },
          { name: "Pulisic", v: "5.5", fv: "5.5" },
          { name: "Cristante", v: "6.5", fv: "6.5" },
          { name: "Rowe", v: "6", fv: "6" }
        ],
        att: [
          { name: "Krstovic (C)", v: "7", fv: "11 ⚽" },
          { name: "Dybala", v: "6", fv: "6" }
        ],
        bench: [
          { r: "P", name: "Milinkovic-Savic", v: "6", fv: "7 🧤" },
          { r: "D", name: "Tiago Gabriel", v: "-", fv: "-" },
          { r: "D", name: "Valeri", v: "-", fv: "-" },
          { r: "D", name: "N'Dicka", v: "6.5", fv: "6.5 (Sub)" },
          { r: "C", name: "Baldanzi", v: "-", fv: "-" },
          { r: "C", name: "Modric", v: "5.5", fv: "5.5" },
          { r: "A", name: "Scamacca", v: "-", fv: "-" },
          { r: "A", name: "Yeboah J.", v: "5", fv: "5" },
          { r: "A", name: "Berardi", v: "5.5", fv: "5.5" },
          { r: "C", name: "Rodriguez Je.", v: "-", fv: "-" },
          { r: "A", name: "Raimondo", v: "-", fv: "-" },
          { r: "D", name: "Kossounou", v: "-", fv: "-" }
        ]
      },
      away11: {
        modulo: "4-5-1",
        por: [{ name: "Skorupski", v: "7", fv: "8 🧤" }],
        dif: [
          { name: "Dragusin", v: "5", fv: "5" },
          { name: "Wesley", v: "6.5", fv: "6.5" },
          { name: "Scalvini", v: "6.5", fv: "6.5" },
          { name: "Molina N.", v: "-", fv: "-" }
        ],
        cen: [
          { name: "Orsolini (C)", v: "6", fv: "6" },
          { name: "Zaniolo", v: "7", fv: "8" },
          { name: "Isaksen", v: "7", fv: "11 ⚽" },
          { name: "Ekkelenkamp", v: "6.5", fv: "6 🟨" },
          { name: "Baturina", v: "5.5", fv: "5.5" }
        ],
        att: [
          { name: "Ghedjemis", v: "7", fv: "7" }
        ],
        bench: [
          { r: "P", name: "Carnesecchi", v: "-", fv: "-" },
          { r: "P", name: "Sportiello", v: "6.5", fv: "5.5" },
          { r: "A", name: "Davis K.", v: "-", fv: "-" },
          { r: "D", name: "Valdepenas", v: "5.5", fv: "5.5 (Sub)" },
          { r: "C", name: "Bernabè", v: "5.5", fv: "5.5" },
          { r: "C", name: "Alajbegovic", v: "5.5", fv: "5.5" },
          { r: "A", name: "Boga", v: "-", fv: "-" },
          { r: "A", name: "Bowie", v: "5.5", fv: "5.5" },
          { r: "A", name: "Bobcek", v: "8", fv: "18 ⚽⚽⚽" },
          { r: "D", name: "Chalobah T.", v: "6", fv: "6" },
          { r: "D", name: "Hien", v: "-", fv: "-" },
          { r: "C", name: "Atta", v: "SV", fv: "SV" }
        ]
      }
    },

    // MATCH 4: FC SCROTONE vs JAGERBOMBERAS (2 - 0)
    {
      home: "FC SCROTONE", away: "JAGERBOMBERAS", score: "2 - 0", homeFanta: "77", awayFanta: "62",
      home11: {
        modulo: "4-3-3",
        por: [{ name: "Meret", v: "-", fv: "-" }],
        dif: [
          { name: "Zortea", v: "5.5", fv: "5 🟨" },
          { name: "Gabbia", v: "-", fv: "-" },
          { name: "Ramon", v: "7", fv: "7" },
          { name: "Bellanova", v: "6.5", fv: "6.5" }
        ],
        cen: [
          { name: "Zambo Anguissa", v: "6", fv: "6" },
          { name: "Messias", v: "5", fv: "5" },
          { name: "Cissè A.", v: "6", fv: "6" }
        ],
        att: [
          { name: "De Ketelaere (C)", v: "5.5", fv: "5.5" },
          { name: "Thuram", v: "7.5", fv: "14.5 ⚽⚽" },
          { name: "Douvikas", v: "8", fv: "14 ⚽⚽" }
        ],
        bench: [
          { r: "P", name: "Provedel", v: "7", fv: "8 🧤 (Sub)" },
          { r: "P", name: "Paleari", v: "-", fv: "-" },
          { r: "A", name: "Maldini", v: "6", fv: "5.5 🟨" },
          { r: "C", name: "Samardzic", v: "-", fv: "-" },
          { r: "C", name: "Caqueret", v: "-", fv: "-" },
          { r: "C", name: "Gudmundsson A.", v: "6", fv: "6" },
          { r: "C", name: "Thorstvedt", v: "6", fv: "6" },
          { r: "A", name: "Kean", v: "-", fv: "-" },
          { r: "A", name: "Pinamonti", v: "5.5", fv: "5.5" },
          { r: "D", name: "Miranda J.", v: "-", fv: "-" },
          { r: "D", name: "Bernasconi", v: "-", fv: "-" },
          { r: "C", name: "Ricci S.", v: "6", fv: "6 (Sub)" }
        ]
      },
      away11: {
        modulo: "4-3-3",
        por: [{ name: "Martinez Jo.", v: "-", fv: "-" }],
        dif: [
          { name: "Kempf", v: "6", fv: "6" },
          { name: "Gallo", v: "5.5", fv: "5.5" },
          { name: "Obert", v: "6", fv: "6" },
          { name: "Dimarco (C)", v: "6.5", fv: "6.5" }
        ],
        cen: [
          { name: "Douglas Luiz", v: "-", fv: "-" },
          { name: "Konè M.", v: "6.5", fv: "7.5" },
          { name: "McKennie", v: "5.5", fv: "5.5" }
        ],
        att: [
          { name: "Esposito F.P.", v: "6", fv: "6" },
          { name: "Kolo Muani", v: "4", fv: "3 🟥" },
          { name: "Adams A.", v: "5.5", fv: "5.5" }
        ],
        bench: [
          { r: "P", name: "Falcone", v: "6", fv: "4 (Sub)" },
          { r: "P", name: "Caprile", v: "4.5", fv: "3.5" },
          { r: "D", name: "Valle", v: "6", fv: "5.5 🟨" },
          { r: "D", name: "Kelly L.", v: "-", fv: "-" },
          { r: "D", name: "Marusic", v: "-", fv: "-" },
          { r: "C", name: "Mkhitaryan", v: "-", fv: "-" },
          { r: "C", name: "Odgaard", v: "5.5", fv: "5 🟨 (Sub)" },
          { r: "C", name: "Calhanoglu", v: "-", fv: "-" },
          { r: "C", name: "Adzic", v: "-", fv: "-" },
          { r: "A", name: "Vitinha O.", v: "5.5", fv: "5.5" },
          { r: "A", name: "Zapata D.", v: "5.5", fv: "5.5" },
          { r: "A", name: "Bonny", v: "-", fv: "-" }
        ]
      }
    }
  ]
};