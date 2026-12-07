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
  const [selectedThemeId, setSelectedThemeId] = useState("t1");
  const selectedTheme = themes.find(
  (themes) => themes.id === selectedThemeId
);
const selectedColors = colors.filter((color) => (
 selectedTheme.colors.includes(color.id)
));
  function handleAddColor(newColor) {
    const colorWithId = { ...newColor, id: nanoid() };
    const updateColors = [colorWithId, ...colors];
    console.log(colorWithId);
  setColors(updateColors);
  const updatedThemes = themes.map((theme) => {
    if (theme.id === selectedThemeId) {
      return {
        ...theme,
        colors: [colorWithId.id, ...theme.colors],
      };
    
    } else {
    return theme;
}
  });  
  setThemes(updatedThemes);
  }
  function handleDeleteColor(id) {
    const updatedColors = colors.filter((color) => color.id !== id);
    setColors(updatedColors);
   const updatedThemes = themes.map((theme) => {
      if (theme.id === selectedThemeId) {
        return {
  ...theme,
  colors: theme.colors.filter((colorId) => colorId !== id),
};
} else {
  return theme;
}
});
setThemes(updatedThemes);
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

function handleAddTheme(newTheme) {
  const themeWithId = {
    id: nanoid(),
    name: newTheme.name,
    colors: []
  }
  const updatedThemes = [themeWithId, ...themes];
  setThemes(updatedThemes);
  setSelectedThemeId(themeWithId.id);
}

function handleEditTheme(updatedTheme) {
  const updatedThemes = themes.map((theme) => {
    if (theme.id === selectedThemeId) {
      return { ...theme, name: updatedTheme.name };
    } else {
      return theme;
    }
  });
  setThemes(updatedThemes);
}

function handleDeleteTheme() {
  if (selectedThemeId === "t1") return;

  const updatedThemes = themes.filter(
    (theme) => theme.id !== selectedThemeId
  );

  const updatedColors = colors.filter(
    (color) => !selectedTheme.colors.includes(color.id)
  );

  setThemes(updatedThemes);
  setColors(updatedColors);
  setSelectedThemeId("t1");
}

  return (
    <>
      <h2>Theme Creator</h2>
      <ThemeSelector themes={themes} selectedThemeId={selectedThemeId} onSelectTheme={setSelectedThemeId} onAddTheme={handleAddTheme} onEditTheme={handleEditTheme} onDeleteTheme={handleDeleteTheme}/>
      <ColorForm onSubmitColor={handleAddColor} />
      {selectedColors.map((color) => (
        <Color key={color.id} color={color} onDeleteColor={handleDeleteColor} onEditColor={handleEditColor} />
      ))}
      {selectedColors.length === 0 && <p>Please add some new colors.</p>}
    </>
  );
}

export default App;
