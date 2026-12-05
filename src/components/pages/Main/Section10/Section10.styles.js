import styled from 'styled-components';

export const StyledSection10Container = styled.div`
  margin-top: 40px;
  background-color: #fff;

  .ant-select-selector {
    border: 1px solid #CECED2 !important;

    .ant-select-selection-placeholder {
      color: #1D1D1F !important;
      font-size: 16px !important;
    }
  }

  .ant-input {
    border: 1px solid #CECED2 !important;
  }

  .textBlock {
    flex-direction: column;
    margin-top: clamp(40px, 6vw, 90px);
    margin-bottom: clamp(20px, 4vw, 60px);

    .title {
      font-size: clamp(32px, 4vw, 48px);
      line-height: clamp(36px, 4.5vw, 56px);
      text-align: center;
      font-weight: bold;
    }

    .subtitle {
      font-size: clamp(14px, 1.4vw, 18px);
      line-height: clamp(22px, 2.5vw, 28px);
      text-align: center;
    }
  }

  .formImageRow {
    margin-top: clamp(20px, 3vw, 40px);
  }

  .imageCol {
    display: flex;
    justify-content: center;
    align-items: flex-end;
  }

  .contactImage {
    display: block;
    max-width: 100%;
    height: auto;
  }
`;