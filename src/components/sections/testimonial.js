import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledTestimonialSection = styled.section`
  max-width: 600px;
  margin: 0 auto 0px;
  text-align: center;

  @media (max-width: 768px) {
    margin: 0 auto 0px;
  }

  .testim .cont div .img img {
    display: block;
    width: 100px;
    height: 100px;
    margin: auto;
    border-radius: 50%;
  }

  .title {
    font-size: clamp(40px, 5vw, 60px);
  }
`;

const Testimonial = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  return (
    <StyledTestimonialSection id="testimonial" ref={revealContainer}>
      <h2>Testimonial</h2>
      <p className="subtitle">People I've worked with have said ...</p>
      <p>
        &quot;Miseong is sincere and passionate about solving problems and writing code. She
        completes work on time often above expectations. She is a friendly, easy-going and works
        well in a team environment. ... I am confident she will be able to meet any challenge you
        offer her and I believe that you will be very pleased with her work and unique ideas.&quot;
      </p>

      {/* <a className="email-link" href={`mailto:${email}`}>
        Say Hello
      </a> */}
    </StyledTestimonialSection>
  );
};

export default Testimonial;
