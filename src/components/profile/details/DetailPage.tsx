import { useEffect, useState } from "react";
import "../../../assets/css/profile.css"
import pic1 from '../../../assets/img/img1.jpg';
import pic2 from '../../../assets/img/img2.jpg';
import pic3 from '../../../assets/img/img3.jpg';
import pic4 from '../../../assets/img/img4.png';
import pic5 from '../../../assets/img/img5.png';
import pic6 from '../../../assets/img/img6.jpg';
import pic7 from '../../../assets/img/default.png';
import { NavLink, Outlet , useParams  } from "react-router-dom";
import api from "../../../service";

const userProfileLayout = () => {

    const images = {
        img1: pic1,
        img2: pic2,
        img3: pic3,
        img4: pic4,
        img5: pic5,
        img6: pic6,
        undefined:pic7,
        "":pic7
    };

    const { id } = useParams();
    const [user,setUser] = useState({})

    useEffect(()=>{
        try {
            const data = api.getData(`api/users/${id}`);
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
        <>
            <div className="container">
                <div className="row profile">
                    <div className="col-md-3">
                        <div className="profile-sidebar">
                            <div className="my-2 p-2 bg-body rounded shadow-sm">

                                {/* <!-- SIDEBAR USERPIC --> */}
                                <div className="profile-userpic">
                                    <img src={images[user.picture]} className="img-responsive profile-img-center" alt="" />
                                </div>
                                {/* <!-- END SIDEBAR USERPIC -->
                            <!-- SIDEBAR USER TITLE --> */}
                                <div className="profile-usertitle" style={{ paddingBottom: "20%" }}>
                                    <div className="profile-usertitle-name">
                                        {user.name} {user.lastname}
                                    </div>
                                    <div className="profile-usertitle-job">
                                       {user.roles}
                                    </div>
                                </div>
                                {/* <!-- END SIDEBAR USER TITLE --> */}

                                <hr />
                                <div>
                                    <div className="bd-example">
                                        <div className="list-group">
                                            <NavLink to={`/detail/${id}`} className={({ isActive }) => `list-group-item list-group-item-action ${isActive ? 'active' : ''}`}>Personal Info</NavLink>
                                            <NavLink to={`/preference/${id}`} className={({ isActive }) => `list-group-item list-group-item-action ${isActive ? 'active' : ''}`}>Preferences</NavLink>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-8">
                        <div className="profile-content">
                            <Outlet context={[user,id]} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}



export default userProfileLayout;