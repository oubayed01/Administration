import { useEffect, useState } from 'react';
import Header from './header';
import Sidebar from './sidebar';
import api from "../../service"
import { Outlet } from "react-router-dom";
import pic1 from '../../assets/img/img1.jpg';
import pic2 from '../../assets/img/img2.jpg';
import pic3 from '../../assets/img/img3.jpg';
import pic4 from '../../assets/img/img4.png';
import pic5 from '../../assets/img/img5.png';
import pic6 from '../../assets/img/img6.jpg';
import pic7 from '../../assets/img/default.png';

const adminLayout = ({setAuthenticated}) => {

    const [user, setUser] = useState({
        "name": "",
        "lastname": "",
        "phone": "",
        "email": "",
        "country": "",
      });

     
const images = {
        img1: pic1,
        img2: pic2,
        img3: pic3,
        img4: pic4,
        img5: pic5,
        img6: pic6,
        undefined:pic7
    };

    useEffect(()=>{
        try {
            const data = api.getData(`api/users/${window.localStorage.getItem("userid")}`);
            // Handle successful response
            if (data.status === 401) {
                console.log({ message: data.error });
            } else {
               data.then(
               res =>{
                setUser(res)
               }
               )
            }
        } catch (error) {
            // Handle errors
            console.error('Error:', error);
        } 
    },[])

    return (
        <div className="d-flex" id="wrapper">
            {/* <!-- Sidebar--> */}
            <Sidebar />
            {/* <!-- Page content wrapper--> */}
            <div className="main" id="page-content-wrapper">
                {/* <!-- Top navigation--> */}
                <Header setAuthenticated={setAuthenticated} user={user} images={images}/>
                {/* <!-- Page content--> */}
                <div className="content-container">
                    <Outlet context={[user,setUser,images]} />
                </div>
            </div>
        </div>
    )
}

export default adminLayout;