import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Redirect } from "react-router-dom";

import { makeStyles } from "@material-ui/core/styles";
import { Typography, TextField, Button } from "@material-ui/core";
import { signUp } from "../../store/actions/authActions";

const useStyles = makeStyles({
  formStyle: {
    margin: "0px auto",
    padding: "30px",
    borderRadius: "9px",
    boxShadow: "0px 0px 12px -3px #000000",
  },
  spacing: {
    marginTop: "20px",
  },// ui styles hook hai 
});

const SignUp = () => {
  const classes = useStyles(); //  upr bale styles call kiye or boh classes mai store honge 
  const auth = useSelector((state) => state.auth);
  const dispatch = useDispatch(); 
  const [user, setUser] = useState({ // update krne k liye 
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault(); // reloading rokta hai 
    dispatch(signUp(user));  // redux mai value bejega jo jo user sign up honge 
    setUser({ name: "", email: "", password: "" });// fir se use null kr denge 
  };

  if (auth._id) return <Redirect to="/" />; // sign up k badh home page show hoga 

  return (
    <>
      <form
        noValidate
        autoComplete="off"
        className={classes.formStyle}
        onSubmit={handleSubmit}  //func call hoga 
      >
        <Typography variant="h5">signUp;</Typography>
        <TextField
          className={classes.spacing}
          id="enter-name"
          label="enterName"
          variant="outlined"
          fullWidth
          value={user.name}
          onChange={(e) => setUser({ ...user, name: e.target.value })} // enter krenge user ka name
        />
        <TextField
          className={classes.spacing}
          id="enter-email"
          label="enterEmail"
          variant="outlined"
          fullWidth
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })} 
        />
        <TextField
          className={classes.spacing}
          id="enter-password"
          type="password"
          label="enterPassword"
          variant="outlined"
          fullWidth
          value={user.password}
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />
        <Button
          variant="contained"
          color="primary"
          className={classes.spacing}
          type="submit"
        >
          SignUp
        </Button>
      </form>
    </>
  );
};

export default SignUp;