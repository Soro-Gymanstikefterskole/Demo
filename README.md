# 🤖 Sådan vibekoder du din app videre med AI

Du har en færdig chat-app som startpunkt. Nu kan du bygge den om til næsten hvad som helst – med hjælp fra en AI-chatbot som [duck.ai](https://duck.ai) eller [Claude](https://claude.ai).

---

## 🚀 Før du spørger AI'en – giv den kontekst

AI'en er meget bedre til at hjælpe dig, hvis den ved hvad du allerede har. Kopier denne skabelon ind **øverst i hver ny chat** med AI'en:

```
Jeg arbejder på et Node.js + Express + Socket.io + PostgreSQL projekt.
Min server kører i index.js og frontend-filer ligger i public/.
Databaseforbindelsen hedder DATABASE_URL og kommer fra en environment variable.

Her er min nuværende index.js:
[kopier hele din index.js ind her]

Her er min nuværende public/index.html:
[kopier hele din index.html ind her]

Jeg vil gerne: [beskriv hvad du vil lave]
```

---

## 💡 Gode prompts – eksempler du kan bruge

### Ændre udseendet
```
Lav appen om til et mørkt tema med lilla farver og 
større skrift. Behold al funktionalitet.
```

```
Tilføj en animation så nye beskeder glider ind fra siden 
i stedet for at dukke op med det samme.
```

```
Lav en emoji-knap ved siden af send-knappen som viser 
en menu med de 20 mest brugte emojis.
```

---

### Tilføje nye funktioner til chatten
```
Tilføj en "X skriver..."-indikator som vises nederst 
i chatten når nogen er ved at skrive en besked.
```

```
Gem brugernavnet i localStorage så man ikke skal 
skrive det hver gang man åbner siden.
```

```
Tilføj mulighed for at reagere på en besked med en 
tommel op 👍 – vis hvor mange der har reageret.
```

```
Lav et system hvor man kan oprette forskellige 
chatrum og skifte mellem dem.
```

---

### Bygge appen om til noget helt andet
```
Byg appen om til et quiz-system hvor læreren kan 
stille et spørgsmål med 4 svarmuligheder, og alle 
elever kan svare i realtid. Vis resultatet som en 
søjlegraf når alle har svaret.
```

```
Byg appen om til et digitalt håndsoprækkningssystem. 
Eleverne kan klikke på en knap for at række hånden op, 
og læreren ser en liste over hvem der venter i hvilken 
rækkefølge.
```

```
Byg appen om til et fælles whiteboard hvor alle kan 
skrive post-it noter som vises på et fælles board i 
realtid.
```

```
Byg appen om til et afstemningssystem. Læreren 
opretter en afstemning med valgmuligheder, og 
elever kan stemme én gang. Vis resultatet live.
```

---

### Tilføje en database-tabel
```
Jeg vil tilføje et highscore-system til appen. 
Opret en ny tabel i databasen der gemmer navn og 
point, og lav en side der viser de top 10 scores.
Tilføj det til min eksisterende kode uden at 
ødelægge det der allerede virker.
```

---

## ⚠️ Vigtige regler når du vibekoder

**Sig altid til AI'en:**
- At databaseforbindelsen hedder `DATABASE_URL` og kommer fra `process.env`
- At serveren skal lytte på `process.env.PORT || 3000`
- At statiske filer skal ligge i `public/`-mappen
- At du bruger PostgreSQL (ikke MySQL)

**Undgå at bede AI'en om:**
- At skifte database-type (hold dig til PostgreSQL)
- At installere nye npm-pakker uden at spørge din lærer først
- At ændre hvordan serveren starter op

---

## 🔄 Arbejdsflow – trin for trin

```
1. Beskriv hvad du vil lave
        ↓
2. Giv AI'en din nuværende kode som kontekst
        ↓
3. Kopiér den nye kode ind i din fil
        ↓
4. Gem filen og push til GitHub:
   git add .
   git commit -m "tilføjede emoji-knap"
   git push
        ↓
5. Appen opdateres automatisk på din URL
        ↓
6. Test det i browseren
        ↓
7. Virker det ikke? Kopiér fejlbeskeden ind til AI'en
```

---

## 🐛 Når noget går galt

Kopier fejlbeskeden fra browseren (højreklik → Undersøg → Console) og send den til AI'en:

```
Min app virker ikke efter jeg tilføjede [funktion].
Her er fejlen fra browseren:
[indsæt fejlbesked]

Her er min nuværende kode:
[indsæt kode]

Hvad er galt og hvordan fikser jeg det?
```

---

## 🎯 Idéer til projekter

| Idé | Sværhedsgrad |
|---|---|
| Chat med mørkt/lyst tema | ⭐ Nem |
| Chat med emoji-reaktioner | ⭐⭐ Mellem |
| Chatrum man kan skifte mellem | ⭐⭐ Mellem |
| Quiz-system med live resultater | ⭐⭐⭐ Svær |
| Håndsoprækkningssystem | ⭐⭐ Mellem |
| Fælles post-it board | ⭐⭐⭐ Svær |
| Afstemningssystem | ⭐⭐ Mellem |
| Highscore-liste | ⭐ Nem |
| "X skriver..."-indikator | ⭐ Nem |

---

*Husk: Det er ikke snyd at bruge AI – det er sådan rigtige udviklere arbejder i dag. Det vigtige er at du **forstår** koden du får, og kan **forklare** hvad den gør.*
