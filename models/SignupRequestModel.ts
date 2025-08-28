export class SignupRequestModel {
  name: string;
  email: string;
  password: string;

  constructor(apiResponse: any) {
    this.name = apiResponse.name;
    this.email = apiResponse.email;
    this.password = apiResponse.password; 
  }
}
