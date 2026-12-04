

export default function ThemeSelector({ themes, selectedThemeId, onSelectTheme }) {
return <select value={selectedThemeId} onChange={(event) => onSelectTheme(event.target.value)}>
        {themes.map((theme) => (
        <option key={theme.id} value={theme.id}>{theme.name}</option>
    ))}
  </select>
}