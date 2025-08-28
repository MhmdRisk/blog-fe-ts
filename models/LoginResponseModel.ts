export class LoginResponseModel {
  access_token: string;
  refresh_token: string;
  email: string;
  name: string;

  constructor(apiResponse: any) {
    this.access_token = apiResponse.access_token;
    this.refresh_token = apiResponse.refresh_token;
    this.email = apiResponse.email;
    this.name = apiResponse.name;
  }
}
