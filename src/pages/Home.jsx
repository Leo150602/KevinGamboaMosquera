import styled from "styled-components";
import { SeccionDos, SeccionTres, SeccionUno } from "../organismos/Secciones";

export function Home(){

    return(

        <DivPrincipal>

            <div className="parte1">
               <SeccionUno/> 
            </div>
            
            <div className="parte2">
                <SeccionDos/>
                <SeccionTres/>
            </div>
            

        </DivPrincipal>

    )

}
const DivPrincipal = styled.div`
    
    display: flex;
    height: 100vh;
    height: 100vh;
    overflow-y: hidden;

    .parte1{

        width: 25%;
        height: 100%;


    }

    .parte2{

        width: 75%;
        height: 100%;
        

    }

`