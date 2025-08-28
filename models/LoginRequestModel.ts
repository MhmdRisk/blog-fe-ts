export class LoginRequestModel {
  email: string;
  password: string;

  constructor(apiResponse: any) {
    this.email = apiResponse.email;
    this.password = apiResponse.password;
  }
}