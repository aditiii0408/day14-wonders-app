import {Link} from "react-router-dom";

function NavBar() 
{
 return(
<div className="nav">
  <Link to ="/"> Taj Mahal,India </Link>
  <Link to ="/second"> The Colosseum,Rome </Link>
  <Link to ="/third"> The Great Wall Of China,China</Link>
  <Link to ="/fourth"> Petra ,Jordan </Link>
  <Link to ="/fifth"> Machu Picchu,Peru </Link>
  <Link to ="/sixth"> Chichén Itzá ,Mexico  </Link>
  <Link to ="/seventh"> Christ the Redeemer,Brazil </Link>
  <Link to ="/experience"> Share Your Experience </Link>



</div>
);
}
export default NavBar;