// reference in pages/BlogDetailPage.tsx and pages/SubmitBlog.tsx

export class BlogRequestModel {
  id: number;
  title: string;
  content: string;
  author: string;
  image: File | null;
  imageURL: string | null;

  constructor(apiResponse: any) {
    this.id = apiResponse.id;
    this.title = apiResponse.title;
    this.content = apiResponse.content;
    this.author = apiResponse.author;
    this.image = apiResponse.image ? new File([apiResponse.image], apiResponse.image.name) : null;
    this.imageURL = apiResponse.imageURL || null;
  }
}