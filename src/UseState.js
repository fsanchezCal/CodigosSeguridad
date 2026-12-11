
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


const onConfirm = () => {
 setState((prevState) => {
        const isCodeIncorrect = prevState.value !== SECURITY_CODE;
            return{ 
            ...prevState,
            error: isCodeIncorrect,
            loading: false,
            confirmed: !isCodeIncorrect

            }
        })
}

const onWrite =(newValue) => {
     setState({
        ...state,
        value:newValue
    });
};

const onCheck=()=>{
     setState({
        ...state,
        loading:true,
        error:false
    })
};

const onDelete =()=>{
     setState({
        ...state,
        deleted: true
    })
}

const onBack = () =>{
     setState({
        ...state,
        confirmed :false
    })
};

const onReset = () => {
setState({
        ...state,
        confirmed :false,
        deleted: false,
        value : '',
    })
}

React.useEffect(()=>{
    console.log("Empezando el efecto")

        if(state.loading){
            setTimeout(()=>{
            console.log("Haciedo la validacion")
               onConfirm();              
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
                   onWrite(event.target.value);
                }}/>
                <button onClick={()=>{               
                   onCheck();
                }}>Comprobar</button>
            </div>
        );
   }
   else if(state.confirmed && !state.deleted){
        return(
            <React.Fragment>
                <p>Pedimos confirmacio.¿Estas seguro? </p>
                <button onClick={() =>{
                   onDelete();

                }}>Si, elminar</button>
                <button onClick={()=>{
                   onBack();
                }}>No, volver</button>
            </React.Fragment>
        );
   }
   else{
    return(
            <React.Fragment>
                <p>Eliminado co exito</p>
                <button onClick={()=>{
                    onReset();
                }}>Resetear, volver atras</button>
            </React.Fragment>
        );
   }
}

export {UseState};