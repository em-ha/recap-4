export default function ThemeForm({ onCancel }) {
    function handleSubmit(event) {
        console.log("form submitted");
  event.preventDefault();
  const formData = new FormData(event.target);
  const data = Object.fromEntries(formData);
  console.log(data);
}
    return (
    <>
    <form onSubmit={handleSubmit}>
        <label htmlFor="name">Theme name</label>
        <input id="name" name="name" required ></input>
        <button type="submit" >CREATE</button>
        <button type="button" onClick={onCancel} >CANCEL</button>
    </form>
    </>)
}