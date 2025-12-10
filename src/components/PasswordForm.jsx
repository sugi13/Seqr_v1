import "../App.css";
import { useState } from "react";
import { PasswordDb } from "../Firebase/FireBaseClient";
import { collection, addDoc } from "firebase/firestore";
import CryptoJS from "crypto-js";


function PasswordForm({ HideForm }) {
    
    const Secret_key = "Code_to_be_red";

    const [Website, setWebsite] = useState("");
    const [UserName, setUsername] = useState("");
    const [Password, setPassword] = useState("");

    const DBcollectionRef = collection(PasswordDb, "Forgotten_Data");
    
    let Strength = "";

    // Add Password to Firestore

    const AddDataToDB = async () => {
        
        const EncryptedPassword = CryptoJS.AES.encrypt(JSON.stringify(Password), Secret_key).toString();
        
        await addDoc(DBcollectionRef, {
            Website: Website,
            Username: UserName,
            Password: EncryptedPassword,
            Strength: Strength
        })
        setTimeout(() => {
            HideForm(false);
        }, 2000)
    }

    // Password Strength Checker
    const PasswordCheck = (password) => {
        let score = 0;

        if (password.length >= 8) score++;
        if (password.length >= 12) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        let label = "";
        let color = "";

        if (score <= 2) {
            label = "Add more characters & symbols";
            color = "red";
            Strength = "Weak";
            
        } else if (score <= 4) {
            label = "Decent, but can be improved!";
            color = "orange";
            Strength = "Medium";
        } else {
            label = "Good combination of characters";
            color = "green";
            Strength = "Strong";
        }

        return (
            <div>
                <p style={{ color }} className="password_strength">{label}</p>
            </div>
        );
    }


    return (
        <div className="Password_form">
            <div className="form_container">
                <div className="form">
                    <div className="form_header">
                        <h2>Add New Password</h2>
                    </div>
                    <div className="container">
                        <label>Website</label>
                        <input type="text" value={Website} placeholder="e.g: Dribble" onChange={(e) => setWebsite(e.target.value)} />
                        <span></span>
                    </div>
                    <div className="container">
                        <label>Username</label>
                        <input type='text' value={UserName} placeholder="User name" onChange={(e) => setUsername(e.target.value)} />
                        <span></span>
                    </div>
                    <div className="container">
                        <label>Password</label>
                        <input type="text" value={Password} placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
                        <span></span>
                    </div>
                    {PasswordCheck(Password)}
                    <div className="action-btn">
                        <button className="Add_btn" onClick={AddDataToDB}>Add</button>
                        <button className="Cancel_btn" onClick={() => HideForm(false)}>Cancel</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PasswordForm