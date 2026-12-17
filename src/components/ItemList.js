import {Link} from 'react-router-dom';
function ItemList(){
   return (
    <>
       <h1>Item List</h1>
       <ul>
        <li key={1}><Link to={`/items/${1}`}>Item 1</Link></li>
        <li key={2}><Link to={`/items/${2}`}>Item 2</Link></li>
        <li key={3}><Link to={`/items/${3}`}>Item 3</Link></li>
       </ul>
    </>
   )
}

export default ItemList;