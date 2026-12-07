export default function ThemeForm({ onCancel, onAddTheme, initialName = "", buttonLabel = "CREATE" }) {
    function handleSubmit(event) {
        console.log("form submitted");
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);
  onAddTheme(data);
  onCancel();
}
    return (
    <>
    <form onSubmit={handleSubmit}>
        <label htmlFor="name">Theme name</label>
        <input id="name" name="name" required defaultValue={initialName} ></input>
        <button type="submit">{buttonLabel}</button>
        <button type="button" onClick={onCancel} >CANCEL</button>
    </form>
    </>)
}