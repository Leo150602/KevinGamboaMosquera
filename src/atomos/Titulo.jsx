import styled from "styled-components"

export function Titulo({titulo}){

    return(

        <H3>
            {titulo}
        </H3>

    )

}
const H3 = styled.h3`

    background-color: white;
    height: 33%;
    width: 100%;
    border-bottom-left-radius: 20px;
    border-bottom-right-radius: 20px;
    font-size: 20px;
    padding-top: 10px;

`