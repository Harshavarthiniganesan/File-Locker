import { use, useState } from "react";
import CryptoJS from "crypto-js";
import axios from "axios";
import {BrowserRouter as Router,Routes,Route,Link,BrowserRouter,useNavigate,} from "react-router-dom";
import "./TotalFileStyles.css";

function Encryption() {
  const [fileContent, setFileContent] = useState("");
  const [fileId, setFileId] = useState("");
  const [password, setPassword] = useState("");
  const [encryptedContent, setEncryptedContent] = useState("");
  const [hashedPassword, setHashedPassword] = useState("");
  const [displayEncrypt, setdisplayEncrypt] = useState(false);
  const navigate = useNavigate();
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();  // use to read the file content

    reader.onload = (event) => {
      //reader is the file uploaded it is async operation after reading it set the file content and once it done then the function will start run
      setFileContent(event.target.result);
    };
    reader.readAsText(file);
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const handleSubmit = async (e) => {
            e.preventDefault(); // by default if we submit a form it reload to avoid we do this
            if (!fileContent || !password || !fileId)
              return alert("File,File id and password  are required!");

              const hashedPassword = CryptoJS.SHA256(password).toString(); //CryptoJs is the js library used for cryptography and it helps in encryption,decryption,hashing 
              const encrypted = CryptoJS.AES.encrypt(fileContent, password).toString();//Advanced Encryption Standard technique is used  ,it use same key for both encrypt and decrypt
              setEncryptedContent(encrypted);
              alert("File Saved Sucessfully!");

            //sent  all data to backend
            const data = {
              file_id: fileId,
              backEncryptedContent: encrypted,
              passwordHash: hashedPassword,
          
            };

            try {
              await axios.post("http://localhost:5000/api/files", data);
            
            } catch (err) {
              console.error("Cannot sent the data to backend", err);
            }
            
            setFileId("");
            setFileContent("");
            setPassword("");
          };
          // handle file id
          const handleFileId = (e) => {
            setFileId(e.target.value);
          };
        // handle the go back button
          const handleGoBack = () => {
            navigate("/");
                  };
          return (
            <>
              {!displayEncrypt && (
                <div className="input-encrpt">
                  <h2 className="top-text">Encrption Phase</h2>
                  <form onSubmit={handleSubmit} className="entireForm">
                    <div className="fileId-upload">
                      <div className="elements-1">
                        <label htmlFor="file-id" id="file-id">
                          File Id:
                        </label>
                        <input
                          type="text"
                          value={fileId}
                          onChange={handleFileId}
                          id="file-id"
                        />{" "}
                        <br />
                      </div>
                      <div className="elements-2">
                        <label htmlFor="file-upload">Upload File:</label>
                        <input
                          type="file"
                          accept=".txt"
                          id="file-upload"
                          onChange={handleFileUpload}
                        />
                      </div>
                    </div>
                <div className="fileContent-password">
                      <h5>File Content:</h5>
                          <textarea value={fileContent} readOnly rows={10} cols={50} />
                          <br />
                          <label htmlFor="user-password">Password:</label>
                          <input
                            type="password"
                            id="user-password"
                            value={password}
                            onChange={handlePasswordChange}
                          />
                      <br />
                </div>
                <button type="submit" id="encryptButton">Encrypt the file</button>
                  </form>
                  <button onClick={handleGoBack}>Go Back to Home</button>
                </div>
              )}

            </>
          );
        }

export default Encryption;
