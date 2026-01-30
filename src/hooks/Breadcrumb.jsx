
import { faHome } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {Link,useLocation} from 'react-router'

function Breadcrumb() {
    const location = useLocation()
    // console.log(location)
    const pathnames = location.pathname.split("/").filter(value=>value); //remove empty
    // console.log("Pathnames = ", pathnames)

    const routeNameMaps = {
        aboutus:"About Us",
        properties:"Properties",
        services:"Services",
        customers:"Customers",
        furnitures:"Funitures",
        carts:"Shopping Cart",
        checkout:"Checkout",
        "order-success":"Order-Success",
        contacts:"Contact Us",

    }

    return (
        <nav className='bg-dark pt-3'>
            <ol className='container breadcrumb mb-0 text-white breadcrumb-darks'>
                <li className='breadcrumb-item'>
                    <Link to="/" className='text-white text-decoration-none'>
                        <FontAwesomeIcon icon={faHome} className='me-2' /> Home
                    </Link>
                </li>
                {
                    pathnames.map((value,idx)=>{
                        const to = "/" + pathnames.slice(0,idx+1).join("/");
                        const isLast = idx === pathnames.length - 1 ;
                        const label = routeNameMaps[value] || value.replace("-"," ")

                        return isLast ? (
                            <li key={idx} className='breadcrumb-item text-white active'>
                                {label}
                            </li>
                        ): (
                             <li className='breadcrumb-item' key={idx}>
                                <Link to={to} className='text-white text-decoration-none'>
                                    {label}
                                </Link>
                            </li>
                        )
                    })
                }
            </ol>
        </nav>
            
    )
}

export default Breadcrumb
//29BC