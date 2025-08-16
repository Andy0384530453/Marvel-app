import { useEffect, useState } from "react";

function App() {
  const [characters, setCharacters] = useState([]);
  const [newChar, setNewChar] = useState({ name: "", realName: "", universe: "" });

  const loadCharacters = () => {
    fetch("http://localhost:5000/characters")
      .then(res => res.json())
      .then(setCharacters)
      .catch(console.error);
  };

  useEffect(() => {
    loadCharacters();
  }, []);

  const addCharacter = () => {
    fetch("http://localhost:5000/characters", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newChar),
    })
      .then(() => {
        setNewChar({ name: "", realName: "", universe: "" });
        loadCharacters();
      });
  };

  const deleteCharacter = (id) => {
    fetch(`http://localhost:5000/characters/${id}`, { method: "DELETE" })
      .then(() => loadCharacters());
  };

  const editCharacter = (id) => {
    const updatedName = prompt("Nom du personnage :");
    if (!updatedName) return;

    fetch(`http://localhost:5000/characters/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: updatedName }),
    })
      .then(() => loadCharacters());
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Marvel Characters</h1>

      <div className="mb-4">
        <input
          type="text"
          placeholder="Nom"
          value={newChar.name}
          onChange={e => setNewChar({ ...newChar, name: e.target.value })}
          className="border p-1 mr-2"
        />
        <input
          type="text"
          placeholder="Nom réel"
          value={newChar.realName}
          onChange={e => setNewChar({ ...newChar, realName: e.target.value })}
          className="border p-1 mr-2"
        />
        <input
          type="text"
          placeholder="Univers"
          value={newChar.universe}
          onChange={e => setNewChar({ ...newChar, universe: e.target.value })}
          className="border p-1 mr-2"
        />
        <button onClick={addCharacter} className="bg-blue-500 text-white px-2 py-1 rounded">Ajouter</button>
      </div>

      <table className="table-auto border-collapse border border-gray-400">
        <thead>
          <tr>
            <th className="border border-gray-400 px-2">ID</th>
            <th className="border border-gray-400 px-2">Nom</th>
            <th className="border border-gray-400 px-2">Nom réel</th>
            <th className="border border-gray-400 px-2">Univers</th>
            <th className="border border-gray-400 px-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {characters.map(char => (
            <tr key={char.id}>
              <td className="border border-gray-400 px-2">{char.id}</td>
              <td className="border border-gray-400 px-2">{char.name}</td>
              <td className="border border-gray-400 px-2">{char.realName}</td>
              <td className="border border-gray-400 px-2">{char.universe}</td>
              <td className="border border-gray-400 px-2">
                <button onClick={() => editCharacter(char.id)} className="bg-yellow-500 text-white px-2 py-1 rounded mr-1">Modifier</button>
                <button onClick={() => deleteCharacter(char.id)} className="bg-red-500 text-white px-2 py-1 rounded">Supprimer</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
