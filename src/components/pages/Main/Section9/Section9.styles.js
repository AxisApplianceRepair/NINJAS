import styled from 'styled-components';
import { Carousel } from 'antd';

export const StyledSection9Container = styled.div`
  margin-top: 40px;
  padding-bottom: 100px;
  position: relative;

  .textBlock {
    flex-direction: column;
    margin-top: clamp(50px, 6vw, 90px);
    margin-bottom: clamp(30px, 4vw, 60px);

    .title {
      font-size: clamp(32px, 4vw, 48px);
      line-height: clamp(40px, 4.5vw, 56px);
      text-align: center;
      font-weight: bold;
    }

    .subtitle {
      font-size: clamp(16px, 1.5vw, 18px);
      line-height: clamp(24px, 3vw, 40px);
      text-align: center;
    }
  }
`;

export const StyledCarousel = styled(Carousel)`
  .ant-image-img {
    width: clamp(32px, 3vw, 48px);
    height: clamp(32px, 3vw, 48px);
    border-radius: 50%;
    object-fit: cover;
  }

  .slick-list {
    z-index: 2;
    padding-top: 30px;
    padding-bottom: 30px;

    .slick-track {
      display: flex !important;

      .slick-slide {
        background-color: #ffffff !important;
        z-index: 3;
        height: auto !important;

        & > div {
          height: 100%;
          padding: 0 clamp(8px, 1.5vw, 30px);

          .item {
            padding: clamp(16px, 2.5vw, 35px);
            height: 100%;
            border-radius: 12px;
            position: relative;
            overflow: hidden;
            background-color: #fff;
            box-shadow: 0px 4px 30px 0px #0000001A;
            display: flex;
            flex-direction: column;

            .quoteIcon {
              width: clamp(24px, 3vw, 36px);
              height: auto;
              margin-bottom: clamp(8px, 1vw, 12px);
              position: absolute;
              top: 0;
              left: 36px;
              display: block;
              flex-shrink: 0;
              
              @media(max-width: 1200px) {
                left: 33px;
              }

              @media(max-width: 991px) {
                left: 24px;
              }

              @media(max-width: 767px) {
                left: 20px;
              }
            }

            .item_text {
              z-index: 1;
              position: relative;
              display: block;
              font-size: clamp(13px, 1.1vw, 16px);
              line-height: clamp(18px, 1.8vw, 24px);
              color: #1d1d1f;
              flex: 1;
              margin-bottom: clamp(12px, 2vw, 20px);

              @media(max-width: 1200px) {
                padding-top: 12px;
              }
            }

            .userInfo {
              flex-shrink: 0;
              margin-top: auto;

              span {
                font-weight: 600;
                font-size: clamp(14px, 1.2vw, 18px);
                line-height: 24px;
                margin-left: clamp(10px, 1vw, 20px);
              }
            }
          }
        }
      }
    }
  }

  .slick-dots {
    bottom: -40px;

    li {
      margin: 0 4px;
      width: 8px !important;
      height: 8px !important;

      button {
        height: 8px !important;
        width: 8px !important;
        background: #CECED2 !important;
        opacity: 1 !important;
        padding: 0 !important;
      }

      &.slick-active {
        width: 8px !important;
        height: 8px !important;
        background: #1D1D1F !important;
        color: #1D1D1F !important;

        button {
          width: 8px !important;
          height: 8px !important;
          background: #1D1D1F !important;
          color: #1D1D1F !important;
          border-radius: 50px !important;
        }

        &:after{
          position: initial !important;
          background: #1D1D1F !important;
          color: #1D1D1F !important;
          border-radius: 50px !important;
        }
      }
    }
  }
`;