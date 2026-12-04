

export default function ThemeSelector({ themes }) {
return <select>
        {themes.map((theme) => (
        <option key={theme.id} value={theme.id}>{theme.name}</option>
    ))}
  </select>
}