import React, {Component, useContext, useEffect, useState} from "react";
import {NavLink} from 'react-router-dom';
import { ConfigContext } from "../../../Context/ConfigContext";
import FooterOffers from "../../../Pages/Home/FooterOffers";
import axios from "axios";
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import Makes from "../../../Pages/Home/Makes";
const LatestNews = () =>{
  const [news, setNews] = useState([])
  const {apiUR} = useContext(ConfigContext);
   useEffect(() => {


    var config = {
      method: 'get',
      url: 'https://newsapi.org/v2/everything?q=Automobile&from=2024-06-01&apiKey=983dbde6eb8b432993e567d0fac183c2&language='+localStorage.getItem('lang'),
      headers: { }
    };
    
    axios(config)
    .then(function (response) {
      setNews(response.data.articles)
    })
    .catch(function (error) {
      console.log(error);
    });
   }, [])
   const dateConvert = (dateString) => {
    const date = new Date(dateString);

    // Define month names array
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    // Extract day and month
    const day = date.getUTCDate();
    const month = monthNames[date.getUTCMonth()];

    // Create the HTML structure
    return  {day: day, month: month}
  
   }
    return(
      <section className="blog-section pb-0">
      <div className="container">
        <h2 className="section-title heading-border border-0" data-animation-name="fadeInUp" > {('LatestNews')} </h2>
        
       {
         news && <OwlCarousel resource={{
          0:{
              items:1
          },
          600:{
              items:1
          },
          1000:{
              items:5
          }
      }
  } className='owl-theme' navText={['<button type="button" title="nav" role="presentation" className="owl-prev"><i className="icon-angle-left"></i></button>','<button type="button" title="nav" role="presentation" className="owl-next"><i className="icon-angle-right"></i></button>']} margin={10} items={4} nav >
         {
           news && news.map((article, index) => {
            var ddd = dateConvert(article.publishedAt);
            //  return <div className="item" style={{height: '260px', width: '350px', backgroundColor: '#CCC', marginLeft: '20px'}}></div>
             return <article key={`articles-${index}`} className="post item">
             <div className="post-media" style={{backgroundImage: `url('${article.urlToImage}')`, height: '300px', backgroundSize: 'cover'}}>
               
               <div className="post-date">
                 <span className="day">{ddd.day}</span>
                 <span className="month">{ddd.month}</span>
               </div>
             </div>
             {/* End .post-media */}
             <div className="post-body">
               <h2 className="post-title">
                 <a href={article.url}>{article.title}</a>
               </h2>
               <div className="post-content">
                 <p>{article.description}</p>
               </div>
               {/* End .post-content */}
               <a href="single.html" className="post-comment">0 Comments</a>
             </div>
             {/* End .post-body */}
           </article>
          
           })
         }
         
     </OwlCarousel>
       }
          
        
        
        {/* <FooterOffers /> */}
        {/* End .row */}
      </div>
    </section>
    )
  
}

export default LatestNews