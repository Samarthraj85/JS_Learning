 let originalObj ={
            name:"Ajay",
            address:{city:"Delhi"}
        };
        // let shallowCopy =Object.assign({},originalObj);
        let shallowCopy={...originalObj};
        let deepCopy= JSON.parse(json.stringify(originalObj));
    originalObj.address.city = "Mumbai";
    console.log(shallowCopy.address.city);
    console.log(deepCopy.address.city);
    