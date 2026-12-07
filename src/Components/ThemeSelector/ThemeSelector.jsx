import { useState } from "react";
import ThemeForm from "../ThemeForm/ThemeForm";

export default function ThemeSelector({ themes, selectedThemeId, onSelectTheme, onAddTheme, onEditTheme, onDeleteTheme }) {
const [isAddingTheme, setIsAddingTheme] = useState(false);
const [isEditingTheme, setIsEditingTheme] = useState(false);
const [isDeletingTheme, setIsDeletingTheme] = useState(false);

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
  <button onClick={() => setIsAddingTheme(true)}>Add</button><button type="button" disabled={selectedThemeId === "t1"} onClick={() => setIsEditingTheme(true)}>EDIT</button>
  <button type="button" disabled={selectedThemeId === "t1"} onClick={() => setIsDeletingTheme(true)} >DELETE</button>
  {isAddingTheme && (
  <ThemeForm onCancel={() => setIsAddingTheme(false)} onAddTheme={onAddTheme} />
)}

{isEditingTheme && (
  <ThemeForm onCancel={() => setIsEditingTheme(false)} onAddTheme={onEditTheme} initialName={selectedTheme.name} buttonLabel="UPDATE"/>
)}


{isDeletingTheme && (
  <div>
    <p>Really delete this theme?</p>
    <button type="button" onClick={() => {onDeleteTheme(); setIsDeletingTheme(false);
    }}>YES, DELETE</button>
    <button type="button" onClick={() => setIsDeletingTheme(false)}>CANCEL</button>
  </div>
)}

</>
);
}
  

