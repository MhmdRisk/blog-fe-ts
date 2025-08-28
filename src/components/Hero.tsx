function Hero() {
  return (
    <div className="text-white w-full pt-36 pb-24 dark-grey-background rounded-b-[60px]">

      <div className="ml-36 mr-36">
        <p className="font-light text-white">Home /
          <span className="pink-text"> Blogs</span>
        </p>

        <div className="flex flex-row items-center font-semibold text-5xl grey-text mt-2 mb-2">
          <p className="white-hover">All Latest News</p>
          <p className="ml-6 white-hover">Press Releases</p>
          <p className="ml-6 white-text">Blogs</p>
        </div>

        <div className="">
          <p className="font-light">
            Stay informed with the latest news from A2Z Media. Our press releases provide updates on significant achievements, new initiatives, and upcoming events, keeping you connected with our journey.
          </p>
        </div>
      </div>

    </div>
  );
}

export default Hero

