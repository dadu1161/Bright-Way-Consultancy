import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { useSelector } from "react-redux";

const responsive = {
    desktop: { breakpoint: { max: 3000, min: 1200 }, items: 3, slidesToSlide: 1 },
    tablet: { breakpoint: { max: 1200, min: 464 }, items: 2, slidesToSlide: 1 },
    mobile: { breakpoint: { max: 464, min: 0 }, items: 1, slidesToSlide: 1 },
};

const Stars = () => (
    <div className="flex items-center gap-0.5 mb-3">
        {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4 text-[#FDB241]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
        ))}
    </div>
);

const HomeTestimonials = () => {
    const testimonials = useSelector((state) => state.testimonial.testimonials);

    return (
        <div className="pb-4">
            <Carousel
                swipeable
                draggable={false}
                showDots
                responsive={responsive}
                infinite
                autoPlay
                autoPlaySpeed={3500}
                keyBoardControl
                customTransition="all 400ms ease"
                transitionDuration={400}
                containerClass="carousel-container"
                removeArrowOnDeviceType={["desktop", "tablet", "mobile"]}
                dotListClass="custom-dot-list-style"
                itemClass="px-3 pb-8"
            >
                {testimonials?.length > 0 &&
                    testimonials.map((test, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 flex flex-col gap-4 h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        >
                            <Stars />

                            <blockquote className="text-gray-600 text-sm leading-relaxed flex-1 italic">
                                &ldquo;{test.message?.length <= 150 ? test.message : test.message?.slice(0, 150) + "…"}&rdquo;
                            </blockquote>

                            <div className="flex items-center gap-3 mt-2 pt-4 border-t border-gray-100">
                                <img
                                    src={test.photo}
                                    alt={test.full_name}
                                    className="w-12 h-12 rounded-full object-cover border-2 border-[#FCB102] shrink-0"
                                />
                                <div>
                                    <p className="text-sm font-bold text-[#2C3F63]">{test.full_name}</p>
                                    <p className="text-xs text-gray-500 font-medium">{test.profession}</p>
                                </div>
                            </div>
                        </div>
                    ))}
            </Carousel>
        </div>
    );
};

export default HomeTestimonials;