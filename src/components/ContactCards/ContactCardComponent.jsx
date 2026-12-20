import styled from './ContactCard.module.css';
export default function ContactCardComponent({ title, subtitle, info, medias = undefined }) {
    return (
        <>
            {console.log(medias)}
            <div className="col-lg-4" data-aos="fade-right">
                <div className={medias ? "ctdark" : styled["main-card"]} >
                    <h4 className={medias ? "" : styled.h4 }>{title}</h4>
                    <p className={ medias ? "ctsub" : styled.p}>{subtitle}</p>
                    <div className={medias ? "" : `d-flex flex-column gap-3`}>
                        {info?.map(({icon, title, content}) => {
                            return (
                                <div key={title} className={medias ? "ctitem" : `d-flex align-items-center gap-3`}>
                                    <div className={medias ? "cticon" : styled.icon}><i className={icon}></i></div>
                                    <div className={"ctinfo"}><strong className={medias ? "" : styled.strong}>{title}</strong><span className={medias ? "" : styled.span}>{content}</span></div>
                                </div>
                            )
                        })}
                           
                        <div className="ctsocrow">
                            {medias?.map(({ platform, url }) => {
                                return (<a key={platform} href={url}><i className={`fab fa-${platform}`}></i></a>)})
                            }
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}