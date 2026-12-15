// Modèles vierges de contrôle, sans données chantier. Source : classeur de définitions fourni.
export const builtinTemplates = [
 {
  "id": "xlsx:Dalle Portée",
  "name": "Dalle Portée",
  "version": 1,
  "fields": [
   {
    "id": "r2",
    "label": "NOM DU CHANTIER",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%PROJECTNAME%",
    "expected": "",
    "sourceRow": 2
   },
   {
    "id": "r3",
    "label": "DALLE PORTEE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 3
   },
   {
    "id": "r4",
    "label": "PLANS N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%MAPNAME%",
    "expected": "",
    "sourceRow": 4
   },
   {
    "id": "r5",
    "label": "PLANS D'ARMATURE N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 5
   },
   {
    "id": "r6",
    "label": "PREPARATION PLATEFORME",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 6
   },
   {
    "id": "r7",
    "label": "Altimétrie",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 7
   },
   {
    "id": "r8",
    "label": "Formes de pentes/ Planéité",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 8
   },
   {
    "id": "r9",
    "label": "Réservations",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 9
   },
   {
    "id": "r10",
    "label": "ARMATURE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 10
   },
   {
    "id": "r11",
    "label": "Longueur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 11
   },
   {
    "id": "r12",
    "label": "Diamètre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 12
   },
   {
    "id": "r13",
    "label": "Nombre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 13
   },
   {
    "id": "r14",
    "label": "Enrobage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 14
   },
   {
    "id": "r15",
    "label": "Attentes",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 15
   },
   {
    "id": "r16",
    "label": "Position (x,y,z)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 16
   },
   {
    "id": "r17",
    "label": "Type de treillis Soudé inférieur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 17
   },
   {
    "id": "r18",
    "label": "Type de treillis Soudé supérieur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 18
   },
   {
    "id": "r19",
    "label": "Recouvrement",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 19
   },
   {
    "id": "r20",
    "label": "Acier de liaison (Brins start, U)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 20
   },
   {
    "id": "r21",
    "label": "BETON",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 21
   },
   {
    "id": "r22",
    "label": "Type du béton",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 22
   },
   {
    "id": "r23",
    "label": "Etalement au cône",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "Non réalisé"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 23
   },
   {
    "id": "r24",
    "label": "Etat de surface après coulage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 24
   },
   {
    "id": "r25",
    "label": "Planéité",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 25
   },
   {
    "id": "r26",
    "label": "OBSERVATIONS EVENTUELLES",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 26
   },
   {
    "id": "r27",
    "label": "Ouverture d'une fiche de non-conformité ?",
    "type": "MC",
    "choices": [
     "Oui",
     "Non"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 27
   },
   {
    "id": "r28",
    "label": "DATE",
    "type": "D",
    "choices": [],
    "required": false,
    "defaultValue": "%DATE%",
    "expected": "",
    "sourceRow": 28
   },
   {
    "id": "r29",
    "label": "RESPONSABLE",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%USERFULLNAME%",
    "expected": "",
    "sourceRow": 29
   },
   {
    "id": "r30",
    "label": "SIGNATURE",
    "type": "SIGN",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 30
   }
  ]
 },
 {
  "id": "xlsx:Longrines",
  "name": "Longrines",
  "version": 1,
  "fields": [
   {
    "id": "r2",
    "label": "NOM DU CHANTIER",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%PROJECTNAME%",
    "expected": "",
    "sourceRow": 2
   },
   {
    "id": "r3",
    "label": "LONGRINES",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 3
   },
   {
    "id": "r4",
    "label": "PLANS N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%MAPNAME%",
    "expected": "",
    "sourceRow": 4
   },
   {
    "id": "r5",
    "label": "PLANS D'ARMATURE N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 5
   },
   {
    "id": "r6",
    "label": "N° DE LOGRINES",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 6
   },
   {
    "id": "r7",
    "label": "POSITIONS",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 7
   },
   {
    "id": "r8",
    "label": "Implantation",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 8
   },
   {
    "id": "r9",
    "label": "Section",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 9
   },
   {
    "id": "r10",
    "label": "Réservations",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 10
   },
   {
    "id": "r11",
    "label": "ARMATURE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 11
   },
   {
    "id": "r12",
    "label": "Longueur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 12
   },
   {
    "id": "r13",
    "label": "Diamètre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 13
   },
   {
    "id": "r14",
    "label": "Nombre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 14
   },
   {
    "id": "r15",
    "label": "Enrobage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 15
   },
   {
    "id": "r16",
    "label": "Attentes",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 16
   },
   {
    "id": "r17",
    "label": "Position (x,y,z)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 17
   },
   {
    "id": "r18",
    "label": "Recouvrement",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 18
   },
   {
    "id": "r19",
    "label": "BETON",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 19
   },
   {
    "id": "r20",
    "label": "Type du béton",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 20
   },
   {
    "id": "r21",
    "label": "Etalement au cône",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "Non réalisé"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 21
   },
   {
    "id": "r22",
    "label": "Etat de surface après coulage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 22
   },
   {
    "id": "r23",
    "label": "Planéité",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 23
   },
   {
    "id": "r24",
    "label": "OBSERVATIONS EVENTUELLES",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 24
   },
   {
    "id": "r25",
    "label": "Ouverture d'une fiche de non-conformité ?",
    "type": "MC",
    "choices": [
     "Oui",
     "Non"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 25
   },
   {
    "id": "r26",
    "label": "DATE",
    "type": "D",
    "choices": [],
    "required": false,
    "defaultValue": "%DATE%",
    "expected": "",
    "sourceRow": 26
   },
   {
    "id": "r27",
    "label": "RESPONSABLE",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%USERFULLNAME%",
    "expected": "",
    "sourceRow": 27
   },
   {
    "id": "r28",
    "label": "SIGNATURE",
    "type": "SIGN",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 28
   }
  ]
 },
 {
  "id": "xlsx:Poutres CSP",
  "name": "Poutres CSP",
  "version": 1,
  "fields": [
   {
    "id": "r2",
    "label": "NOM DU CHANTIER",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%PROJECTNAME%",
    "expected": "",
    "sourceRow": 2
   },
   {
    "id": "r3",
    "label": "POUTRE CSP",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 3
   },
   {
    "id": "r4",
    "label": "PLANS N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%MAPNAME%",
    "expected": "",
    "sourceRow": 4
   },
   {
    "id": "r5",
    "label": "PLANS D'ARMATURE N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 5
   },
   {
    "id": "r6",
    "label": "PLANS D'ETAIEMENT N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 6
   },
   {
    "id": "r7",
    "label": "N° DE POUTRES",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 7
   },
   {
    "id": "r8",
    "label": "POSITIONS",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 8
   },
   {
    "id": "r9",
    "label": "Arase inférieure",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 9
   },
   {
    "id": "r10",
    "label": "Implantation",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 10
   },
   {
    "id": "r11",
    "label": "Section",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 11
   },
   {
    "id": "r12",
    "label": "Réservations",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 12
   },
   {
    "id": "r13",
    "label": "Appuis",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 13
   },
   {
    "id": "r14",
    "label": "Etaiement",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 14
   },
   {
    "id": "r15",
    "label": "Tube de garde-corps",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 15
   },
   {
    "id": "r16",
    "label": "ARMATURE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 16
   },
   {
    "id": "r17",
    "label": "Longueur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 17
   },
   {
    "id": "r18",
    "label": "Diamètre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 18
   },
   {
    "id": "r19",
    "label": "Nombre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 19
   },
   {
    "id": "r20",
    "label": "Enrobage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 20
   },
   {
    "id": "r21",
    "label": "Attentes",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 21
   },
   {
    "id": "r22",
    "label": "Position (x,y,z)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 22
   },
   {
    "id": "r23",
    "label": "Recouvrement",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 23
   },
   {
    "id": "r24",
    "label": "BETON",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 24
   },
   {
    "id": "r25",
    "label": "Type du béton",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 25
   },
   {
    "id": "r26",
    "label": "Etalement au cône",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "Non réalisé"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 26
   },
   {
    "id": "r27",
    "label": "Etat de surface après coulage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 27
   },
   {
    "id": "r28",
    "label": "Planéité",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 28
   },
   {
    "id": "r29",
    "label": "OBSERVATIONS EVENTUELLES",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 29
   },
   {
    "id": "r30",
    "label": "Ouverture d'une fiche de non-conformité ?",
    "type": "MC",
    "choices": [
     "Oui",
     "Non"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 30
   },
   {
    "id": "r31",
    "label": "DATE",
    "type": "D",
    "choices": [],
    "required": false,
    "defaultValue": "%DATE%",
    "expected": "",
    "sourceRow": 31
   },
   {
    "id": "r32",
    "label": "RESPONSABLE",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%USERFULLNAME%",
    "expected": "",
    "sourceRow": 32
   },
   {
    "id": "r33",
    "label": "SIGNATURE",
    "type": "SIGN",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 33
   }
  ]
 },
 {
  "id": "xlsx:Pieux fondations",
  "name": "Pieux fondations",
  "version": 1,
  "fields": [
   {
    "id": "r2",
    "label": "NOM DU CHANTIER",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%PROJECTNAME%",
    "expected": "",
    "sourceRow": 2
   },
   {
    "id": "r3",
    "label": "POUTRE CSP",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 3
   },
   {
    "id": "r4",
    "label": "PLANS N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%MAPNAME%",
    "expected": "",
    "sourceRow": 4
   },
   {
    "id": "r5",
    "label": "N° DE PIEUX",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 5
   },
   {
    "id": "r6",
    "label": "POSITIONS",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 6
   },
   {
    "id": "r7",
    "label": "Section",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 7
   },
   {
    "id": "r8",
    "label": "Implantation (x,y)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 8
   },
   {
    "id": "r9",
    "label": "Arase inférieure avant recépage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 9
   },
   {
    "id": "r10",
    "label": "Arase inférieure après recépage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 10
   },
   {
    "id": "r11",
    "label": "AMATURE",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 11
   },
   {
    "id": "r12",
    "label": "Longueur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 12
   },
   {
    "id": "r13",
    "label": "Diamètre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 13
   },
   {
    "id": "r14",
    "label": "Nombre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 14
   },
   {
    "id": "r15",
    "label": "Enrobage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 15
   },
   {
    "id": "r16",
    "label": "Attentes",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 16
   },
   {
    "id": "r17",
    "label": "Position (x,y,z)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 17
   },
   {
    "id": "r18",
    "label": "OBSERVATIONS EVENTUELLES",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 18
   },
   {
    "id": "r19",
    "label": "Ouverture d'une fiche de non-conformité ?",
    "type": "MC",
    "choices": [
     "Oui",
     "Non"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 19
   },
   {
    "id": "r20",
    "label": "DATE",
    "type": "D",
    "choices": [],
    "required": false,
    "defaultValue": "%DATE%",
    "expected": "",
    "sourceRow": 20
   },
   {
    "id": "r21",
    "label": "RESPONSABLE",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%USERFULLNAME%",
    "expected": "",
    "sourceRow": 21
   },
   {
    "id": "r22",
    "label": "SIGNATURE",
    "type": "SIGN",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 22
   }
  ]
 },
 {
  "id": "xlsx:Tête de pieux",
  "name": "Tête de pieux",
  "version": 1,
  "fields": [
   {
    "id": "r2",
    "label": "NOM DU CHANTIER",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%PROJECTNAME%",
    "expected": "",
    "sourceRow": 2
   },
   {
    "id": "r3",
    "label": "TETE DE PIEUX",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 3
   },
   {
    "id": "r4",
    "label": "PLANS N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%MAPNAME%",
    "expected": "",
    "sourceRow": 4
   },
   {
    "id": "r5",
    "label": "PLANS D'ARMATURE N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 5
   },
   {
    "id": "r6",
    "label": "N° DE TdP",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 6
   },
   {
    "id": "r7",
    "label": "POSITIONS",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 7
   },
   {
    "id": "r8",
    "label": "Implantation (x,y,z)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 8
   },
   {
    "id": "r9",
    "label": "Section",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 9
   },
   {
    "id": "r10",
    "label": "Réservations",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 10
   },
   {
    "id": "r11",
    "label": "ARMATURE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 11
   },
   {
    "id": "r12",
    "label": "Longueur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 12
   },
   {
    "id": "r13",
    "label": "Diamètre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 13
   },
   {
    "id": "r14",
    "label": "Nombre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 14
   },
   {
    "id": "r15",
    "label": "Enrobage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 15
   },
   {
    "id": "r16",
    "label": "Attentes",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 16
   },
   {
    "id": "r17",
    "label": "Position (x,y,z)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 17
   },
   {
    "id": "r18",
    "label": "Recouvrement",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 18
   },
   {
    "id": "r19",
    "label": "BETON",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 19
   },
   {
    "id": "r20",
    "label": "Type du béton",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 20
   },
   {
    "id": "r21",
    "label": "Etalement au cône",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "Non réalisé"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 21
   },
   {
    "id": "r22",
    "label": "Etat de surface après coulage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 22
   },
   {
    "id": "r23",
    "label": "Planéité",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 23
   },
   {
    "id": "r24",
    "label": "OBSERVATIONS EVENTUELLES",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 24
   },
   {
    "id": "r25",
    "label": "Ouverture d'une fiche de non-conformité ?",
    "type": "MC",
    "choices": [
     "Oui",
     "Non"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 25
   },
   {
    "id": "r26",
    "label": "DATE",
    "type": "D",
    "choices": [],
    "required": false,
    "defaultValue": "%DATE%",
    "expected": "",
    "sourceRow": 26
   },
   {
    "id": "r27",
    "label": "RESPONSABLE",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%USERFULLNAME%",
    "expected": "",
    "sourceRow": 27
   },
   {
    "id": "r28",
    "label": "SIGNATURE",
    "type": "SIGN",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 28
   }
  ]
 },
 {
  "id": "xlsx:Voiles",
  "name": "Voiles",
  "version": 1,
  "fields": [
   {
    "id": "r2",
    "label": "NOM DU CHANTIER",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%PROJECTNAME%",
    "expected": "",
    "sourceRow": 2
   },
   {
    "id": "r3",
    "label": "VOILES",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 3
   },
   {
    "id": "r4",
    "label": "PLANS N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%MAPNAME%",
    "expected": "",
    "sourceRow": 4
   },
   {
    "id": "r5",
    "label": "PLANS D'ARMATURE N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 5
   },
   {
    "id": "r6",
    "label": "LOCALISATION DU VOILE (Files)",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 6
   },
   {
    "id": "r7",
    "label": "POSITIONS",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 7
   },
   {
    "id": "r8",
    "label": "Implantation",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 8
   },
   {
    "id": "r9",
    "label": "Section",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 9
   },
   {
    "id": "r10",
    "label": "Aplomb",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 10
   },
   {
    "id": "r11",
    "label": "Arase Supérieure",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 11
   },
   {
    "id": "r12",
    "label": "Matrice",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 12
   },
   {
    "id": "r13",
    "label": "RESERVATIONS CET",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 13
   },
   {
    "id": "r14",
    "label": "section, implantation (x,y,z)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 14
   },
   {
    "id": "r15",
    "label": "RESERVATIONS MANNEQUIN",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 15
   },
   {
    "id": "r16",
    "label": "Dimension",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 16
   },
   {
    "id": "r17",
    "label": "Implantation",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 17
   },
   {
    "id": "r18",
    "label": "Aplomb",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 18
   },
   {
    "id": "r19",
    "label": "Sens des fruits",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 19
   },
   {
    "id": "r20",
    "label": "Alignements avec autres",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 20
   },
   {
    "id": "r21",
    "label": "ARMATURE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 21
   },
   {
    "id": "r22",
    "label": "Longueur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 22
   },
   {
    "id": "r23",
    "label": "Diamètre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 23
   },
   {
    "id": "r24",
    "label": "Nombre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 24
   },
   {
    "id": "r25",
    "label": "Enrobage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 25
   },
   {
    "id": "r26",
    "label": "Attentes",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 26
   },
   {
    "id": "r27",
    "label": "Position (x,y,z)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 27
   },
   {
    "id": "r28",
    "label": "BETON",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 28
   },
   {
    "id": "r29",
    "label": "Type du béton",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 29
   },
   {
    "id": "r30",
    "label": "Etalement au cône",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "Non réalisé"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 30
   },
   {
    "id": "r31",
    "label": "Etat de surface après coulage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 31
   },
   {
    "id": "r32",
    "label": "Planéité",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 32
   },
   {
    "id": "r33",
    "label": "SECURITE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 33
   },
   {
    "id": "r34",
    "label": "Cône de passerelle (sens, implantation)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 34
   },
   {
    "id": "r35",
    "label": "Tube de gardes corps",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 35
   },
   {
    "id": "r36",
    "label": "OBSERVATIONS EVENTUELLES",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 36
   },
   {
    "id": "r37",
    "label": "Ouverture d'une fiche de non-conformité ?",
    "type": "MC",
    "choices": [
     "Oui",
     "Non"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 37
   },
   {
    "id": "r38",
    "label": "DATE",
    "type": "D",
    "choices": [],
    "required": false,
    "defaultValue": "%DATE%",
    "expected": "",
    "sourceRow": 38
   },
   {
    "id": "r39",
    "label": "RESPONSABLE",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%USERFULLNAME%",
    "expected": "",
    "sourceRow": 39
   },
   {
    "id": "r40",
    "label": "SIGNATURE",
    "type": "SIGN",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 40
   }
  ]
 },
 {
  "id": "xlsx:Prémurs",
  "name": "Prémurs",
  "version": 1,
  "fields": [
   {
    "id": "r2",
    "label": "NOM DU CHANTIER",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%PROJECTNAME%",
    "expected": "",
    "sourceRow": 2
   },
   {
    "id": "r3",
    "label": "PREMURS",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 3
   },
   {
    "id": "r4",
    "label": "PLANS N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%MAPNAME%",
    "expected": "",
    "sourceRow": 4
   },
   {
    "id": "r5",
    "label": "PLANS D'ARMATURE N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 5
   },
   {
    "id": "r6",
    "label": "N° DU PREMUR",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 6
   },
   {
    "id": "r7",
    "label": "RECEPTION A LA LIVRAISON",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 7
   },
   {
    "id": "r8",
    "label": "Apparaux de Levage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 8
   },
   {
    "id": "r9",
    "label": "Etat du prémurs / Géométrie",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 9
   },
   {
    "id": "r10",
    "label": "POSITIONS",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 10
   },
   {
    "id": "r11",
    "label": "Implantation",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 11
   },
   {
    "id": "r12",
    "label": "Section",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 12
   },
   {
    "id": "r13",
    "label": "Aplomb",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 13
   },
   {
    "id": "r14",
    "label": "Arase Supérieure",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 14
   },
   {
    "id": "r15",
    "label": "Matrice",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 15
   },
   {
    "id": "r16",
    "label": "Sens des douilles",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 16
   },
   {
    "id": "r17",
    "label": "Réservations [section, implantation (x,y,z)]",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 17
   },
   {
    "id": "r18",
    "label": "Armatures intégrées (START)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 18
   },
   {
    "id": "r19",
    "label": "ARMATURE DE LIAISONS",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 19
   },
   {
    "id": "r20",
    "label": "Longueur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 20
   },
   {
    "id": "r21",
    "label": "Diamètre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 21
   },
   {
    "id": "r22",
    "label": "Nombre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 22
   },
   {
    "id": "r23",
    "label": "Position (x,y,z)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 23
   },
   {
    "id": "r24",
    "label": "Attentes",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 24
   },
   {
    "id": "r25",
    "label": "BETON",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 25
   },
   {
    "id": "r26",
    "label": "Type du béton",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 26
   },
   {
    "id": "r27",
    "label": "Hauteur de coulage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "Non réalisé"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 27
   },
   {
    "id": "r28",
    "label": "Etalement au cône",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "Non réalisé"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 28
   },
   {
    "id": "r29",
    "label": "Etat de surface après coulage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 29
   },
   {
    "id": "r30",
    "label": "Planéité",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 30
   },
   {
    "id": "r31",
    "label": "SECURITE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 31
   },
   {
    "id": "r32",
    "label": "Tube de gardes corps",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 32
   },
   {
    "id": "r33",
    "label": "OBSERVATIONS EVENTUELLES",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 33
   },
   {
    "id": "r34",
    "label": "Ouverture d'une fiche de non-conformité ?",
    "type": "MC",
    "choices": [
     "Oui",
     "Non"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 34
   },
   {
    "id": "r35",
    "label": "DATE",
    "type": "D",
    "choices": [],
    "required": false,
    "defaultValue": "%DATE%",
    "expected": "",
    "sourceRow": 35
   },
   {
    "id": "r36",
    "label": "RESPONSABLE",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%USERFULLNAME%",
    "expected": "",
    "sourceRow": 36
   },
   {
    "id": "r37",
    "label": "SIGNATURE",
    "type": "SIGN",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 37
   }
  ]
 },
 {
  "id": "xlsx:Réseaux sous dallage",
  "name": "Réseaux sous dallage",
  "version": 1,
  "fields": [
   {
    "id": "r2",
    "label": "NOM DU CHANTIER",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%PROJECTNAME%",
    "expected": "",
    "sourceRow": 2
   },
   {
    "id": "r3",
    "label": "RESEAUX SOUS DALLAGE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 3
   },
   {
    "id": "r4",
    "label": "PLANS N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%MAPNAME%",
    "expected": "",
    "sourceRow": 4
   },
   {
    "id": "r5",
    "label": "LOCALISATION DU RESEAUX ( file)",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 5
   },
   {
    "id": "r6",
    "label": "POSITIONS DE L'ATTENTE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 6
   },
   {
    "id": "r7",
    "label": "Matériaux",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 7
   },
   {
    "id": "r8",
    "label": "Position en x,y,z",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 8
   },
   {
    "id": "r9",
    "label": "Section",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 9
   },
   {
    "id": "r10",
    "label": "Pente",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 10
   },
   {
    "id": "r11",
    "label": "Sablage",
    "type": "MC",
    "choices": [
     "Oui",
     "Non",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 11
   },
   {
    "id": "r12",
    "label": "ETAT DU RESEAU",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 12
   },
   {
    "id": "r13",
    "label": "Bouchonné",
    "type": "MC",
    "choices": [
     "Oui",
     "Non",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 13
   },
   {
    "id": "r14",
    "label": "Collé/ Soudé",
    "type": "MC",
    "choices": [
     "Collé",
     "soudé",
     "Non Conforme"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 14
   },
   {
    "id": "r15",
    "label": "Etat de l'antenne ( cassée ?)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 15
   },
   {
    "id": "r16",
    "label": "TEST",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 16
   },
   {
    "id": "r17",
    "label": "Propreté du réseau (camera)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "Non réalisé"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 17
   },
   {
    "id": "r18",
    "label": "Mise en eau",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "Non réalisé"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 18
   },
   {
    "id": "r19",
    "label": "OBSERVATIONS EVENTUELLES",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 19
   },
   {
    "id": "r20",
    "label": "Ouverture d'une fiche de non-conformité ?",
    "type": "MC",
    "choices": [
     "Oui",
     "Non"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 20
   },
   {
    "id": "r21",
    "label": "DATE",
    "type": "D",
    "choices": [],
    "required": false,
    "defaultValue": "%DATE%",
    "expected": "",
    "sourceRow": 21
   },
   {
    "id": "r22",
    "label": "RESPONSABLE",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%USERFULLNAME%",
    "expected": "",
    "sourceRow": 22
   },
   {
    "id": "r23",
    "label": "SIGNATURE",
    "type": "SIGN",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 23
   }
  ]
 },
 {
  "id": "xlsx:dallage terre plein",
  "name": "dallage terre plein",
  "version": 1,
  "fields": [
   {
    "id": "r2",
    "label": "NOM DU CHANTIER",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%PROJECTNAME%",
    "expected": "",
    "sourceRow": 2
   },
   {
    "id": "r3",
    "label": "DALLAGE SUR TERRE PLEIN",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 3
   },
   {
    "id": "r4",
    "label": "PLANS N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%MAPNAME%",
    "expected": "",
    "sourceRow": 4
   },
   {
    "id": "r5",
    "label": "PLANS D'ARMATURE N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 5
   },
   {
    "id": "r6",
    "label": "PREPARATION PLATEFORME",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 6
   },
   {
    "id": "r7",
    "label": "Altimétrie",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 7
   },
   {
    "id": "r8",
    "label": "Formes de pentes/ Planéité",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 8
   },
   {
    "id": "r9",
    "label": "Essais de portance",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 9
   },
   {
    "id": "r10",
    "label": "Matériaux / Sable",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 10
   },
   {
    "id": "r11",
    "label": "Matériaux polyane",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 11
   },
   {
    "id": "r12",
    "label": "Matériaux Isolant",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 12
   },
   {
    "id": "r13",
    "label": "Réservations",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 13
   },
   {
    "id": "r14",
    "label": "ARMATURE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 14
   },
   {
    "id": "r15",
    "label": "Longueur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 15
   },
   {
    "id": "r16",
    "label": "Diamètre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 16
   },
   {
    "id": "r17",
    "label": "Nombre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 17
   },
   {
    "id": "r18",
    "label": "Enrobage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 18
   },
   {
    "id": "r19",
    "label": "Attentes",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 19
   },
   {
    "id": "r20",
    "label": "Position (x,y,z)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 20
   },
   {
    "id": "r21",
    "label": "Type de treillis Soudé inférieur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 21
   },
   {
    "id": "r22",
    "label": "Type de treillis Soudé supérieur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 22
   },
   {
    "id": "r23",
    "label": "Recouvrement",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 23
   },
   {
    "id": "r24",
    "label": "Acier de liaison (Brins start, U)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 24
   },
   {
    "id": "r25",
    "label": "BETON",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 25
   },
   {
    "id": "r26",
    "label": "Type du béton",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 26
   },
   {
    "id": "r27",
    "label": "Etalement au cône",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "Non réalisé"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 27
   },
   {
    "id": "r28",
    "label": "Etat de surface après coulage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 28
   },
   {
    "id": "r29",
    "label": "Planéité",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 29
   },
   {
    "id": "r30",
    "label": "OBSERVATIONS EVENTUELLES",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 30
   },
   {
    "id": "r31",
    "label": "Ouverture d'une fiche de non-conformité ?",
    "type": "MC",
    "choices": [
     "Oui",
     "Non"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 31
   },
   {
    "id": "r32",
    "label": "DATE",
    "type": "D",
    "choices": [],
    "required": false,
    "defaultValue": "%DATE%",
    "expected": "",
    "sourceRow": 32
   },
   {
    "id": "r33",
    "label": "RESPONSABLE",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%USERFULLNAME%",
    "expected": "",
    "sourceRow": 33
   },
   {
    "id": "r34",
    "label": "SIGNATURE",
    "type": "SIGN",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 34
   }
  ]
 },
 {
  "id": "xlsx:Plancher",
  "name": "Plancher",
  "version": 1,
  "fields": [
   {
    "id": "r2",
    "label": "NOM DU CHANTIER",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%PROJECTNAME%",
    "expected": "",
    "sourceRow": 2
   },
   {
    "id": "r3",
    "label": "DALLAGE SUR TERRE PLEIN",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 3
   },
   {
    "id": "r4",
    "label": "PLANS N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%MAPNAME%",
    "expected": "",
    "sourceRow": 4
   },
   {
    "id": "r5",
    "label": "PLANS D'ARMATURE N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 5
   },
   {
    "id": "r6",
    "label": "PREPARATION PLATEFORME",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 6
   },
   {
    "id": "r7",
    "label": "Etaiement",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 7
   },
   {
    "id": "r8",
    "label": "Altimétrie",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 8
   },
   {
    "id": "r9",
    "label": "Formes de pentes/ Planéité",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 9
   },
   {
    "id": "r10",
    "label": "Matériaux Isolant/ Rupteur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 10
   },
   {
    "id": "r11",
    "label": "Réservations",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 11
   },
   {
    "id": "r12",
    "label": "ARMATURE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 12
   },
   {
    "id": "r13",
    "label": "Longueur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 13
   },
   {
    "id": "r14",
    "label": "Diamètre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 14
   },
   {
    "id": "r15",
    "label": "Nombre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 15
   },
   {
    "id": "r16",
    "label": "Enrobage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 16
   },
   {
    "id": "r17",
    "label": "Attentes",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 17
   },
   {
    "id": "r18",
    "label": "Position (x,y,z)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 18
   },
   {
    "id": "r19",
    "label": "Cales béton ou plastique",
    "type": "MC",
    "choices": [
     "Béton",
     "Plastique",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 19
   },
   {
    "id": "r20",
    "label": "Type de treillis Soudé inférieur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 20
   },
   {
    "id": "r21",
    "label": "Type de treillis Soudé supérieur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 21
   },
   {
    "id": "r22",
    "label": "Recouvrement",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 22
   },
   {
    "id": "r23",
    "label": "Acier de liaison (Brins start, U)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 23
   },
   {
    "id": "r24",
    "label": "BETON",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 24
   },
   {
    "id": "r25",
    "label": "Type du béton",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 25
   },
   {
    "id": "r26",
    "label": "Etalement au cône",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "Non réalisé"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 26
   },
   {
    "id": "r27",
    "label": "Etat de surface après coulage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 27
   },
   {
    "id": "r28",
    "label": "Planéité",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 28
   },
   {
    "id": "r29",
    "label": "OBSERVATIONS EVENTUELLES",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 29
   },
   {
    "id": "r30",
    "label": "Ouverture d'une fiche de non-conformité ?",
    "type": "MC",
    "choices": [
     "Oui",
     "Non"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 30
   },
   {
    "id": "r31",
    "label": "DATE",
    "type": "D",
    "choices": [],
    "required": false,
    "defaultValue": "%DATE%",
    "expected": "",
    "sourceRow": 31
   },
   {
    "id": "r32",
    "label": "RESPONSABLE",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%USERFULLNAME%",
    "expected": "",
    "sourceRow": 32
   },
   {
    "id": "r33",
    "label": "SIGNATURE",
    "type": "SIGN",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 33
   }
  ]
 },
 {
  "id": "xlsx:Prédalle",
  "name": "Prédalle",
  "version": 1,
  "fields": [
   {
    "id": "r2",
    "label": "NOM DU CHANTIER",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%PROJECTNAME%",
    "expected": "",
    "sourceRow": 2
   },
   {
    "id": "r3",
    "label": "PLANCHER PREDALLE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 3
   },
   {
    "id": "r4",
    "label": "PLANS N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%MAPNAME%",
    "expected": "",
    "sourceRow": 4
   },
   {
    "id": "r5",
    "label": "PLANS D'ARMATURE N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 5
   },
   {
    "id": "r6",
    "label": "RECEPTION",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 6
   },
   {
    "id": "r7",
    "label": "Etat de surface",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 7
   },
   {
    "id": "r8",
    "label": "Epaisseur de la peau",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 8
   },
   {
    "id": "r9",
    "label": "Dimension",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 9
   },
   {
    "id": "r10",
    "label": "Equipement de sécurité",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 10
   },
   {
    "id": "r11",
    "label": "Equipement de levage ( anneaux)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 11
   },
   {
    "id": "r12",
    "label": "MISE EN PLACE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 12
   },
   {
    "id": "r13",
    "label": "Etaiement",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 13
   },
   {
    "id": "r14",
    "label": "Altimétrie",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 14
   },
   {
    "id": "r15",
    "label": "Formes de pentes/ Planéité",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 15
   },
   {
    "id": "r16",
    "label": "Longueur d'appuis",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 16
   },
   {
    "id": "r17",
    "label": "Matériaux Isolant/ Rupteur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 17
   },
   {
    "id": "r18",
    "label": "Réservations",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 18
   },
   {
    "id": "r19",
    "label": "ARMATURE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 19
   },
   {
    "id": "r20",
    "label": "Longueur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 20
   },
   {
    "id": "r21",
    "label": "Diamètre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 21
   },
   {
    "id": "r22",
    "label": "Nombre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 22
   },
   {
    "id": "r23",
    "label": "Enrobage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 23
   },
   {
    "id": "r24",
    "label": "Attentes",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 24
   },
   {
    "id": "r25",
    "label": "Position (x,y,z)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 25
   },
   {
    "id": "r26",
    "label": "Cales Zigzag",
    "type": "MC",
    "choices": [
     "Béton",
     "Plastique",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 26
   },
   {
    "id": "r27",
    "label": "Type de treillis Soudé inférieur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 27
   },
   {
    "id": "r28",
    "label": "Type de treillis Soudé supérieur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 28
   },
   {
    "id": "r29",
    "label": "Recouvrement",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 29
   },
   {
    "id": "r30",
    "label": "Acier de liaison (Brins start, U)",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 30
   },
   {
    "id": "r31",
    "label": "BETON",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 31
   },
   {
    "id": "r32",
    "label": "Type du béton",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 32
   },
   {
    "id": "r33",
    "label": "Etalement au cône",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "Non réalisé"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 33
   },
   {
    "id": "r34",
    "label": "Etat de surface après coulage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 34
   },
   {
    "id": "r35",
    "label": "Etat de sous face",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 35
   },
   {
    "id": "r36",
    "label": "Planéité",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 36
   },
   {
    "id": "r37",
    "label": "OBSERVATIONS EVENTUELLES",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 37
   },
   {
    "id": "r38",
    "label": "Ouverture d'une fiche de non-conformité ?",
    "type": "MC",
    "choices": [
     "Oui",
     "Non"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 38
   },
   {
    "id": "r39",
    "label": "DATE",
    "type": "D",
    "choices": [],
    "required": false,
    "defaultValue": "%DATE%",
    "expected": "",
    "sourceRow": 39
   },
   {
    "id": "r40",
    "label": "RESPONSABLE",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%USERFULLNAME%",
    "expected": "",
    "sourceRow": 40
   },
   {
    "id": "r41",
    "label": "SIGNATURE",
    "type": "SIGN",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 41
   }
  ]
 },
 {
  "id": "xlsx:Réservation",
  "name": "Réservation",
  "version": 1,
  "fields": [
   {
    "id": "r2",
    "label": "NOM DU CHANTIER",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%PROJECTNAME%",
    "expected": "",
    "sourceRow": 2
   },
   {
    "id": "r3",
    "label": "RESERVATIONS",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 3
   },
   {
    "id": "r4",
    "label": "PLANS N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%MAPNAME%",
    "expected": "",
    "sourceRow": 4
   },
   {
    "id": "r5",
    "label": "PLANS D'ARMATURE N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 5
   },
   {
    "id": "r6",
    "label": "RECEPTION",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 6
   },
   {
    "id": "r7",
    "label": "Hauteur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 7
   },
   {
    "id": "r8",
    "label": "Largeur",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 8
   },
   {
    "id": "r9",
    "label": "Ecartement entre réservations",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 9
   },
   {
    "id": "r10",
    "label": "Hauteur par rapport au sol",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 10
   },
   {
    "id": "r11",
    "label": "Position horizontale",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 11
   },
   {
    "id": "r12",
    "label": "Si NON CONFORMITE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 12
   },
   {
    "id": "r13",
    "label": "Renseigner les dimensions réelles",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 13
   },
   {
    "id": "r14",
    "label": "Hauteur",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 14
   },
   {
    "id": "r15",
    "label": "Largeur",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 15
   },
   {
    "id": "r16",
    "label": "Ecartement entre réservations",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 16
   },
   {
    "id": "r17",
    "label": "Hauteur par rapport au sol",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 17
   },
   {
    "id": "r18",
    "label": "Position horizontale",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 18
   },
   {
    "id": "r19",
    "label": "OBSERVATIONS EVENTUELLES",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 19
   },
   {
    "id": "r20",
    "label": "Ouverture d'une fiche de non-conformité ?",
    "type": "MC",
    "choices": [
     "Oui",
     "Non"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 20
   },
   {
    "id": "r21",
    "label": "DATE",
    "type": "D",
    "choices": [],
    "required": false,
    "defaultValue": "%DATE%",
    "expected": "",
    "sourceRow": 21
   },
   {
    "id": "r22",
    "label": "RESPONSABLE",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%USERFULLNAME%",
    "expected": "",
    "sourceRow": 22
   },
   {
    "id": "r23",
    "label": "SIGNATURE",
    "type": "SIGN",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 23
   }
  ]
 },
 {
  "id": "xlsx:ELEMENTS PREFAS",
  "name": "ELEMENTS PREFAS",
  "version": 1,
  "fields": [
   {
    "id": "r2",
    "label": "NOM DU CHANTIER",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%PROJECTNAME%",
    "expected": "",
    "sourceRow": 2
   },
   {
    "id": "r3",
    "label": "Type d'élement",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 3
   },
   {
    "id": "r4",
    "label": "PLANS N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%MAPNAME%",
    "expected": "",
    "sourceRow": 4
   },
   {
    "id": "r5",
    "label": "PLANS D'ARMATURE N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 5
   },
   {
    "id": "r6",
    "label": "N° De L'ELEMENT",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 6
   },
   {
    "id": "r7",
    "label": "RECEPTION",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 7
   },
   {
    "id": "r8",
    "label": "Géométrie",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 8
   },
   {
    "id": "r9",
    "label": "Etat de surface",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 9
   },
   {
    "id": "r10",
    "label": "Planéité",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 10
   },
   {
    "id": "r11",
    "label": "Crochets de levage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 11
   },
   {
    "id": "r12",
    "label": "Potelets de gardes corps",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 12
   },
   {
    "id": "r13",
    "label": "RESERVATIONS",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 13
   },
   {
    "id": "r14",
    "label": "Nombre",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 14
   },
   {
    "id": "r15",
    "label": "Position",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 15
   },
   {
    "id": "r16",
    "label": "Dimensions",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 16
   },
   {
    "id": "r17",
    "label": "ARMATURES",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 17
   },
   {
    "id": "r18",
    "label": "Acier de liaison",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 18
   },
   {
    "id": "r19",
    "label": "Section",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 19
   },
   {
    "id": "r20",
    "label": "Recouvrement / Clavetage",
    "type": "MC",
    "choices": [
     "Conforme",
     "Non Conforme",
     "SO"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 20
   },
   {
    "id": "r21",
    "label": "OBSERVATIONS EVENTUELLES",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 21
   },
   {
    "id": "r22",
    "label": "Ouverture d'une fiche de non-conformité ?",
    "type": "MC",
    "choices": [
     "Oui",
     "Non"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 22
   },
   {
    "id": "r23",
    "label": "DATE",
    "type": "D",
    "choices": [],
    "required": false,
    "defaultValue": "%DATE%",
    "expected": "",
    "sourceRow": 23
   },
   {
    "id": "r24",
    "label": "RESPONSABLE",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%USERFULLNAME%",
    "expected": "",
    "sourceRow": 24
   },
   {
    "id": "r25",
    "label": "SIGNATURE",
    "type": "SIGN",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 25
   }
  ]
 },
 {
  "id": "xlsx:Non Conformité",
  "name": "Non Conformité",
  "version": 1,
  "fields": [
   {
    "id": "r2",
    "label": "NOM DU CHANTIER",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%PROJECTNAME%",
    "expected": "",
    "sourceRow": 2
   },
   {
    "id": "r3",
    "label": "N° Lot",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 3
   },
   {
    "id": "r4",
    "label": "PLANS N°",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%MAPNAME%",
    "expected": "",
    "sourceRow": 4
   },
   {
    "id": "r5",
    "label": "Type D'ELEMENT",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 5
   },
   {
    "id": "r6",
    "label": "ANOMALIE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 6
   },
   {
    "id": "r7",
    "label": "Anomalie acceptable ?",
    "type": "MC",
    "choices": [
     "Oui",
     "Non"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 7
   },
   {
    "id": "r8",
    "label": "Description de l'anomaile",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 8
   },
   {
    "id": "r9",
    "label": "TRAITEMENT DE LA NON-CONFORMITE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 9
   },
   {
    "id": "r10",
    "label": "La mise en conformité est elle possible ?",
    "type": "MC",
    "choices": [
     "Oui",
     "Non"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 10
   },
   {
    "id": "r11",
    "label": "ACTIONS CORRECTIVES PROPOSEES",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 11
   },
   {
    "id": "r12",
    "label": "Décrire l'action corrective",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 12
   },
   {
    "id": "r13",
    "label": "CONTRÔLE INTERNE",
    "type": "S",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 13
   },
   {
    "id": "r14",
    "label": "Observation",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 14
   },
   {
    "id": "r15",
    "label": "La conformité est-elle corrigé ?",
    "type": "MC",
    "choices": [
     "Oui",
     "Non"
    ],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 15
   },
   {
    "id": "r16",
    "label": "DATE",
    "type": "D",
    "choices": [],
    "required": false,
    "defaultValue": "%DATE%",
    "expected": "",
    "sourceRow": 16
   },
   {
    "id": "r17",
    "label": "RESPONSABLE",
    "type": "T",
    "choices": [],
    "required": false,
    "defaultValue": "%USERFULLNAME%",
    "expected": "",
    "sourceRow": 17
   },
   {
    "id": "r18",
    "label": "SIGNATURE",
    "type": "SIGN",
    "choices": [],
    "required": false,
    "defaultValue": "",
    "expected": "",
    "sourceRow": 18
   }
  ]
 }
];
