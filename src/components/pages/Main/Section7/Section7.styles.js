import styled from 'styled-components';

export const StyledSection7Container = styled.section`
  background-color: #FFCB50;
  width: 100%;
  padding: clamp(24px, 3vw, 40px) 0;

  .contactRow {
    width: 100%;
  }

  .imageCol {
    @media (max-width: 480px) {
      display: none;
    }
  }

  .contactImage {
    width: clamp(120px, 14vw, 220px);
    height: auto;
    object-fit: contain;
    display: block;
  }

  .contentCol {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: clamp(16px, 2vw, 24px);

    @media (max-width: 480px) {
      align-items: center;
      text-align: center;
    }
  }

  .heading {
    margin: 0;
    text-align: right;
    font-size: clamp(20px, 2vw, 26px);
    line-height: 22px;
    font-weight: 700;
    color: #1D1D1F;
  }

  .addressPill {
    display: inline-flex;
    align-items: center;
    gap: clamp(10px, 1vw, 16px);
    background: #fff;
    border-radius: 999px;
    padding: clamp(10px, 1vw, 16px) clamp(16px, 2vw, 28px);
    width: fit-content;
    max-width: 100%;
    align-self: flex-end;
  }

  .addressIcon {
    flex-shrink: 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;

    svg, .anticon {
      display: block;
    }
  }

  .addressText {
    font-size: clamp(13px, 1.1vw, 21px);
    line-height: 22px;
    color: #1D1D1F;
  }
`;