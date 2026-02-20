import useSWR from "swr";
import Something from "./components/Something.tsx";

export default function App() {

    const{data, error} = useSWR("https://x-colors.yurace.pro/api/random/blue",
        (url)=>fetch(url).then(res=>res.json())
    )

    if(!data) return <h2>Loading...</h2>
    if(error) return <h2>Something went bad</h2>


    return(
        <Something rgb={data.rgb}/>
    );
}


