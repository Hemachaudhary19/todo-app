
export const url = "http://localhost:5000/api";//base url of backend that is used by the frontend for call api

export const setHeaders = () => {  // function that returns headers : headers ik object hai that contain token jo login k time save hota ha 
  const headers = {
    headers: {
      "x-auth-token": localStorage.getItem("token"),//backend ka extra information bhejna mtlb user ki har request k sath token jayega for verification
    },
  };

  return headers;
};