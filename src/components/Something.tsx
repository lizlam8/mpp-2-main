import styled from "styled-components";

const StyledDiv = styled.div`
    width: 800px;
    height: 800px;
    background-color: ${(theme)=>theme.theme};
`

export default function Something(rgb:{rgb:string}){
    console.log("from Something component: "+rgb.rgb);

    return(
        <StyledDiv theme={rgb.rgb}>

        </StyledDiv>
    )
}