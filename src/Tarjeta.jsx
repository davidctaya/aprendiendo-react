function Tarjeta(props){
    return(
        <div>
            <h2>{props.titulo}</h2>
            <p>{props.descripcion}</p>
            <small>Autor:{props.autor}</small>
        </div>
    );
}
export default Tarjeta;