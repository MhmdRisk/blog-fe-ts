

export class CreateBlogRequestModel {
  id: string;
  title: string;
  content: string;
  author: string;
  image: File | null;

  constructor(apiResponse: any) {
    this.id = apiResponse.id;
    this.title = apiResponse.title;
    this.content = apiResponse.content;
    this.author = apiResponse.author;
    this.image = apiResponse.image ? new File([apiResponse.image], apiResponse.image.name) : null;
  }
}