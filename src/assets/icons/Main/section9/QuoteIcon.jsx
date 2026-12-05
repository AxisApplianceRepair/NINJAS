import Icon from "@ant-design/icons";


const Svg = () => (
  <svg width="40" height="32" viewBox="0 0 40 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M0 0V32L15 16V0H0ZM25 0V32L40 16V0H25Z" fill="#C70039"/>
  </svg>
)

export const MyIcon = (props) => <Icon component={Svg} {...props}/>
