const axios = require("axios");
const qs = require("qs"); // to encode form data

const data = qs.stringify({
    recipients: "+251928405270", // use international format
    message: "hello",
    apikey: "d72261870d3feee47fd6948c006b74bd3fee03ad422c6f90"
});

axios.post("https://api.smsmobileapi.com/sendsms/", data, {
    headers: {
        "Content-Type": "application/x-www-form-urlencoded"
    }
})
    .then(response => console.log(response.data))
    .catch(error => console.error(error));