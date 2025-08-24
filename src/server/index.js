import express from "express";
import pg from "pg";
import cors from "cors";
import CryptoJS from "crypto-js";
import dotenv from "dotenv";
const port = 5000;
const app = express();
app.use(cors());
app.use(express.json());
dotenv.config()
// database connection
const db = new pg.Client({
  user: process.env.DB_USER,       
  host:process.env.DB_HOST,
  database:process.env.DB_NAME, 
  password: process.env.DB_PASSWORD,
  port: process.env,DB_PORT
});

db.connect()
  .then(() => console.log("Database connected"))
  .catch(err => console.error("DB connection error", err));


//Store all value that user gave in the table from Encryption Side
  app.post("/api/files",async(req,res)=>{
      const { file_id,backEncryptedContent, passwordHash }=req.body;
      try{
        
        await db.query("Insert into encrptDatastore (file_id, encrypted_content,password_hash) VALUES($1, $2, $3)",[file_id,backEncryptedContent,passwordHash]); 
        res.json({ success: true, message: "File saved successfully!" });
        
      }
      catch(err){
        console.error("Error in storing the values in database",err)
      }
  }) 


//Accept the data from Decryption Phase
app.post("/api/files/decrypt",async(req,res)=>{
    const{decrptionFileId,hashedPasswordInDecrypt,normalPassword}=req.body;
    try{
        const allData=await db.query("Select * from encrptdatastore where file_id=$1",[decrptionFileId]);//it return a object eg:allData.rows[0].password_hash
              if (allData.rows.length === 0) {
              return res.json({ success: false, message: "File not found" });
            }
            if(allData.rows[0].password_hash === hashedPasswordInDecrypt )
              {
              const finalResult= CryptoJS.AES.decrypt(allData.rows[0].encrypted_content,normalPassword).toString(CryptoJS.enc.Utf8);
                console.log("successful decrpted and sended  ",finalResult)
              res.json({ success: true, finalResult });
            }
            else{
                console.log("wrong passoword invalid")
                  res.json({ success: false ,message:"Invalid Password"});
            }
    }
    catch(err){
        console.error("It cannot fetch the data using decryption data and make a compare",err)
    }
})



app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
