import { Carousel } from "@material-tailwind/react";
 
export default function Example() {
  return (
    <Carousel transition={{ duration: 2 }} autoplay autoplayDelay={5000} loop={true} className="rounded-bl-[100px] relative lg:min-h-screen">
      <img
        src="/home3.jpeg"
              alt="image 1"
      />
      <img
        src="/home2.jpg"
              alt="image 2"
      />
      <img
        src="/home3.jpeg"
              alt="image 3"
      />
      <img
        src="/newhome.jpg"
              alt="image 3"
      />
      <img
        src="/homeimg.jpg"
              alt="image 3"
      />
    </Carousel>
  );
}