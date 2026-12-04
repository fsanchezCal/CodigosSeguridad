
import React from "react";


const SECURITY_CODE = 'paradigma'

function UseState({name}){
    const [state,setState] = React.useState({
        value: '',
        error: false,
        loading:false
    });


console.log(state.value);

React.useEffect(()=>{
    console.log("Empezando el efecto")

        if(state.loading){
            setTimeout(()=>{
            console.log("Haciedo la validacion")
                setState({
                    ...state,
                    error: state.value !== SECURITY_CODE,
                    loading: false
                })
                
            console.log("terminado la validacio")
        },3000)
    }
    console.log("Termindo el efecto")

},[state.loading])

    return (
            <div>
                <h2>Elimiar {name}</h2>
                <p>Por favor, escribe el codigo de seguridad para comprobar </p>

                {(state.error) && !state.loading && (
                    <p>El codigo es incorrecto</p>
                )}

                {state.loading && (
                    <p>Cargando...</p>
                )}


                <input placeholder='Codigo de seguridad' value={state.value} 
                onChange={(event)=>{             
                    setState({
                        ...state,
                        value:event.target.value
                    })
                }}/>
                <button onClick={()=>{               
                    setState({
                        ...state,
                        loading:true,
                        error:false
                    })
                }}>Comprobar</button>
            </div>
        );
}

export {UseState};