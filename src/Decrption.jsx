import { useState } from "react";
import CryptoJS from "crypto-js";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./TotalFileStyles.css";

export default function Decrption() {
  const [decrptionFileId, setdecrptionFileId] = useState("");
  const [decryptedContent, setdecryptedContent] = useState("");
  const [normalPassword, setNormalPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  //Update Id function
  const handleDecryptFileId = (e) => {
    setdecrptionFileId(e.target.value);
  };
  //Update Password function
  const handleDecryptFilePassword = (e) => {
    setNormalPassword(e.target.value);
  };
  //OnSubmit Handle
  const handleSubmit = async (e) => {
    e.preventDefault(); // by default if we submit a form, it reload to avoid we do this

    if (!decrptionFileId || !normalPassword)
      return alert("File wants id and passowrd");
    
    const hashedPasswordInDecrypt = CryptoJS.SHA256(normalPassword).toString();
    //to get data from database
    try {
            const result = await axios.post(
              "http://localhost:5000/api/files/decrypt",
              { decrptionFileId, hashedPasswordInDecrypt, normalPassword }
            );
            if (result.data.success) {
              setdecryptedContent(result.data.finalResult);
              console.log("sucessfully sent from the front end decrption part :");
              setErrorMessage("")
            } else {
              setdecryptedContent("");
              setErrorMessage(" ⚠️ Wrong password or Invalid File ID");
                console.log("Failed to get the data");
            }
    } catch (err) {
          console.error("Not able to sent the decrpt to the backend for comapare",err);
          
          setErrorMessage("Cannot Get the File");
    }

  };
  //handle the go back to home button
  const handleGoBack = () => {
    navigate("/");
  };
  return (
    <>
    <div className="input-decrypt">
        <h2 className="top-text">Decrption Phase</h2>
           <form onSubmit={handleSubmit} className="decrypt-form">
        <div className="element-3">
                <label htmlFor="decrpt-file-id">
                  Enter the file's id you like to <br />decrypt:
                </label> <br />
                <input
                  type="text"
                  id="decrpt-file-id"
                  value={decrptionFileId}
                  onChange={handleDecryptFileId}
                />
                <br />
          </div>
         <div className="element-4">  
              <label id="password-label"htmlFor="decrpt-file-password">
                Enter the file's password <br />you like to decrypt:
              </label> <br />
              <input
                type="password"
                value={normalPassword}
                onChange={handleDecryptFilePassword}
                id="decrpt-file-password"
              />{" "}
              <br />
          </div>
        <button id="decrypt-button"type="submit">Submit</button>
        </form>
        {errorMessage && (
            <p style={{ color: "white", fontWeight: "bold" }}>{errorMessage}</p>
          )}
        <button onClick={handleGoBack}>Go Back to Home</button>

        <div>
          <h5>Decrypt Content:</h5>
          <textarea value={decryptedContent} readOnly rows={10} cols={50} />
        </div>
      </div>
    </>
  );
}
