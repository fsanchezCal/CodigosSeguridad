
import React from "react";


const SECURITY_CODE = 'paradigma'

function UseState({name}){
const [error,setError] = React.useState(false);
const [loading,setLoadig] = React.useState(false);
const [value,setValue] = React.useState('');

console.log(value);

React.useEffect(()=>{
    console.log("Empezando el efecto")

        if(loading){
            setTimeout(()=>{
            console.log("Haciedo la validacion")
            if(value !== SECURITY_CODE){
                setError(true);
            }     
            setLoadig(false);
            console.log("terminado la validacio")
        },3000)
    }
    console.log("Termindo el efecto")

},[loading])

    return (
            <div>
                <h2>Elimiar {name}</h2>
                <p>Por favor, escribe el codigo de seguridad para comprobar </p>

                {(error) && !loading && (
                    <p>El codigo es incorrecto</p>
                )}

                {loading && (
                    <p>Cargando...</p>
                )}


                <input placeholder='Codigo de seguridad' value={value} 
                onChange={(event)=>{             
                    setValue(event.target.value)
                }}/>
                <button onClick={()=>{               
                    setLoadig(true);
                    setError(false);
                }}>Comprobar</button>
            </div>
        );
}

export {UseState};