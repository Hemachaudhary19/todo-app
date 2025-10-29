import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Redirect } from "react-router-dom";

import { makeStyles } from "@material-ui/core/styles";
import { Typography, TextField, Button } from "@material-ui/core";

import { signIn } from "../../store/actions/authActions";

const useStyles = makeStyles({//ui styles hook hai jaise space bgera add krna  
  formStyle: {
    margin: "0px auto",
    padding: "30px",
    borderRadius: "9px",
    boxShadow: "0px 0px 12px -3px #000000",
  },
  spacing: {
    marginTop: "20px",
  },
});

const SignIn = () => { // ik function hai 
  const classes = useStyles(); // upr bala usestyle call kiya hai jo styling classes object mai store krta hai 
  const auth= useSelector((state) => state.auth);  //redux se value select krne ke liye use selector use krte hai
  const dispatch = useDispatch(); //dispatch k sath hum element ko call kr skte hai
  const [creds, setCreds] = useState({  // initial khali value update krbane k liye 
    email: "",
    password: "",
  });

  const handleSubmit = (e) => { // event hai jo form submit k liye btn pr lgaya jayega
    e.preventDefault(); // page ko bar bar reloading se bchata hai
    dispatch(signIn(creds.email, creds.password));   // dispatch lgakar hmne save info get ki hai redux se
    setCreds({ email: "", password: "" }); // after that hmne fir se inko null krdiya 
  };

  if (auth._id) return <Redirect to="/" />;  // jb user login ho jayega tb route kam krega or user home page pr chla jayega

  return (
    <>
      <form
        noValidate
        autoComplete="off"
        className={classes.formStyle}
        onSubmit={handleSubmit} // handlesubmit function call kiya hai 
      >
        <Typography variant="h5">signIn;</Typography>  
        <TextField
          className={classes.spacing}//input type hai  jisme hum email enter krenge
          id="enter-email"
          label="enterEmail"
          variant="outlined"
          fullWidth
          value={creds.email}
          onChange={(e) => setCreds({ ...creds, email: e.target.value })} // jha pe boh bali value hit ho jayegi jo hum enter krenge
        />
        <TextField
          className={classes.spacing}
          id="enter-password"
          type="password"
          label="enterPassword"
          variant="outlined"
          fullWidth
          value={creds.password} // same upr ki trh password hit ho jayega 
          onChange={(e) => setCreds({ ...creds, password: e.target.value })}
        />
        <Button
          variant="contained"
          color="primary"
          className={classes.spacing}
          type="submit"
        >
          SignIn
        </Button>
      </form>
    </>
  );
};

export default SignIn;