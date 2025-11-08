// export default function TabButton (props){
//   return (
//     <li>
//       <button>{props.children}</button>
//     </li>
//   ); //in React, every component has a special prop called children. It represents whatever you put between the opening and closing tags of a component.
// }

export default function TabButton({ children, onSelect }) {//this is called object desteuctiuring
  return (
    <li>
      <button onClick={onSelect}>{children}</button>
    </li>
  );
}
