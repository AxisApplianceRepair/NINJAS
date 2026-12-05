import React from "react";
import { StyledCarousel, StyledSection9Container } from "./Section9.styles";
import { Col, Row, Grid, Image } from "antd";

import quoteSvg from '../../../../assets/icons/Main/section9/quote.svg';

import MeganImg from '../../../../assets/images/section9/megan-img.png';
import JoanneImg from '../../../../assets/images/section9/joanne-img.png';
import DonImg from '../../../../assets/images/section9/don-img.png';
import SteveImg from '../../../../assets/images/section9/steve-img.png';
import JdImg from '../../../../assets/images/section9/jd-img.png';
import LanaImg from '../../../../assets/images/section9/lana-img.png';

const { useBreakpoint } = Grid;

export const Section9 = () => {
    const screens = useBreakpoint();

    const reviews = [
        {
            icon: JoanneImg,
            userName: "Dr. Joanne Royer",
            comment:
                "I moved into a new build with a refrigerator that is new and already had a sensor issue. Arthur worked his magic, took the time to explain to me the issue and his plan to repair it. In an instant, the issue was resolved and went above and beyond to adjust things in both my dishwasher and refrigerator that he noticed needed some tweaking. I appreciate Aurthur's timeliness and patience. Thank you so much",
        },
        {
            icon: MeganImg,
            userName: "Megan Evans",
            comment:
                "My dryer wasn't ventilating, so I scheduled an appointment to have it repaired while still under warranty. They were able to slot me into the schedule quickly-within a week-and the repair technician (Arthur) arrived right on time and was communicative not only in the lead-up to the appointment but throughout the job. He made sure to demonstrate to me that the dryer was working properly before leaving. Such a smooth repair process!",
        },
        {
            icon: DonImg,
            userName: "Don Swanson",
            comment:
                "Arthur was well informed and knew exactly what he was doing. First trip, the wrong parts had been sent which he discovered instantly. He diagnosed the problem, removed the faulty ice machine and helped me understand the details when I asked. Second trip he quickly installed the new device, showed me how to run a test and went on his way. He was super friendly and very helpful & trustworthy.",
        },
        {
            icon: SteveImg,
            userName: "Steve GREENHECK",
            comment:
                "Arthur did a good job. Our double oven seemed to be losing heat from the set point temp. He stayed about an hour testing out the scenarios we gave him with his testing equipment. Turned out there was no heat loss as he proved and I verified with an analog oven thermometer. The problem had been with the Frigidaire preheating routine displaying a starting temperature which was not the actual measured temperature in the oven. ",
        },
        {
            icon: JdImg,
            userName: "JD Macon",
            comment:
                "The technician Arthur was very professional and completed the job within a couple of hours . No problems whatsoever. Job was on time, accurate and friendly. We had a great experience with the company.",
        },
        {
            icon: LanaImg,
            userName: "Lana Larsen",
            comment:
                "The serviceman who came to fix our LG refrigerator was Arthur. He was prompt, and called to tell me when he would be here. Arthur was polite and very kind. He cleaned up afterwards and told us we should wait 24 hours, which we will do. Thank you for having such a nice employee.",
        },
    ];

    const settings = {
        slidesToShow: screens.md ? 2 : 1,
        dots: true,
        infinite: true,
        speed: 400,

    };

    return (
        <StyledSection9Container>
            <Col
                xs={{ pull: 1, span: 22, push: 1 }}
                lg={{ pull: 3, span: 18, push: 3 }}
                xl={{ pull: 4, span: 16, push: 4 }}
            >
                <Row
                    className="textBlock"
                    style={{ flexDirection: "column", marginTop: 50, marginBottom: 30 }}
                    align="middle"
                >
                    <h1 className="title">Testimonials</h1>
                    <span className="subtitle">
            Read reviews about our repair, installation and maintenance services.
            Our trained experts are{" "}
                        {screens.lg && <br />} always ready to help!
          </span>
                </Row>

                <StyledCarousel {...settings}>
                    {reviews.map((reviewItem, index) => (
                        <div key={index + "-user-review"} className="item">
                            <img src={quoteSvg} alt="" className="quoteIcon" />
                            <span className="item_text">{reviewItem.comment}</span>
                            <Row align="middle" className="userInfo">
                                <Image src={reviewItem.icon} preview={false} />
                                <span>{reviewItem.userName}</span>
                            </Row>
                        </div>
                    ))}
                </StyledCarousel>
            </Col>
        </StyledSection9Container>
    );
};