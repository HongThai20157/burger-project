const chefs = [
  {
    name: "Alice Mortal",
    role: "Head Chef",
    experience: "12 years experience",
    mediaUrls: [{platform:'facebook', url:'facebook.com'}, { platform:'instagram',url:'instagram.com'},{ platform:'twitter', url:'twitter.com'}],
    avatar: "avatar1.pnj"
  },
  {
    name: "Michael Corn",
    role: "Grill Master",
    experience: "8 years experience",
    //  mediaUrls: [{platform:'facebook', url:'facebook.com'}, { platform:'instagram',url:'instagram.com'},{ platform:'twitter', url:'twitter.com'}],
    avatar: "avatar1.pnj"
  },
  {
    name: "Faz Chowdel",
    role: "Pastry Chef",
    experience: "10 years experience",
     mediaUrls: [{platform:'facebook', url:'facebook.com'}, { platform:'twitter', url:'twitter.com'}],
    avatar: "avatar1.pnj"
  },
  {
    name: "William Latnum",
    role: "Pizza Artisan",
    experience: "9 years experience",
     mediaUrls: [{ platform:'instagram',url:'instagram.com'},{ platform:'twitter', url:'twitter.com'}],
    avatar: "avatar1.pnj"
  },
];
export default function ChefsComponent() {
    return (
        <>
             <section id="chefs">
                <div className="container">
                    <div className="text-center mb-5" data-aos="fade-up">
                    <span className="slbl">The Culinary Team</span>
                    <h2 className="stitle">Meet Our Expert <span>Chefs</span></h2>
                    <div className="sline"></div>
                    </div>
                    <div className="row g-4">
                        {chefs.map(({name, role, experience, avatar, mediaUrls},i) => {
                            return (
                                <div key={i} className="col-sm-6 col-lg-3" data-aos="fade-up" data-aos-delay="0">
                                    <div className="chcard">
                                        <div className="chimg">
                                            <img src={avatar} alt={avatar}/>
                                        <div className="chsoc">
                                            {mediaUrls?.map(({url, platform}, i)=> <a key={i} href={url}><i className={`fab fa-${platform}`}></i></a>)}
                                        </div>
                                        </div>
                                        <div className="chbody">
                                            <div className="chnm">{name}</div>
                                            <div className="chrole">{role}</div>
                                        <div className="chexp">{experience}</div>
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </section>
        </>
    )
}