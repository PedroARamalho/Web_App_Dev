// Library imports.
import axios, { AxiosResponse } from "axios";

// App imports.
import { config } from "./config";

// Define interface to describe a User.  Note that we'll only have an _id field when retrieving or adding, so
// it has to be optional.
export interface IUser { _id?: number, name: string, email: string, password: string }


// The worker that will perform User operations.
export class Worker {


  public async listUser(): Promise<IUser[]> {

    console.log("User.Worker.listUser()");

    const response: AxiosResponse = await axios.get(`${config.serverAddress}/user`);
    return response.data;

  }

  public async addUser(inUser: IUser): Promise<IUser> {

    console.log("User.Worker.addUser()", inUser);

    const response: AxiosResponse = await axios.post(`${config.serverAddress}/user`, inUser);
    return response.data;
  } 


  public async logUser(email: string, password: string): Promise<IUser> {

    const request = {
      params: {
        email: email,
        password: password
      }


    }

    const response: AxiosResponse = await axios.get(`${config.serverAddress}/user/login`, request);
    return response.data;
  }




} /* End class. */
