import { useEffect, useRef, useState } from "react"

export default function NavBarLayout() {
    // 1. Quản lý trạng thái đóng/mở popup search (thay cho classList.add/remove('open'))
   const [isSearchOpen, setIsSearchOpen] = useState(false);
   
   // 2. Tham chiếu trực tiếp tới thẻ input để gọi .focus() (thay cho getElementById('searchInput'))
   const searchInputRef = useRef(null);

   // Hàm mở search
   const openSearch = () => {
      setIsSearchOpen(true);
      setTimeout(() => {
         searchInputRef.current?.focus();
      }, 220);
   };

   // Hàm đóng search
   const closeSearch = () => {
      setIsSearchOpen(false);
      searchInputRef.current.value = "";
   };

   // 3. Khóa cuộn trang & bấm phím ESC để đóng (thay cho document.body.style.overflow & keydown)
   useEffect(() => {
      document.body.style.overflow = isSearchOpen ? 'hidden' : '';

      const handleKeyDown = (e) => {
         if (e.key === 'Escape' && isSearchOpen) {
         closeSearch();
         }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => {
         document.body.style.overflow = '';
         document.removeEventListener('keydown', handleKeyDown);
      };
   }, [isSearchOpen]);


    return (
       <>
            <nav className="navbar navbar-expand-lg" id="nav">
               <div className="container">
                  <a className="navbar-brand" href="#">
                     <div className="blogo">
                        <div className="bico"><i className="fas fa-utensils"></i></div>
                        <div>
                           <div className="bname">Sar<span>ab</span></div>
                           <div className="bsub">Fast Food & Restaurant</div>
                        </div>
                     </div>
                  </a>
                  <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navmenu">
                  <i className="fas fa-bars" style={{color:"var(--primary)", fontSize:"1.35rem"}}></i>
                  </button>
                  <div className="collapse navbar-collapse" id="navmenu">
                     <ul className="navbar-nav mx-auto">
                        <li className="nav-item"><a className="nav-link active" href="#hero">Home</a></li>
                        <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
                        <li className="nav-item"><a className="nav-link" href="#menu">Menu</a></li>
                        <li className="nav-item"><a className="nav-link" href="#chefs">Chefs</a></li>
                        <li className="nav-item"><a className="nav-link" href="#reservation">Reservation</a></li>
                        <li className="nav-item"><a className="nav-link" href="#testimonials">Reviews</a></li>
                        <li className="nav-item"><a className="nav-link" href="#contact-section">Contact</a></li>
                     </ul>
                     <div className="d-flex align-items-center gap-1">
                      {/* <!-- FIX 1: Search button --> */}
                        <button id="navSearchBtn" title="Search" onClick={openSearch}><i className="fas fa-search"></i></button>
                        <a href="#menu" className="nav-link nav-cta"><i className="fas fa-shopping-bag me-1"></i>Order Now</a>
                     </div>
                  </div>
               </div>   
            </nav>
         {/* <!-- ============================================================ 
               FIX 1 � SEARCH OVERLAY POPUP
               ============================================================ --> */}
           <div id="searchOv" className={isSearchOpen ? 'open' : ''} onClick={closeSearch}>
               <button onClick={closeSearch} className="sovclose" id="searchClose"><i className="fas fa-times"></i></button>
               <div className="sovbox" onClick={e => e.stopPropagation()}>
                  <h4>What are you craving today?</h4>
                  <div className="sovinput">
                     <input type="text" ref={searchInputRef} id="searchInput" placeholder="Search burgers, pizza, chicken..." autoComplete="off"/>
                     <button><i className="fas fa-search"></i></button>
                  </div>
                  {/* <!-- Categories inside search box --> */}
                  <div className="sovcats">
                     <div className="sovcat active" data-cat="all">
                        <img src="img/menu/1.jpg" alt=""/>All Items
                     </div>
                     <div className="sovcat" data-cat="burgers">
                        <img src="img/menu/1.jpg" alt=""/>Burgers
                     </div>
                     <div className="sovcat" data-cat="pizza">
                        <img src="img/menu/2.jpg" alt=""/>Pizza
                     </div>
                     <div className="sovcat" data-cat="chicken">
                        <img src="img/menu/3.jpg" alt=""/>Chicken
                     </div>
                     <div className="sovcat" data-cat="wraps">
                        <img src="img/menu/4.jpg" alt=""/>Wraps
                     </div>
                     <div className="sovcat" data-cat="pasta">
                        <img src="img/menu/5.jpg" alt=""/>Pasta
                     </div>
                     <div className="sovcat" data-cat="desserts">
                        <img src="img/menu/6.jpg" alt=""/>Desserts
                     </div>
                  </div>
                  <div className="sovtrend">
                     <p><i className="fas fa-fire me-1" style={{color:"var(--secondary)"}}></i>Trending Searches</p>
                     <span className="ttag" onClick={()=> searchInputRef.current.value = "Smash Burger"}>Smash Burger</span>
                     <span className="ttag" onClick={()=> searchInputRef.current.value = "Nashville Chicken"}>Nashville Chicken</span>
                     <span className="ttag" onClick={()=> searchInputRef.current.value = "Truffle Pizza"}>Truffle Pizza</span>
                     <span className="ttag" onClick={()=> searchInputRef.current.value = "Lava Cake"}>Lava Cake</span>
                     <span className="ttag" onClick={()=> searchInputRef.current.value = "Loaded Fries"}>Loaded Fries</span>
                     <span className="ttag" onClick={()=> searchInputRef.current.value = "Mango Shake"}>Mango Shake</span>
                  </div>
               </div>
            </div>
        </>
    )
}