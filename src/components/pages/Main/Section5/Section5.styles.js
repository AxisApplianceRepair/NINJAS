import styled from 'styled-components';

import bg from '../../../../assets/images/section5/newSection5Img.png';
import bg1440 from '../../../../assets/images/section5/1440.png';
import bg768 from '../../../../assets/images/section5/768.png';
import bg375 from '../../../../assets/images/section5/375.png';

export const StyledSection5Container = styled.div`
  background-image: url(${bg});
  background-color: #000;
  background-repeat: no-repeat;
  background-position: top;

  @media (min-width: 1920px) {
    background-size: cover;
  }

  @media (max-width: 1200px) {
    background-image: url(${bg1440});
  }

  @media (max-width: 991px) {
    background-image: url(${bg1440});
    background-position: top left;
  }

  @media (max-width: 696px) {
    background-image: url(${bg768});
  }

  @media (max-width: 375px) {
    background-image: url(${bg375});
    background-position: top left;
  }

  .textBlock {
    flex-direction: column;
    padding-top: clamp(60px, 8vw, 110px);
    margin-bottom: clamp(40px, 5vw, 60px);

    .title {
      color: #fff;
      font-size: clamp(28px, 4vw, 48px);
      line-height: clamp(36px, 4.5vw, 56px);
      text-align: center;
      font-weight: bold;
    }

    .subtitle {
      color: #fff;
      font-size: clamp(16px, 1.5vw, 20px);
      line-height: clamp(24px, 3vw, 40px);
      text-align: center;
    }
  }
  
  .stepsGrid {
    --icon-size: clamp(48px, 5vw, 72px);
    --line-color: rgba(255, 255, 255, 0.4);
    --col-gap: clamp(16px, 3vw, 40px);
    --line-gap: clamp(12px, 2vw, 40px);

    display: grid;
    grid-template-columns: repeat(4, 1fr);
    column-gap: var(--col-gap);
    row-gap: clamp(40px, 5vw, 60px);
    padding: 0 clamp(0px, 2vw, 40px);

    @media (max-width: 1199px) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: 480px) {
      grid-template-columns: 1fr;
    }
  }

  .stepItem {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    z-index: 1;

    &:not(:last-child)::after {
      content: '';
      position: absolute;
      top: calc(var(--icon-size) / 2);
      left: calc(50% + var(--icon-size) / 2 + var(--line-gap));
      width: calc(100% + var(--col-gap) - var(--icon-size) - var(--line-gap) * 2);
      height: 2px;
      background: var(--line-color);
      z-index: -1;
    }

    @media (max-width: 1199px) {
      &:nth-child(2n)::after {
        display: none;
      }
    }

    @media (max-width: 480px) {
      &::after {
        display: none;
      }
    }
  }

  .stepIcon {
    width: var(--icon-size);
    height: var(--icon-size);
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: clamp(12px, 1.5vw, 20px);

    svg {
      width: 100%;
      height: 100%;
    }
  }

  .stepTitle {
    color: #fff;
    font-size: clamp(16px, 1.4vw, 18px);
    line-height: 20px;
    font-weight: 700;
    margin-bottom: clamp(8px, 1vw, 12px);
    max-width: 240px;
  }

  .stepDescription {
    color: #fff;
    font-size: clamp(13px, 1.1vw, 15px);
    font-weight: 400;
    max-width: 260px;
  }
`;