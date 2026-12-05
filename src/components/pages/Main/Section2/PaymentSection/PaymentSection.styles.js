import styled from "styled-components";
import { Col } from "antd";

export const StyledPaymentSection = styled(Col)`
  background-color: #1D1D1F;
  padding: 32px 0;

  .inner {
    width: 100%;
  }

  .description {
    font-weight: 700;
    font-size: 22px;
    line-height: 32px;
    color: #fff;
    letter-spacing: 1px;
    margin: 0;
  }

  .payButton {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    width: 100%;
    min-width: 0;
    min-height: 64px;
    padding: 16px 32px;
    background-color: #fff;
    border: none;
    border-radius: 999px;
    cursor: pointer;
    overflow: hidden;
    transition: background-color 0.2s ease;

    &:hover {
      background-color: #f0f0f0;
    }

    .payButton__text {
      font-weight: 700;
      font-size: 14px;
      line-height: 20px;
      letter-spacing: 1.5px;
      color: #1D1D1F;
      text-transform: uppercase;
      min-width: 0;
      flex: 1 1 auto;
    }

    .payButton__icons {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-shrink: 0;

      svg, img {
        height: 24px;
        width: auto;
        display: block;
        flex-shrink: 0;
      }
    }
  }


  @media (max-width: 1200px) {
    .description {
      font-size: 18px;
      line-height: 28px;
    }

    .payButton {
      padding: 14px 24px;
      gap: 16px;

      .payButton__text {
        font-size: 13px;
        letter-spacing: 1px;
      }

      .payButton__icons {
        gap: 8px;

        svg, img {
          height: 20px;
        }
      }
    }
  }

  @media (max-width: 992px) {
    .payButton {
      padding: 12px 20px;
      gap: 12px;

      .payButton__text {
        font-size: 11px;
        letter-spacing: 1px;
      }

      .payButton__icons {
        gap: 6px;

        svg, img {
          height: 18px;
        }
      }
    }
  }

  @media (max-width: 768px) {
    padding: 24px 0;

    .description {
      text-align: center;
      font-size: 16px;
      line-height: 24px;
      margin-bottom: 20px;
    }

    .payButton {
      flex-direction: column;
      gap: 16px;
      border-radius: 24px;
      padding: 20px 24px;

      .payButton__text {
        font-size: 12px;
        white-space: normal;
        text-align: center;
      }
    }
  }

  @media (max-width: 400px) {
    .payButton .payButton__icons {
      gap: 6px;

      svg, img {
        height: 18px;
      }
    }
  }
`;