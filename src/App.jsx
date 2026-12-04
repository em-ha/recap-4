import { initialColors } from "./lib/colors";
import Color from "./Components/Color/Color";
import ColorForm from "./Components/ColorForm/ColorForm";
import "./App.css";
import { useState } from "react";
import { nanoid } from "nanoid";
import { initialThemes } from "./lib/themes";
import ThemeSelector from "./Components/ThemeSelector/ThemeSelector";


function App() {
  const [colors, setColors] = useState(initialColors);
  const [themes, setThemes] = useState(initialThemes);
  const [selectedThemeId, setSelectThemeId] = useState("t1");
  function handleAddColor(newColor) {
    const colorWithId = { ...newColor, id: nanoid() };
    const updateColors = [colorWithId, ...colors];
    console.log(colorWithId);
  setColors(updateColors);
  }
  function handleDeleteColor(id) {
    const updatedColors = colors.filter((color) => color.id !== id);
    setColors(updatedColors);
  }
  function handleEditColor(id, updateColor) {
    const updateColors = colors.map((color) => {
    if (color.id === id) {
    return { ...color, ...updateColor };
  } else {
    return color;
  }
  });

    setColors(updateColors);
  }
  return (
    <>
      <h2>Theme Creator</h2>
      <ThemeSelector themes={themes} />
      <ColorForm onSubmitColor={handleAddColor} />
      {colors.map((color) => (
        <Color key={color.id} color={color} onDeleteColor={handleDeleteColor} onEditColor={handleEditColor} />
      ))}
      {colors.length === 0 && <p>Please add some new colors.</p>}
    </>
  );
}

export default App;
