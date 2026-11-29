// Startdaten der Kampagne (wird geladen, solange der Worker noch nichts gespeichert hat)
window.DATA={
 "map": {
  "image": "assets/Map.jpeg",
  "showLabels": false
 },
 "factions": [
  {
   "id": "protektoren",
   "name": "Protektoren der Red Scar",
   "icon": "assets/icons/protektoren.webp",
   "color": "#d9534f",
   "vp": 0
  },
  {
   "id": "verheerer",
   "name": "Verheerer von Inquisitorin Vael",
   "icon": "assets/icons/verheerer.webp",
   "color": "#9b6bd6",
   "vp": 0
  },
  {
   "id": "kriegstreiber",
   "name": "Kriegstreiber",
   "icon": "assets/icons/kriegstreiber.webp",
   "color": "#e08a2e",
   "vp": 0
  },
  {
   "id": "soeldner",
   "name": "Söldner zum Einspringen",
   "icon": "",
   "color": "#9a9a9a",
   "mercenary": true
  },
  {
   "id": "spielleitung",
   "name": "Spielleitung",
   "icon": "",
   "color": "#c8a24a",
   "leader": true
  }
 ],
 "sectors": [
  {
   "id": "fw",
   "name": "Ferne Welten",
   "bonus": "Platzhalter: Bonus für die Kontrolle des Sektors."
  },
  {
   "id": "sw",
   "name": "Schneisenwelten",
   "bonus": "Platzhalter: Bonus für die Kontrolle des Sektors."
  },
  {
   "id": "ah",
   "name": "Angels Halo",
   "bonus": "Platzhalter: Bonus für die Kontrolle des Sektors."
  },
  {
   "id": "ew",
   "name": "Expansionswelten",
   "bonus": "Platzhalter: Bonus für die Kontrolle des Sektors."
  },
  {
   "id": "pw",
   "name": "Plünderwelten",
   "bonus": "Platzhalter: Bonus für die Kontrolle des Sektors."
  }
 ],
 "planets": [
  {
   "id": "firith",
   "name": "Firith",
   "sector": "fw",
   "x": 8.7,
   "y": 13.3,
   "owner": "verheerer",
   "strength": 1,
   "properties": [
    {
     "title": "Welttyp",
     "text": "Platzhalter: Beschreibung der Welt."
    }
   ],
   "history": [
    {
     "date": "Runde 1",
     "title": "Beginn der Kampagne",
     "text": "Platzhalter für den Verlauf.",
     "images": []
    }
   ]
  },
  {
   "id": "tarsus",
   "name": "Tarsus",
   "sector": "fw",
   "x": 28,
   "y": 13.8,
   "owner": "verheerer",
   "strength": 1,
   "properties": [
    {
     "title": "Welttyp",
     "text": "Platzhalter: Beschreibung der Welt."
    }
   ],
   "history": [
    {
     "date": "Runde 1",
     "title": "Beginn der Kampagne",
     "text": "Platzhalter für den Verlauf.",
     "images": []
    }
   ]
  },
  {
   "id": "grendals-reach",
   "name": "Grendals Reach",
   "sector": "sw",
   "x": 17.8,
   "y": 37,
   "owner": "kriegstreiber",
   "strength": 1,
   "properties": [
    {
     "title": "Welttyp",
     "text": "Platzhalter: Beschreibung der Welt."
    }
   ],
   "history": [
    {
     "date": "Runde 1",
     "title": "Beginn der Kampagne",
     "text": "Platzhalter für den Verlauf.",
     "images": []
    }
   ]
  },
  {
   "id": "vitria",
   "name": "Vitria",
   "sector": "sw",
   "x": 21.4,
   "y": 57.4,
   "owner": "verheerer",
   "strength": 1,
   "properties": [
    {
     "title": "Welttyp",
     "text": "Platzhalter: Beschreibung der Welt."
    }
   ],
   "history": [
    {
     "date": "Runde 1",
     "title": "Beginn der Kampagne",
     "text": "Platzhalter für den Verlauf.",
     "images": []
    }
   ]
  },
  {
   "id": "krastellan",
   "name": "Krastellan",
   "sector": "sw",
   "x": 13.5,
   "y": 76.5,
   "owner": "verheerer",
   "strength": 1,
   "properties": [
    {
     "title": "Welttyp",
     "text": "Platzhalter: Beschreibung der Welt."
    }
   ],
   "history": [
    {
     "date": "Runde 1",
     "title": "Beginn der Kampagne",
     "text": "Platzhalter für den Verlauf.",
     "images": []
    }
   ]
  },
  {
   "id": "cryptus",
   "name": "Cryptus",
   "sector": "ah",
   "x": 41,
   "y": 52,
   "owner": "verheerer",
   "strength": 2,
   "properties": [
    {
     "title": "Welttyp",
     "text": "Platzhalter: Beschreibung der Welt."
    }
   ],
   "history": [
    {
     "date": "Runde 1",
     "title": "Beginn der Kampagne",
     "text": "Platzhalter für den Verlauf.",
     "images": []
    }
   ]
  },
  {
   "id": "baal",
   "name": "Baal",
   "sector": "ah",
   "x": 57.7,
   "y": 44,
   "owner": "protektoren",
   "strength": 2,
   "properties": [
    {
     "title": "Welttyp",
     "text": "Platzhalter: Beschreibung der Welt."
    }
   ],
   "history": [
    {
     "date": "Runde 1",
     "title": "Beginn der Kampagne",
     "text": "Platzhalter für den Verlauf.",
     "images": []
    }
   ]
  },
  {
   "id": "gavendor",
   "name": "Gavendor",
   "sector": "ah",
   "x": 66,
   "y": 18,
   "owner": "protektoren",
   "strength": 1,
   "properties": [
    {
     "title": "Welttyp",
     "text": "Platzhalter: Beschreibung der Welt."
    }
   ],
   "history": [
    {
     "date": "Runde 1",
     "title": "Beginn der Kampagne",
     "text": "Platzhalter für den Verlauf.",
     "images": []
    }
   ]
  },
  {
   "id": "anvilius",
   "name": "Anvilius",
   "sector": "ew",
   "x": 91,
   "y": 20,
   "owner": null,
   "strength": 0,
   "properties": [
    {
     "title": "Welttyp",
     "text": "Platzhalter: Beschreibung der Welt."
    }
   ],
   "history": [
    {
     "date": "Runde 1",
     "title": "Beginn der Kampagne",
     "text": "Platzhalter für den Verlauf.",
     "images": []
    }
   ]
  },
  {
   "id": "seversuns",
   "name": "Seversuns",
   "sector": "ew",
   "x": 75.7,
   "y": 52,
   "owner": "kriegstreiber",
   "strength": 2,
   "properties": [
    {
     "title": "Welttyp",
     "text": "Platzhalter: Beschreibung der Welt."
    }
   ],
   "history": [
    {
     "date": "Runde 1",
     "title": "Beginn der Kampagne",
     "text": "Platzhalter für den Verlauf.",
     "images": []
    }
   ]
  },
  {
   "id": "dsandri",
   "name": "Dsandri",
   "sector": "ew",
   "x": 92.4,
   "y": 56,
   "owner": "protektoren",
   "strength": 1,
   "properties": [
    {
     "title": "Welttyp",
     "text": "Platzhalter: Beschreibung der Welt."
    }
   ],
   "history": [
    {
     "date": "Runde 1",
     "title": "Beginn der Kampagne",
     "text": "Platzhalter für den Verlauf.",
     "images": []
    }
   ]
  },
  {
   "id": "scitopha",
   "name": "Scitopha",
   "sector": "pw",
   "x": 41.9,
   "y": 79.7,
   "owner": "kriegstreiber",
   "strength": 2,
   "properties": [
    {
     "title": "Welttyp",
     "text": "Platzhalter: Beschreibung der Welt."
    }
   ],
   "history": [
    {
     "date": "Runde 1",
     "title": "Beginn der Kampagne",
     "text": "Platzhalter für den Verlauf.",
     "images": []
    }
   ]
  },
  {
   "id": "perdita",
   "name": "Perdita",
   "sector": "pw",
   "x": 61.3,
   "y": 77.6,
   "owner": null,
   "strength": 0,
   "properties": [
    {
     "title": "Welttyp",
     "text": "Platzhalter: Beschreibung der Welt."
    }
   ],
   "history": [
    {
     "date": "Runde 1",
     "title": "Beginn der Kampagne",
     "text": "Platzhalter für den Verlauf.",
     "images": []
    }
   ]
  }
 ],
 "players": [
  {
   "id": "p1",
   "name": "Daniel",
   "faction": "protektoren",
   "army": "Blood Angels",
   "field": true,
   "mobile": true,
   "rules": false,
   "tgm": false
  },
  {
   "id": "p2",
   "name": "Christoph",
   "faction": "protektoren",
   "army": "Blood Angels",
   "field": true,
   "mobile": true,
   "rules": false,
   "tgm": false
  },
  {
   "id": "p3",
   "name": "Matthias",
   "faction": "protektoren",
   "army": "Dark Angels",
   "field": true,
   "mobile": true,
   "rules": false,
   "tgm": false
  },
  {
   "id": "p4",
   "name": "Christian",
   "faction": "protektoren",
   "army": "Death Corps",
   "field": true,
   "mobile": true,
   "rules": false,
   "tgm": false
  },
  {
   "id": "p5",
   "name": "Faton",
   "faction": "protektoren",
   "army": "Mantis Warriors",
   "field": true,
   "mobile": true,
   "rules": false,
   "tgm": true
  },
  {
   "id": "p6",
   "name": "Stephan",
   "faction": "protektoren",
   "army": "Grey Knights",
   "field": false,
   "mobile": true,
   "rules": false,
   "tgm": false
  },
  {
   "id": "p7",
   "name": "Malte",
   "faction": "verheerer",
   "army": "Custodes",
   "field": true,
   "mobile": false,
   "rules": false,
   "tgm": false
  },
  {
   "id": "p8",
   "name": "Marc",
   "faction": "verheerer",
   "army": "Death Corps",
   "field": false,
   "mobile": true,
   "rules": false,
   "tgm": false
  },
  {
   "id": "p9",
   "name": "Jonas",
   "faction": "verheerer",
   "army": "Tyraniden",
   "field": false,
   "mobile": true,
   "rules": false,
   "tgm": false
  },
  {
   "id": "p10",
   "name": "Niklas",
   "faction": "verheerer",
   "army": "Guard",
   "field": true,
   "mobile": true,
   "rules": false,
   "tgm": false
  },
  {
   "id": "p11",
   "name": "Marec",
   "faction": "verheerer",
   "army": "Black Templars",
   "field": false,
   "mobile": true,
   "rules": false,
   "tgm": false
  },
  {
   "id": "p12",
   "name": "David",
   "faction": "verheerer",
   "army": "Necrons",
   "field": true,
   "mobile": true,
   "rules": false,
   "tgm": false
  },
  {
   "id": "p13",
   "name": "André",
   "faction": "verheerer",
   "army": "Tau",
   "field": false,
   "mobile": true,
   "rules": false,
   "tgm": true
  },
  {
   "id": "p14",
   "name": "Richard",
   "faction": "kriegstreiber",
   "army": "Dark Angels",
   "field": true,
   "mobile": true,
   "rules": false,
   "tgm": false
  },
  {
   "id": "p15",
   "name": "Bas",
   "faction": "kriegstreiber",
   "army": "Aeldari",
   "field": false,
   "mobile": true,
   "rules": false,
   "tgm": true
  },
  {
   "id": "p16",
   "name": "Fabian",
   "faction": "kriegstreiber",
   "army": "Necrons",
   "field": false,
   "mobile": true,
   "rules": false,
   "tgm": true
  },
  {
   "id": "p17",
   "name": "Lukas",
   "faction": "kriegstreiber",
   "army": "Genestealers",
   "field": true,
   "mobile": true,
   "rules": false,
   "tgm": false
  },
  {
   "id": "p18",
   "name": "Sebastian",
   "faction": "kriegstreiber",
   "army": "Tyraniden",
   "field": true,
   "mobile": true,
   "rules": false,
   "tgm": false
  },
  {
   "id": "p19",
   "name": "Matthias",
   "faction": "kriegstreiber",
   "army": "Orks",
   "field": true,
   "mobile": true,
   "rules": false,
   "tgm": false
  },
  {
   "id": "p20",
   "name": "Barth",
   "faction": "kriegstreiber",
   "army": "Thousand Sons",
   "field": false,
   "mobile": false,
   "rules": false,
   "tgm": true
  },
  {
   "id": "p21",
   "name": "Markus",
   "faction": "soeldner",
   "army": "Space Wolves",
   "field": true,
   "mobile": true,
   "rules": false,
   "tgm": false
  },
  {
   "id": "p22",
   "name": "Mo",
   "faction": "soeldner",
   "army": "Aeldari",
   "field": false,
   "mobile": false,
   "rules": false,
   "tgm": true
  },
  {
   "id": "p23",
   "name": "Hendrik",
   "faction": "spielleitung",
   "army": "Iron Warriors, Imperial Knights",
   "field": true,
   "mobile": true,
   "rules": false,
   "tgm": true
  },
  {
   "id": "p24",
   "name": "Dirk",
   "faction": "spielleitung",
   "army": "Tau, Votann, Tyraniden",
   "field": true,
   "mobile": true,
   "rules": false,
   "tgm": false
  }
 ],
 "improvements": [],
 "phases": [
  {"name": "Phase 3", "note": "Last Call 17.11 – geschlossen", "attacks": {"protektoren": 0, "verheerer": 1, "kriegstreiber": 0}, "matches": [
   {"type": "undefended", "planet": "perdita", "primary": false, "a": ["p16"], "b": [], "winner": null, "note": ""},
   {"type": "battle", "planet": "gavendor", "primary": false, "a": ["p9"], "b": ["p1"], "winner": null, "note": ""},
   {"type": "battle", "planet": "tarsus", "primary": false, "a": [{"name": "Dominik", "army": "?", "faction": "protektoren"}], "b": ["p13"], "winner": null, "note": ""},
   {"type": "battle", "planet": "tarsus", "primary": false, "a": ["p20"], "b": ["p10"], "winner": null, "note": ""},
   {"type": "battle", "planet": "grendals-reach", "primary": false, "a": ["p8"], "b": ["p20"], "winner": null, "note": "Anfang Dezember nachgetragen"}
  ]},
  {"name": "Phase 2", "note": "gespielt", "attacks": {}, "matches": [
   {"type": "battle", "planet": "baal", "primary": true, "a": ["p12", "p9"], "b": ["p2", "p6"], "winner": "protektoren", "note": ""},
   {"type": "battle", "planet": "cryptus", "primary": true, "a": ["p4", "p3"], "b": ["p10", "p13"], "winner": "verheerer", "note": ""},
   {"type": "battle", "planet": "krastellan", "primary": true, "a": ["p19", "p14"], "b": ["p8", "p7"], "winner": "kriegstreiber", "note": ""},
   {"type": "battle", "planet": "firith", "primary": false, "a": ["p2"], "b": ["p12"], "winner": "protektoren", "note": ""},
   {"type": "battle", "planet": "vitria", "primary": false, "a": ["p18"], "b": ["p10"], "winner": "kriegstreiber", "note": ""},
   {"type": "battle", "planet": "vitria", "primary": false, "a": ["p3"], "b": ["p12"], "winner": "verheerer", "note": ""},
   {"type": "battle", "planet": "anvilius", "primary": false, "a": ["p4"], "b": ["p18"], "winner": "kriegstreiber", "note": ""}
  ]}
 ]
};
