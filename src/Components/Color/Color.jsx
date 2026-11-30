import "./Color.css";
import { useState } from "react";
import ColorForm from "../ColorForm/ColorForm";
import CopyToClipboard from "../CopyToClipboard/CopyToClipboard";
import ContrastChecker from "../ContrastChecker/ContrastChecker";

export default function Color({ color, onDeleteColor, onEditColor }) {
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  return (<div className="color-card" style={{ backgroundColor: color.hex, color: color.contrastText }}>
    <h2 className="color-card-headline">{color.hex}</h2><CopyToClipboard hex={color.hex} />
    <p>{color.role}</p>
    <ContrastChecker hex={color.hex} contrastText={color.contrastText} />
    <button type="button" onClick={() => setShowConfirmation(true)}>Delete</button>
    {showConfirmation && (
      <>
    <br /><p className="color-card-headline">Really delete?</p>
    <button type="button" onClick={() => onDeleteColor(color.id)}>Confirm</button>
    <button type="button" onClick={() => setShowConfirmation(false)}>Cancel</button>
    </>)}
    <button onClick={() => setIsEditing(true)}>Edit</button>
    {isEditing && <ColorForm initialData={color} onSubmitColor={(data) => {onEditColor(color.id, data); setIsEditing(false)}} buttonLabel="Save" />}
    </div>);
}
