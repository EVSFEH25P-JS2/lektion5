---
author: Lektion 5 - useEffect & fetch
date: MMMM dd, YYYY
paging: "%d / %d"
---

# Lektion 5

```javascript
useEffect(() => { fetchData() }, []);
```

## Dagens agenda

1. Frågor och repetition
2. Genomgång av övningar
3. useEffect — sidoeffekter
4. Dependency array
5. Hämta data med fetch
6. Loading och error states
7. Kahoot quiz
8. Övning med handledning

---

# Problemet

Components har ett jobb: ta in data, returnera JSX.

Men ibland behöver vi göra saker *utanför* det flödet — hämta data, starta en timer, lyssna på events.

Det kallas **side effects**.

---

# Varför inte bara skriva fetch() i componenten?

```jsx
function UserList() {
  // Körs vid VARJE render!
  fetch("https://api.example.com/users")
    .then(res => res.json())
    .then(data => setUsers(data));

  return <ul>...</ul>;
}
```

Varje render → nytt API-anrop → ny state → ny render → **oändlig loop**.

---

# useEffect

```jsx
import { useEffect } from "react";

useEffect(() => {
  // Denna kod körs som en side effect
  console.log("Effect kördes!");
}, []);
```

`useEffect` ger oss kontroll över *när* side effects körs.

---

# Dependency array

Den andra parametern styr när effecten körs:

**Ingen array** — körs vid varje render (undvik):
```jsx
useEffect(() => { /* varje render */ });
```

**Tom array `[]`** — körs en gång vid mount:
```jsx
useEffect(() => { /* en gång */ }, []);
```

**Array med värden** — körs när värdena ändras:
```jsx
useEffect(() => { /* när search ändras */ }, [search]);
```

---

# Data fetching med fetch

```jsx
import { useState, useEffect } from "react";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

---

# Steg för steg

1. Componenten renderas med tom array
2. `useEffect` körs efter render
3. `fetch` hämtar data från API:et
4. `.then()` uppdaterar state
5. State-uppdateringen triggar re-render med datan

---

# Async/await i useEffect

Vi kan inte göra callbacken `async` direkt. Skapa en async funktion inuti:

```jsx
useEffect(() => {
  async function fetchUsers() {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );
    const data = await response.json();
    setUsers(data);
  }

  fetchUsers();
}, []);
```

---

# Snabbfråga

Varför kan vi inte skriva `useEffect(async () => { ... })`?

Skriv i chatten!

---

# Svar

`useEffect`-callbacken kan inte vara `async` — den förväntas returnera antingen `undefined` eller en cleanup-funktion.

En `async`-funktion returnerar en **Promise**, och det fungerar inte som cleanup.

---

# Loading och error state

En riktig app hanterar tre tillstånd:

```jsx
const [users, setUsers] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
```

---

# Loading och error — komplett

```jsx
useEffect(() => {
  async function fetchUsers() {
    try {
      const response = await fetch("https://...");
      if (!response.ok) {
        throw new Error("Något gick fel");
      }
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }
  fetchUsers();
}, []);

if (loading) return <p>Laddar...</p>;
if (error) return <p>Fel: {error}</p>;
```

---

# Fetcha när state ändras

Hämta ny data baserat på state:

```jsx
const [query, setQuery] = useState("");
const [results, setResults] = useState([]);

useEffect(() => {
  if (query === "") {
    setResults([]);
    return;
  }

  async function search() {
    const response = await fetch(`https://api.example.com?q=${query}`);
    const data = await response.json();
    setResults(data);
  }

  search();
}, [query]);
```

---

# Cleanup-funktion

Städa upp efter effecten — t.ex. stoppa en timer:

```jsx
useEffect(() => {
  const timer = setInterval(() => {
    console.log("Tick");
  }, 1000);

  return () => {
    clearInterval(timer);
  };
}, []);
```

Cleanup körs när componenten unmountas, eller innan effecten körs igen.

---

# Snabbfråga

Vad händer om vi glömmer dependency array?

```jsx
useEffect(() => {
  fetch("...").then(r => r.json()).then(data => setUsers(data));
});
```

---

# Svar

**Oändlig loop!**

Utan dependency array körs effecten vid varje render. `setUsers` triggar en ny render, som kör effecten igen, som triggar ny render...

Lägg alltid till `[]` eller `[dependency]`.

---

# Vanliga misstag

```jsx
// Kan orsaka onödiga anrop
useEffect(() => {
  fetchProfile(user.id);
}, [user]); // user är nytt objekt varje render

// Bättre — beror bara på ID:t
useEffect(() => {
  fetchProfile(user.id);
}, [user.id]);
```

---

# Sammanfattning

- `useEffect` kör side effects utanför renderingsflödet
- Dependency array: `[]` = en gång, `[val]` = när val ändras
- Mönstret: async funktion inuti useEffect → fetch → uppdatera state
- Hantera alltid tre tillstånd: loading, error, data
- Cleanup-funktion för att städa upp timers och lyssnare
