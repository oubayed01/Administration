import { useState } from "react";
import "../../assets/css/profile.css"
import { useOutletContext } from "react-router-dom";
import { NavLink, Outlet } from "react-router-dom";

import Popup from "./ChangePic";

const userProfileLayout = () => {

    const [user, setUser,images] = useOutletContext()
    const [open,setOpen]=useState(false);

    const [image,setImage] = useState(images)

    return (
        <>
            <div className="container">
                <div className="row profile">
                    <div className="col-md-3">
                        <div className="profile-sidebar">
                            <div className="my-2 p-2 bg-body rounded shadow-sm">

                                {/* <!-- SIDEBAR USERPIC --> */}
                                <div className="profile-userpic">
                                    <img src={image[user.picture]} onClick={()=> setOpen(!open)} className="img-responsive profile-img-center" alt="" style={{cursor:"pointer"}} />
                                    {open && (<Popup setOpen={setOpen} image={user.picture} id={user.id} setUser={setUser}/>)}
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
                                            <NavLink to="/profile" className={({ isActive }) => `list-group-item list-group-item-action ${isActive ? 'active' : ''}`}>Personal Info</NavLink>
                                            <NavLink to="/change-password" className={({ isActive }) => `list-group-item list-group-item-action ${isActive ? 'active' : ''}`}>Change Password</NavLink>
                                            <NavLink to={`/preference`} className={({ isActive }) => `list-group-item list-group-item-action ${isActive ? 'active' : ''}`}>Preferences</NavLink>
                                        </div>
                                    </div>
                                </div>
                            </div>


                        </div>
                    </div>
                    <div className="col-md-8">
                        <div className="profile-content">
                            <Outlet context={[user, setUser]} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}



export default userProfileLayout;