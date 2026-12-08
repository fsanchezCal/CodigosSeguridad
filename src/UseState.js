
import React from "react";


const SECURITY_CODE = 'paradigma'

function UseState({name}){
    const [state,setState] = React.useState({
        value: '',
        error: false,
        loading:false,
        deleted: false,
        confirmed: false
    });


console.log(state.value);

React.useEffect(()=>{
    console.log("Empezando el efecto")

        if(state.loading){
            setTimeout(()=>{
            console.log("Haciedo la validacion")
           
                setState((prevState) => {
                const isCodeIncorrect = state.value !== SECURITY_CODE;
                   return{ 
                    ...prevState,
                    error: isCodeIncorrect,
                    loading: false,
                    confirmed: !isCodeIncorrect

                   }
                })
                
            console.log("terminado la validacio")
        },3000)
    }
    console.log("Termindo el efecto")

},[state.loading])

   if(!state.deleted && !state.confirmed){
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
   else if(state.confirmed && !state.deleted){
        return(
            <React.Fragment>
                <p>Pedimos confirmacio.¿Estas seguro? </p>
                <button onClick={() =>{
                    setState({
                        ...state,
                        deleted: true
                    })

                }}>Si, elminar</button>
                <button onClick={()=>{
                    setState({
                        ...state,
                        confirmed :false
                    })
                }}>No, volver</button>
            </React.Fragment>
        );
   }
   else{
    return(
            <React.Fragment>
                <p>Eliminado co exito</p>
                <button onClick={()=>{
                    setState({
                        ...state,
                        confirmed :false,
                        deleted: false,
                        value : '',
                    })
                }}>Resetear, volver atras</button>
            </React.Fragment>
        );
   }
}

export {UseState};