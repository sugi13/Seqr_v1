import "../App.css";
import { useState, useEffect } from "react";
import {
  Globe,
  Person,
  LockOn,
  Shield,
  Crown,
  InstagramFill,
  WhatsappFill,
  AngularFill,
  NextjsFill,
  GoogleFill,
  DribbbleFill,
  GithubFill,
  PeopleGroup,
} from "akar-icons";
import { PasswordDb } from "../Firebase/FireBaseClient";
import { onSnapshot, collection, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { Copy, TrashCan, Edit } from "akar-icons";
import CryptoJS from "crypto-js";
import EditForm from "./EditForm";


function PasswordList() {

  const Secret_key = "Code_to_be_red";

  const WebsiteIcons = {
    Instagram: <InstagramFill size={16} className="Web_icon" />,
    Whatsapp: <WhatsappFill size={16} className="Web_icon" />,
    Amazon: <AngularFill size={16} className="Web_icon" />,
    Netflix: <NextjsFill size={16} className="Web_icon" />,
    Crown: <Crown size={16} className="Web_icon" />,
    Google: <GoogleFill size={16} className="Web_icon" />,
    Dribble: <DribbbleFill size={16} className="Web_icon" />,
    Github: <GithubFill size={16} className="Web_icon" />,
    Microsoft: <PeopleGroup size={16} className="Web_icon" />,
  }

  const [DataArray, setDataArray] = useState([]);
  const [search, setSearchTerm] = useState("");
  const [EditingItem, setEditingItem] = useState(null);
  //  const [UpdatePassword, setUpdatePassword] = useState("");

  const DbStore = collection(PasswordDb, "Forgotten_Data");

  // Fetch data from firestore
  useEffect(() => {
    const Unsubscribe = onSnapshot(DbStore, (snapshot) => {
      setDataArray(snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
    });
    return Unsubscribe;
  }, []);

  // Decrypt Password  //
  function DecryptData(accessCode) {
    const decrypted = CryptoJS.AES.decrypt(accessCode, Secret_key).toString(
      CryptoJS.enc.Utf8
    );
    try {
      return JSON.parse(decrypted)
    } catch (err) {
      return null;
    }
  }

  // Remove Data from Firestore
  const HandleRemove = async (id) => {
    const RemoveCode = doc(PasswordDb, "Forgotten_Data", id);
    await deleteDoc(RemoveCode)
  };

  //copy to clipboard //
  const CopyToClipboard = (id, accessCode) => {
    DataArray.map((item) => {
      if (item.id === id) {
        alert("Copy to clipboard");
        const decrypted = CryptoJS.AES.decrypt(accessCode, Secret_key).toString(
          CryptoJS.enc.Utf8
        );
        navigator.clipboard.writeText(JSON.parse(decrypted));
      }
    });
  };

  // data filter - search //
  const filteredData = DataArray.filter((item) => {
    return (
      item.Website.toLowerCase().includes(search.toLowerCase()) ||
      item.Username.toLowerCase().includes(search.toLowerCase())
    );
  });

  return (
    <div className="Table_list">
      <div className="Table_list_header">
        <input
          type="text"
          placeholder="search for a password"
          className="search"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <table>
        <thead>
          <tr>
            <th className="table_header">
              <Globe size={14} className="icon" />
              Website
            </th>
            <th className="table_header">
              <Person size={14} className="icon" />
              Username
            </th>
            <th className="table_header">
              <LockOn size={14} className="icon" />
              Password
            </th>
            <th className="table_header">
              <Shield size={14} className="icon" />
              Strength
            </th>
            <th className="table_header">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((data, Id) => (
            <tr key={Id}>
              <td className="table_data website" data-label="Website">
                {WebsiteIcons[data.Website] || WebsiteIcons['Crown']}
                {data.Website}
              </td>
              <td className="table_data" data-label="Username">{data.Username}</td>
              <td className="table_data hidden_password" data-label="Password">
                {DecryptData(data.Password)}
              </td>
              <td className="table_data strength" data-label="Strength" style={{
                color: data.Strength === "Strong" ? "#007a39" : data.Strength === "Medium" ? "#f9a801" : "#cd1f1d"
              }}>
                {data.Strength}
              </td>
              <td className="table_data actions_column" data-label="Actions">
                <button className="action_button">
                  <Copy size={17} color="#000" onClick={() => CopyToClipboard(data.id, data.Password)} />
                </button>
                <button className="action_button" onClick={() => HandleRemove(data.id)}>
                  <TrashCan size={17} color="#0a0a0a" />
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PasswordList;
