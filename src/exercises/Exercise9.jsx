import { useState } from "react";

function Exercise9Objects() {
  const [profile, setProfile] = useState({
    name: "Anna",
    age: 25,
    city: "Stockholm",
  });

  const handleChange = (event, property, type) => {
    let value = event.target.value;
    if (type === "number") {
      value = Number.parseInt(value);

      if (Number.isNaN(value)) return;
    }

    setProfile({ ...profile, [property]: value });
  };

  return (
    <div>
      <div>
        <label>Name</label>
        <p>{profile.name}</p>
        <input
          value={profile.name}
          onChange={(event) => handleChange(event, "name", "string")}
        />
      </div>
      <div>
        <label>Age</label>
        <p>{profile.age}</p>
        <input
          value={profile.age}
          onChange={(event) => handleChange(event, "age", "number")}
        />
      </div>
      <div>
        <label>City</label>
        <p>{profile.city}</p>
        <input
          value={profile.city}
          onChange={(event) => handleChange(event, "city", "string")}
        />
      </div>
    </div>
  );
}

function Exercise9Arrays() {
  const [fruits, setFruits] = useState(["Gurka", "Paprika", "Äpple"]);
  const [newFruit, setNewFruit] = useState("");

  const handleDelete = (fruit) => {
    setFruits(fruits.filter((all) => all !== fruit));
  };

  const handleAdd = () => {
    setFruits([newFruit, ...fruits]);
    setNewFruit("");
  };

  return (
    <div>
      <div>
        <label>Frukt</label>
        <input
          value={newFruit}
          onChange={(event) => setNewFruit(event.target.value)}
        />
        <button onClick={handleAdd}>Lägg till</button>
      </div>
      <ul>
        {fruits.map((fruit) => (
          <li key={fruit}>
            {fruit} <button onClick={() => handleDelete(fruit)}>Radera</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export { Exercise9Objects, Exercise9Arrays };
