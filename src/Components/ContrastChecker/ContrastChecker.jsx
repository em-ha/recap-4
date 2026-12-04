import useSWR from "swr";

export default function Contrast({ hex, contrastText }) {
    const convertedHex = hex.replace("#", "");
    const convertedContrastText = contrastText.replace("#", "");
    const url = `https://webaim.org/resources/contrastchecker/?fcolor=${convertedContrastText}&bcolor=${convertedHex}&api`
    const { data, isLoading, error } = useSWR(url, fetcher);
    if (isLoading) {
        return <p>Checking contrast...</p>;
    }
    if (error) {
        return <p>Unable to check contrast</p>
    }

    let status;
    let backgroundColor;
    if (data.AA === "pass") {
        status = "Yep";
        backgroundColor = "#48bb78"
    }
    else if (data.AALarge === "pass") {
        status = "Kinda";
        backgroundColor = "#ffa500"
    }
    else {
        status = "Nope";
        backgroundColor = "#ff4545"

    }

    console.log(data);
    return(
        <>
        <p>{data.ratio}</p>
        <p style={{backgroundColor: backgroundColor, color: "black"}}>Overall Contrast Score: {status}</p>
        </>
    )
    
}
const fetcher = (url) => fetch(url).then((res) => res.json());



