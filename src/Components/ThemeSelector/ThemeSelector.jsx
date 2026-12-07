import { useState } from "react";
import ThemeForm from "../ThemeForm/ThemeForm";

export default function ThemeSelector({ themes, selectedThemeId, onSelectTheme, onAddTheme, onEditTheme }) {
const [isAddingTheme, setIsAddingTheme] = useState(false);
const [isEditingTheme, setIsEditingTheme] = useState(false);
const selectedTheme = themes.find(
  (theme) => theme.id === selectedThemeId
);
return (
<>
<select value={selectedThemeId} onChange={(event) => onSelectTheme(event.target.value)}>
        {themes.map((theme) => (
        <option key={theme.id} value={theme.id}>{theme.name}</option>
    ))}
  </select>
  <button onClick={() => setIsAddingTheme(true)}>Add</button>
  {isAddingTheme &&   <ThemeForm onCancel={() => setIsAddingTheme(false)} onAddTheme={onAddTheme}/>}
    <button type="button" disabled={selectedThemeId === "t1"} onClick={() => setIsEditingTheme(true)}>EDIT</button>
  </>
  )
}

