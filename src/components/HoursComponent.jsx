

const openingHours = [
  {
    day: "Monday - Tuesday",
    time: "Closed",
    isOpen: false,
  },
  {
    day: "Wednesday - Thursday",
    time: "09:00 AM - 10:00 PM",
    isOpen: true,
  },
  {
    day: "Friday",
    time: "09:00 AM - 11:00 PM",
    isOpen: true,
  },
  {
    day: "Saturday",
    time: "10:00 AM - 11:30 PM",
    isOpen: true,
  },
  {
    day: "Sunday",
    time: "11:00 AM - 09:00 PM",
    isOpen: true,
  },
];

const contactInfo = [
  {
    icon: "fas fa-location-dot",
    label: "Address",
    value: "42 Flavor Street, NY",
  },
  {
    icon: "fas fa-phone",
    label: "Phone",
    value: "+1 (800) 123-4567",
  },
  {
    icon: "fas fa-envelope",
    label: "Email",
    value: "hello@sarabfood.com",
  },
];

export default function HoursComponent() {
    return (
        <>
             <section id="hours">
                <div className="hrsbg"></div>
                <div className="container" style={{position:"relative",zIndex:2}}>
                    <div className="text-center mb-5" data-aos="fade-up">
                    <span className="slbl" style={{color:"#a5d6bc"}}>Opening Hours</span>
                    <h2 className="stitle" style={{color:"#fff"}}>We're Open <span style={{color:"var(--secondary)"}}>For You</span></h2>
                    <div className="sline"></div>
                    </div>
                    <div className="row g-4 align-items-start">
                    <div className="col-lg-5" data-aos="fade-right">
                            <div className="hrscard">
                                {openingHours.map(({day, time, isOpen }, i) => {
                                    return (
                                        <div key={i} className="hrsrow">
                                            <span className="hrsday"><i className="fas fa-calendar-day me-2" style={{color:"var(--secondary)"}}></i>{day}</span>
                                            <div className="d-flex align-items-center gap-2">
                                            <div className={`hdot ${isOpen ? "on" : "off"}`}></div>
                                            <span className="hrstime" style={{color: isOpen ? "" : "#ff6b6b"}}>{time}</span>
                                            </div>
                                        </div>
                                    )
                                })}
                        </div>
                    </div>
                    <div className="col-lg-3" data-aos="zoom-in">
                        <div className="hrscta">
                            <i className="fas fa-truck-fast fa-2x mb-3" style={{color:"rgba(255,255,255,.8)"}}></i>
                            <h4>Order Online</h4>
                            <p>Get hot food delivered in 25 minutes</p>
                            <a href="#menu" className="btnw">Order Now ?</a>
                        </div>
                    </div>
                    <div className="col-lg-4" data-aos="fade-left">
                        <div className="hrscard">
                                <h5 style={{ color: "#fff", marginBottom: "18px", fontFamily: "'Poppins',sans-serif", fontSize: ".95rem", fontWeight: "700" }}><i className="fas fa-map-marker-alt me-2" style={{ color: "var(--secondary)" }}></i>Find Us</h5>
                                {contactInfo.map(({icon, value, label},i) => {
                                    return (
                                        <div key={i} className="hrsrow"><span className="hrsday">
                                            <i className={icon} style={{ color: "var(--secondary)" }}></i>  {label}</span><span className="hrstime" style={{ fontSize: ".8rem" }}>{value}</span>
                                        </div>
                                    )
                            })}
                        </div>
                    </div>
                    </div>
                </div>
            </section>
        </>
    )
}