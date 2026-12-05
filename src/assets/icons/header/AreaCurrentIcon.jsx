import Icon from "@ant-design/icons";


const Svg = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="169" height="8" viewBox="0 0 169 8" fill="none">
    <path d="M0 8C0 3.58172 3.58172 0 8 0H161C165.418 0 169 3.58172 169 8V8H0V8Z" fill="#003399"/>
  </svg>
)

export const MyIcon = (props) => <Icon component={Svg} {...props}/>
