export class SingleBlogModel {
  id: number;
  title: string;
  content: string;
  author: string;
  image: string | null;
  imageURL: string | null;

  constructor(apiResponse: any) {
    this.id = apiResponse.id;
    this.title = apiResponse.title;
    this.content = apiResponse.content;
    this.author = apiResponse.author;
    
    this.image = apiResponse.image || apiResponse.imageURL || null;
    this.imageURL = apiResponse.imageURL || apiResponse.image || null;
  }
}