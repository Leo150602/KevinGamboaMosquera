import styled from "styled-components"
import { Nombre } from "../atomos/Nombre"
import { Titulo } from "../atomos/Titulo"

export function ComponenteUno(){

    return(

        <DivP1>
            <Nombre texto="COMPONENTE UNO" />
        </DivP1>

    )

}
const DivP1 = styled.div`

    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    border-top-right-radius: 20px;
    border-bottom-right-radius: 20px;
    border: solid gray 1.8px;
    background-color: #dfdfdf;
    height: 100%;
    width: 100%;
    align-items: center;
    text-align: center;

`

export function ComponenteDos(){

    return(

        <DivP2>
            <Nombre texto="COMPONENTE DOS" />
        </DivP2>

    )

}
const DivP2 = styled.div`

    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    border-radius: 20px;
    border: solid gray 1.8px;
    background-color: #dfdfdf;
    height: 100%;
    width: 100%;
    align-items: center;
    text-align: center;

`

export function ComponenteTres({parte}){

    return(

        <DivP3>
            <Nombre texto="COMPONENTE TRES"/>
            <Nombre texto={parte}/>
            <Titulo titulo="TITULO"  />
        </DivP3>

    )

}
const DivP3 = styled.div`

    display: flex;
    flex-direction: column;
    justify-content: space-around;
    border-radius: 20px;
    border: solid gray 1.8px;
    flex: 1;
    
    align-items: center;
    text-align: center;
    background-color: #b6bbc5;

`