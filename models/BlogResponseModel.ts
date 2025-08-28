import { SingleBlogModel } from "./SingleBlogModel";

export class BlogResponseModel {
  page: number;
  per_page: number;
  total_blogs: number;
  total_pages: number;
  data: Array<SingleBlogModel>;

  constructor(apiResponse: any) {
    this.page = apiResponse.page;
    this.per_page = apiResponse.per_page;
    this.total_blogs = apiResponse.total_blogs;
    this.total_pages = apiResponse.total_pages;
    this.data = apiResponse.data.map((blog: any) => new SingleBlogModel(blog));
  }
}