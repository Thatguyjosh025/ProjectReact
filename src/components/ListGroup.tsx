
function ListGroup() {
    
const items = ["Apple", "Orange", "Banana", "Grapes","Mango"]
  return(
        <>
        <h1>List Group</h1>
        <ul className="list-group">
            {items.map(item => <li className="list-group-item">{item}</li>)}
        </ul>
        </>
  );
}

export default ListGroup;
