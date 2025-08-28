export class SignupResponseModel {
  access_token: string;
  refresh_token: string;
  name: string;
  email: string;
  password: string;

  constructor(apiResponse: any) {
    this.access_token = apiResponse.access_token;
    this.refresh_token = apiResponse.refresh_token;
    this.name = apiResponse.name;
    this.email = apiResponse.email;
    this.password = apiResponse.password;
  }
}