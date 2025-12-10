import "./App.css";
import PasswordTable from "./components/PasswordTable";
import PasswordForm from "./components/PasswordForm";
import { Plus, Search, ChevronRight } from "akar-icons";
import { useState } from "react";

function App() {
  const [ShowSearch, setShowSearch] = useState(false);
  const [ShowForm, setShowForm] = useState(false);


  const handleFormDisplay = () => {
    setShowForm(!ShowForm);
  }

  return (
    <div className="App">
      <div className="Nav_parent">
        <div className="Nav_child">
          <div className="Brand_name">
            <h1>Seqr</h1>
          </div>
          <div className="search_bar">
            <button className="add_password" onClick={handleFormDisplay}>
              Add Password <Plus size={14} />
            </button>
          </div>
        </div>
      </div>
      {ShowForm && <PasswordForm HideForm={setShowForm} />}
      <PasswordTable />
    </div>
  );
}

export default App;
