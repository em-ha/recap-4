import { useState, useEffect } from "react";

export default function CopyToClipboard({ hex }) {
    const [isCopied, setIsCopied] = useState(false);
    useEffect(() => {
        if (isCopied === true) {
            const timer = setTimeout(() => {
            setIsCopied(false);
            }, 3000);
            return () => clearTimeout(timer);
        }
}, [isCopied]);
    async function handleCopy() {
        await navigator.clipboard.writeText(hex);
        setIsCopied(true);
      }
      return (
        <>
        <button type="button" onClick={handleCopy}>{isCopied ? "Copied!" : "Copy to Clipboard"}</button>

        </>
    )
}