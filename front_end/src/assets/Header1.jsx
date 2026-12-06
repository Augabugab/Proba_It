import "./SignUp.css"
import logo1 from "./poze/logo.png"
import vlog from "./poze/Vlog.png"
export default function Header1(){
    return(<header class="site_header">
        <div class="header_left">
        <a href="/" >
          <img src={logo1} alt="IT" />
          <img src={vlog} alt="Vlog" />
        </a>
        
        </div>
        <div>
        <button type="button" class="nav_item">Search</button>
        <button type="button" class="nav_item">Login</button>
        <button type="button" class="nav_item">Register</button>
        </div>
    </header>
    )
}