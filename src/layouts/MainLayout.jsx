import CategoryComponent from "../components/CategoryComponent"
import MarqueeComponent from "../components/MarqueeComponent"
import HeroComponent from "../components/HeroComponent"
import NavBarLayout from "./NavBarLayout"
import TopBarLayout from "./TopBarLayout"
import MenuComponent from "../components/MenuComponent"
import FooterLayout from "./FooterLayout"
import SpecialOfferComponent from "../components/SpecialOfferComponent"
import GalleryComponent from "../components/GalleryComponent"
import HistoryComponent from "../components/HistoryComponent"
import ChefsComponent from "../components/ChefsComponent"
import HoursComponent from "../components/HoursComponent"
import ContactFormComponent from "../components/ContactFormComponent"
import NewsLetterComponent from "../components/NewsLetterComponent"
import BlogComponent from "../components/BlogComponent"
import ReservationFormComponent from "../components/ReservationFormComponent"
import TestimonialsComponent from "../components/TestimonialsComponent"
import AboutComponent from "../components/AboutComponent"

export default function MainLayout() {
    return (
        <>
        
      {/* <!-- ============================================================ 
         TOP BAR
       ============================================================ --> */}
         <TopBarLayout/>
      {/* <!-- ============================================================ 
         NAVBAR
          ============================================================ --> */}
         <NavBarLayout/>
   
      {/* <!-- ============================================================
         HERO
      ============================================================ --> */}
      <HeroComponent/>
      {/* <!-- MARQUEE --> */}
         <MarqueeComponent/>
      {/* <!-- CATEGORY --> */}
      <CategoryComponent/>
      {/* <!-- ABOUT --> */}
         <AboutComponent/>
      {/* <!-- ============================================================ 
         MENU � FIX 3 (filter works) + FIX 4 (plus opens popup)
        ============================================================ --> */}
         <MenuComponent/>
	  
	  
      
      {/* <!-- SPECIAL OFFER --> */}
      <SpecialOfferComponent/>
	  
	  
      {/* <!-- ============================================================ 
         GALLERY � FIX 7 (click opens detail popup)
         ============================================================ --> */}
      <GalleryComponent/>
	  
	  
      {/* <!-- ============================================================
         HISTORY � FIX 8 (alternating left/right text)
       ============================================================ --> */}
         <HistoryComponent/>
	  
	  
      {/* <!-- CHEFS --> */}
     <ChefsComponent/>
	  
	  
      {/* <!-- HOURS --> */}
     <HoursComponent/>
	  
	  
      {/* <!-- TESTIMONIALS --> */}
      <TestimonialsComponent/>
	  
      {/* <!-- RESERVATION FORM --> */}
      <ReservationFormComponent/>
	  
      {/* <!-- BLOG --> */}
      <BlogComponent/>
	  
      {/* <!-- NEWSLETTER --> */}
      <NewsLetterComponent/>
	  
      {/* <!-- ============================================================ 
          FIX 6 � CONTACT FORM
          ============================================================ --> */}
         <ContactFormComponent/>
	  
      {/* <!-- FOOTER --> */}
      <FooterLayout/>
      {/* <!-- Floating cart --> */}
      {/* <!-- <div className="cartfl"><i className="fas fa-shopping-cart"></i><span>My Cart</span><div className="ccount" id="cartCount">0</div></div> --> */}
      {/* <!-- Back to top --> */}
      <button id="btt" onClick={()=>{window.scrollTo({top:0,behavior:'smooth'})}}><i className="fas fa-chevron-up"></i></button>
    
	
   
        </>
    )
}