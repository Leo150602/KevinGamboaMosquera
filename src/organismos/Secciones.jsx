import styled from "styled-components"
import { ComponenteDos, ComponenteTres, ComponenteUno } from "../moleculas/Compoentes"

export function SeccionUno(){

    return(

        <Div1>
            <ComponenteUno/>
        </Div1>

    )
}
const Div1 = styled.div`
    
    
    height: 100%;
    margin-right: 20px;

`

export function SeccionDos(){

    return(

        <Div2>
            <ComponenteDos/>
        </Div2>

    )
}
const Div2 = styled.div`
    
    height: calc(55% - 20px);
    margin: 10px 30px;

`

export function SeccionTres(){
    const cantidad = ["PARTE UNO", "PARTE DOS", "PARTE TRES"]
    return(

        <Div3>
            {cantidad.map(componentes =>(

                <ComponenteTres parte={componentes} />

            ))}
            
        </Div3>

    )
}
const Div3 = styled.div`
    
    
    height: calc(45% - 20px);
    margin: 10px 30px;
    border-radius: 20px;   
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
    justify-content: space-between;


`