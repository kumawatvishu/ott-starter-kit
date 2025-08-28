import AxiosAdapter from "axios-mock-adapter";
import axios from "axios";
import { database, uniqueID } from "./faker-db-generation";

export const myAxios = axios.create({
  baseURL: "https://some-domain.com/api/",
  timeout: 1000,
  headers: { "X-Custom-Header": "foobar" },
});

const mock = new AxiosAdapter(myAxios);
const userId = uniqueID();
mock.onPost("/login").reply(function (config) {
  const { email, password } = JSON.parse(config.data);

  const user = database.users.find(
    (user) => user.email === email && user.password === password
  );
  
  if (user) {
    return [
      200,
      {
        user,
      },
    ];
  }

  return [
    500,
    {
      message: "Invalid login credentials",
      user,
    },
  ];
});

mock.onPost("/signup").reply(function (config) {
  const { name,email,password } = JSON.parse(config.data);
  
  let user = database.users.find(
    (user) => user.email === email 
  );
  if (!user) {
    user={
      id: userId,
      firstName: name,
      lastName: "",
      email,
      password,
    }
   
    database.users.push(user);
    console.log(user);
    
    return [
      200,
      {
        user,
      },
    ];
  }

  return [
    500,
    {
      message: "Already Exist",
      user
    },
  ];
});