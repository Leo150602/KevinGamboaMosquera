import styled from "styled-components"

export function Nombre({texto, parte}){

    return(

        <H2>
            {texto} 
        </H2>

    )

}
const H2 = styled.h2`

    display: flex;
    height: 33%;
    text-align: center;
    justify-content: center;
    align-items: center;
    font-size: 20px;
    
`