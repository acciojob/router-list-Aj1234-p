import { BrowserRouter, Routes, Route } from "react-router-dom";
import ItemList from './ItemList';
import ItemDetails from './ItemDetails';
function App(){
  return(
    <>
       <div id="main">
          <BrowserRouter>
             <Routes>
              <Route path="/" element={<ItemList/>}></Route>
              <Route path="/items/:id" element={<ItemDetails/>}></Route>
              <Route path="*" element={<p>Page Not found.</p>}></Route>
             </Routes>
          </BrowserRouter>
       </div>
    </>
  )
}

export default App;