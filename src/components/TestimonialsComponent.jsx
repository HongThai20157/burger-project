// 1. Import component của Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
// 2. Import các module tính năng (Autoplay, Pagination)
import { Autoplay, Pagination } from 'swiper/modules';

// 3. Import CSS của Swiper
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    text: "Honestly the best burgers I've ever had. The smash burger is incredible - perfectly crispy edges, juicy inside, and those pickles! We come every Friday now.",
    avatar: "img/testimonial/1.jpg",
    name: "Monica Wilber",
    role: "Regular Customer",
    rating: 5,
  },
  {
    text: "Ordered delivery and the food arrived hot and fresh in 22 minutes. Portions are generous. Sarab has become my go-to comfort food spot without question.",
    avatar: "img/testimonial/2.jpg",
    name: "Cameron Fox",
    role: "Food Blogger",
    rating: 5,
  },
  {
    text: "The truffle pasta blew my mind. I didn't expect that quality from a fast food place. Great ambiance, super friendly staff. Highly recommended!",
    avatar: "img/testimonial/3.jpg",
    name: "Priya Sharma",
    role: "Food Enthusiast",
    rating: 5,
  },
  {
    text: "Catered our office party of 50 people and everything was flawless. Fresh, delicious, on time and well presented. Nashville chicken was the absolute star!",
    avatar: "img/testimonial/4.jpg",
    name: "David Park",
    role: "Corporate Client",
    rating: 5,
  },
];

const arrRating = [];
for (let i = 0; i < 5; i++) {
    for (let j = 0; j < i + 1; j++){
        arrRating.push(<i className="fas fa-star"></i>)
    }
}
export default function TestimonialsComponent() {
    return (
        <>
            <section id="testimonials">
                <div className="container">
                    <div className="text-center mb-5" data-aos="fade-up">
                    <span className="slbl">What People Say</span>
                    <h2 className="stitle">Our Customers <span>Feedback</span></h2>
                    <div className="sline"></div>
                    </div>
                    <div>
                        <Swiper className="tesSwiper" data-aos="fade-up"
                            modules={[Autoplay, Pagination]}
                            slidesPerView={1}
                            spaceBetween={22}
                            loop={true}
                            autoplay={{
                                delay: 4000,
                                disableOnInteraction: false,
                            }}
                            pagination={{
                                clickable: true, // Tự động tạo chấm tròn pagination, không cần thẻ <div class="swiper-pagination">
                            }}
                            breakpoints={{
                                640: { slidesPerView: 2 },
                                1024: { slidesPerView: 3 },
                            }}>
                            {testimonials.map(({ text, role, avatar, name, rating }, i) => {
                                return (
                                     <SwiperSlide key={i}>
                                        <div className="tescard">
                                            <div className="tesq">"</div>
                                            <div className="tess">
                                                {/* {(<i className="fas fa-star"></i>).repeat(rating)} */}
                                                {/* {arrRating}
                                                {console.log(arrRating)} */}
                                            </div>
                                            <p className="testxt">{text}</p>
                                            <div className="tesauth">
                                            <img src={avatar} alt={name}/>
                                            <div>
                                                <div className="tesnm">{name}</div>
                                                <div className="tesrl">{role}</div>
                                            </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                )
                            })

                            }
                           
                            <SwiperSlide>
                                <div className="tescard">
                                    <div className="tesq">"</div>
                                    <div className="tess"><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i></div>
                                    <p className="testxt">Ordered delivery and the food arrived hot and fresh in 22 minutes. Portions are generous. Sarab has become my go-to comfort food spot without question.</p>
                                    <div className="tesauth">
                                    <img src="img/testimonial/2.jpg" alt=""/>
                                    <div>
                                        <div className="tesnm">Cameron Fox</div>
                                        <div className="tesrl">Food Blogger</div>
                                    </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="tescard">
                                    <div className="tesq">"</div>
                                    <div className="tess"><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i></div>
                                    <p className="testxt">The truffle pasta blew my mind. I didn't expect that quality from a fast food place. Great ambiance, super friendly staff. Highly recommended!</p>
                                    <div className="tesauth">
                                    <img src="img/testimonial/3.jpg" alt=""/>
                                    <div>
                                        <div className="tesnm">Priya Sharma</div>
                                        <div className="tesrl">Food Enthusiast</div>
                                    </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide>
                                <div className="tescard">
                                    <div className="tesq">"</div>
                                    <div className="tess"><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i><i className="fas fa-star"></i></div>
                                    <p className="testxt">Catered our office party of 50 people and everything was flawless. Fresh, delicious, on time and well presented. Nashville chicken was the absolute star!</p>
                                    <div className="tesauth">
                                    <img src="img/testimonial/4.jpg" alt=""/>
                                    <div>
                                        <div className="tesnm">David Park</div>
                                        <div className="tesrl">Corporate Client</div>
                                    </div>
                                    </div>
                                </div>
                            </SwiperSlide>
                        </Swiper>
                    {/* <div className="swiper-wrapper">
                      
                    </div> */}
                    <div className="swiper-pagination mt-4" style={{position:"static"}}></div>
                    </div>
                </div>
            </section>
        </>
    )
}