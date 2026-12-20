import ContactCardComponent from "./ContactCards/ContactCardComponent";

const bookingHighlights = [
  {
    icon: "fas fa-clock",
    title: "Opening Hours",
    content: "Wed - Sun, 9 AM - 11 PM",
  },
  {
    icon: "fas fa-phone-alt",
    title: "Call for Booking",
    content: "+1 (800) 123-4567",
  },
  {
    icon: "fas fa-users",
    title: "Group Dining",
    content: "Special menus for 10+ guests",
  },
  {
    icon: "fas fa-map-marker-alt",
    title: "Location",
    content: "42 Flavor Street, NY",
  },
];


export default function ReservationFormComponent() {
    return (
        <>
            <section id="reservation">
                <div className="container">
                    <div className="text-center mb-5" data-aos="fade-up">
                    <span className="slbl">Book a Table</span>
                    <h2 className="stitle">Make a <span>Reservation</span></h2>
                    <div className="sline"></div>
                    <p className="sdesc mx-auto" style={{maxWidth:"480px"}}>Reserve your table for a memorable dining experience. We recommend booking 24 hours in advance for weekend evenings.</p>
                    </div>
                    <div className="row g-4 align-items-start">
                    
                    {/* ==============ContactCard============ */}
                        <ContactCardComponent title={"Contact Info"} subtitle={"We're happy to help you plan the perfect dining experience."} info={bookingHighlights} />
                    
                    <div className="col-lg-8" data-aos="fade-left">
                        <div className="fcard">
                            <div className="row g-3">
                                <div className="col-sm-6"><label className="flbl">Full Name *</label><input type="text" className="fctrl" placeholder="John Doe"/></div>
                                <div className="col-sm-6"><label className="flbl">Phone Number *</label><input type="tel" className="fctrl" placeholder="+1 (800) 000-0000"/></div>
                                <div className="col-sm-6"><label className="flbl">Email Address *</label><input type="email" className="fctrl" placeholder="you@email.com"/></div>
                                <div className="col-sm-6">
                                <label className="flbl">Number of Guests *</label>
                                <select className="fctrl">
                                    <option>1 Person</option>
                                    <option>2 People</option>
                                    <option>3 - 4 People</option>
                                    <option>5 - 6 People</option>
                                    <option>7 -10 People</option>
                                    <option>10+ People</option>
                                </select>
                                </div>
                                <div className="col-sm-6"><label className="flbl">Date *</label><input type="date" className="fctrl"/></div>
                                <div className="col-sm-6">
                                <label className="flbl">Time *</label>
                                <select className="fctrl">
                                    <option>09:00 AM</option>
                                    <option>10:00 AM</option>
                                    <option>11:00 AM</option>
                                    <option>12:00 PM</option>
                                    <option>01:00 PM</option>
                                    <option>02:00 PM</option>
                                    <option>06:00 PM</option>
                                    <option>07:00 PM</option>
                                    <option>08:00 PM</option>
                                    <option>09:00 PM</option>
                                    <option>10:00 PM</option>
                                </select>
                                </div>
                                <div className="col-12"><label className="flbl">Special Requests</label><textarea className="fctrl" rows="3" placeholder="Allergies, dietary needs, special occasions..."></textarea></div>
                                <div className="col-12"><button className="btn-red w-100 justify-content-center" id="resBtn"><i className="fas fa-calendar-check"></i>Confirm Reservation</button></div>
                            </div>
                            <div className="sucmsg" id="resOk">
                                <i className="fas fa-check-circle"></i>
                                <p>Table reserved! We'll confirm via email shortly.</p>
                            </div>
                        </div>
                    </div>
                    </div>
                </div>
            </section>
        </>
    )
}