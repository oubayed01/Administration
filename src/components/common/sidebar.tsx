import React from "react";
import 'react-perfect-scrollbar/dist/css/styles.css';
//import PerfectScrollbar from 'react-perfect-scrollbar'
import { Link, NavLink } from 'react-router-dom';
import Logo from "../../assets/img/Image20231108143953.png"

class Sidebar extends React.Component {
    constructor(props: any) {
        super(props)

        this.state = {}
    }

    render() {
        return <div className="border-end sidenav" id="sidebar-wrapper">
            <div className="sidebar-heading border-bottom ">
                <NavLink to="/">
                    <center><img src={Logo} width="150px" height="250px" /></center>
                </NavLink>
            </div>
            <ul className="list-unstyled ps-0">
                <li className="mb-1">
                    <NavLink className="" to="/">
                        <i className="fa fa-dashboard"></i> Dashboard
                    </NavLink>
                </li>
                {window.localStorage.getItem("role") === "ADMIN WEB" && (
                    <>
                        <li className="mb-1">
                            <NavLink className="" to="/admin-inviter">
                                <i className="fa fa-user-plus"></i> Admin Inviter
                            </NavLink>
                        </li>
                        <li className="mb-1">
                            <NavLink className="" to="/add-employee">
                                <i className="fa fa-user-plus"></i> Employee Inviter
                            </NavLink>
                        </li>
                        <li className="mb-1">
                            <NavLink className="" to="/add-absence">
                                <i className="fa fa-exclamation-circle"></i> Add Absence
                            </NavLink>
                        </li>
                    </>
                )}
                <li className="border-top my-3"></li>
                <li className="mb-1">
                    <NavLink className="" to="/admins">
                        <i className="fa fa-unlock-alt" aria-hidden="true"></i> Admins
                    </NavLink>
                </li>

                {/* collapsable list item example */}
                {/* <li className="mb-1">
                    <button className="btn btn-toggle align-items-center rounded collapsed" data-bs-toggle="collapse" data-bs-target="#dashboard-collapse" aria-expanded="false">
                        Data/Tables
                    </button>
                    <div className="collapse" id="dashboard-collapse">
                        <ul className="btn-toggle-nav list-unstyled fw-normal pb-1 small"> */}
                <li className="mb-1"><NavLink to="/employees"><i className="fa fa-users" aria-hidden="true"></i>&nbsp;Employees</NavLink></li>
                <li className="mb-1"><NavLink to="/contract"><i className="fa fa-file-o" aria-hidden="true"></i>&nbsp;Contract</NavLink></li>
                <li className="mb-1"><NavLink to="/absence"><i className="fa fa-exclamation-circle" aria-hidden="true"></i>&nbsp;Absence</NavLink></li>
                {/* </ul>
                    </div>
                </li> */}
                <li className="border-top my-3"></li>

            </ul>
        </div>
    }
}

export default Sidebar;