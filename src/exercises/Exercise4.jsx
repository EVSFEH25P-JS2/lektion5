function Exercise4() {
  const fruits = [
    { id: 1, name: "Äpple", color: "Röd" },
    { id: 2, name: "Banan", color: "Gul" },
    { id: 3, name: "Kiwi", color: "Grön" },
    { id: 4, name: "Blåbär", color: "Blå" },
    { id: 5, name: "Apelsin", color: "Orange" },
  ];

  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit.id}>
          {fruit.name} ({fruit.color})
        </li>
      ))}
    </ul>
  );
}

export default Exercise4;
