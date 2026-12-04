import { useState } from "react";

export default function ThemeSelector({ themes, selectedThemeId, onSelectTheme }) {
const [isAddingTheme, setIsAddingTheme] = useState(false);
return (
<>
<select value={selectedThemeId} onChange={(event) => onSelectTheme(event.target.value)}>
        {themes.map((theme) => (
        <option key={theme.id} value={theme.id}>{theme.name}</option>
    ))}
  </select>
  <button onClick={() => setIsAddingTheme(true)}>Add</button>
  </>
  )
}

