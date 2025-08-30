import React, { useState } from "react";
import blogList from "../utilis/blogdata";
import { Link, useParams } from "react-router-dom";
import Page from "../components/Page";
import Tages from "../shop/Tages";
import PopularPost from "../shop/PopularPost";
const socialList = [
  {
      iconName: 'icofont-facebook',
      siteLink: '#',
      className: 'facebook',
  },
  {
      iconName: 'icofont-twitter',
      siteLink: '#',
      className: 'twitter',
  },
  {
      iconName: 'icofont-linkedin',
      siteLink: '#',
      className: 'linkedin',
  },
  {
      iconName: 'icofont-instagram',
      siteLink: '#',
      className: 'instagram',
  },
  {
      iconName: 'icofont-pinterest',
      siteLink: '#',
      className: 'pinterest',
  },
]


const SingleBlog = () => {
  const [blog, setBlog] = useState(blogList);
  const { id } = useParams();
  //console.log(id)
  const result = blog.filter((b) => b.id === Number(id));

  return (
    <div>
      <Page title={"Single blog Page"} curPage={"Blog / Blogs Details"} />
      <div className="blog-single blog-section padding-tb section-bg">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 col-12">
              <article>
                <div className="section-wrapper">
                  <div className="row row-cols-1 justify-content-center g-4">
                    <div className="col">
                      <div className="post-item style-2">
                        <div className="post-inner">
                          {result.map((item) => (
                            <div key={item}>
                              <div className="post-thumb">
                                <img
                                  src={item.imgUrl}
                                  alt=""
                                  className="w-100"
                                />
                              </div>
                              <div className="post-content">
                                <h3>{item.title}</h3>
                                <div className="meta-post">
                                  <ul className="lab-ul">
                                    {item.metaList.map((val, i) => (
                                      <li key={i}>
                                        <i className={val.iconName}></i>
                                        {val.text}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                                <p>
                                  Serently hasir taken poseson mying entries
                                  soung these sweet morgs sprng enojy with whole
                                  heart create am alones and feel the charam of
                                  exstenceth spot which the blissouls like
                                  mineing am soo happy my dearsi frend absoried
                                  the exquste sense enjoy my whole hearts alone
                                  and fee the charm of exrust sense tranqul
                                  existnse negliect my talents should ofling is
                                  drawingsinge wonderfull serently has taken
                                  possesision of my entries solung thse sweet
                                  present moments and yet feel that never was
                                  grater artst
                                </p>

                                <blockquote>
                                  <p>
                                    Dynamically recaptiualize distributed
                                    technologies is whereas trunkey channels and
                                    onotonectally provide access to resource
                                    leveling expertise vias worlwide
                                    deliverables uolisticly extend aserser are
                                    diverse vortals..
                                  </p>
                                  <cite>
                                    <a href="#">....Melissa Hunter</a>
                                  </cite>
                                </blockquote>
                                <p>
                                  whole heart create am alones and feel the
                                  charm of exstenceth spot whch the blissouls
                                  like mineing am soo happy my dearsi frend
                                  absoribed the exquste sense enjoy my whole
                                  hearts alone and fee the charm of exstenceths
                                  spotsi whch was the blis of soulis mineing
                                  amsoing dear frend soingu absoribed the exqust
                                  sense tranqul existence neglect my talentsr
                                  should ncapable ofing is drawng singe
                                  wonderful serenty has taken possesison of my
                                  entre souing these sweet present moment and
                                  yet feel that never was greater artst
                                </p>
                                <img src="/src/assets/images/blog/single/01.jpg" alt="" />
                                <p>Serenity hasir taken poseson mying entre soung these sweet morngs sprng whch enoywith whole heart create am alones and feel the charm of exstenceth spot whch the blissouls like mineing am soo happy my dearsi frend absoribed the exquste sense enjoy my whole hearts alone and fee the charm of exstenceths spotsi whch was the blis of soulis mineing amsoing dear frend soingu absoribed the exqust sense tranqul existence neglect my talentsr should ncapable ofing is drawng singe wonderful serenty has taken possesison of my entre souing these sweet present moment and yet feel that never was greater artst</p>
                               <div className="video-thumb">
                               <img src="/src/assets/images/blog/single/02.jpg" alt="" />
                               <a  target="_blank" href="https://www.youtube.com/watch?v=-ka0IS0TF1Y&pp=ygUNc291cmFiaCBqb3NoaQ%3D%3D" className="video-button popup"><i className="icofont-ui-play" ></i></a>
                               </div>
                               <p>whole heart create am alones and feel the charm of exstenceth spot whch the blissouls like mineing am soo happy my dearsi frend absoribed the exquste sense enjoy my whole hearts alone and fee the charm of exstenceths spotsi whch was the blis of soulis mineing amsoing dear frend soingu absoribed the exqust sense tranqui existence neglect my talentsr should ncapable ofing is drawng singe wonderful serenty has taken possesison of my entre soulng these sweet present moment and yet feel that never was greater artst</p>
                               <div className="tags-section">
                                <ul className="tags lab-ul">
                                
                                  <li><a href="#">Agency</a></li>
                                  <li><a href="#">Bussiness</a></li>
                                  <li><a href="#">Personal</a></li>
                                 

                                </ul>
                                <ul className="lab-ul social-icons">
                                 {
                                  socialList.map((val,i)=>(
                                    <li key={i}><a className={val.className} href="#" ><i className={val.iconName}></i></a></li>
                                  ))
                                 }


                                </ul>

                               </div>

                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="navigations-part">
                     <div className="left">
                     <a href="#" className="prev">
                        <i className="icofont-double-left">Previous Blog</i>
                      </a>
                      <a href="#" className="title">Evisculate Parellel Processes Sound Model Authoritation</a>
                     </div>
                     <div className="right">
                     <a href="#" className="prev">
                        <i className="icofont-double-right">Previous Blog</i>
                      </a>
                      <a href="#" className="title">Evisculate Parellel Processes Sound Model Authoritation</a>
                     </div>

                    </div>
                  </div>
                </div>
              </article>
            </div>

            <div className="col-lg-4 col-12">
              <aside>
                <Tages/>
                <PopularPost/>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleBlog;
