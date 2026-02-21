import React, { useEffect, useState } from "react";
import Paginate from '../../common/Pagination';
import api from "../../../service";
import Switch from "react-switch";
import Delete from "../edit/Delete"
import Edit from "../edit/Edit"
import { useToast, Select } from "@chakra-ui/react";
import { Link } from "react-router-dom";

const TypographyPage = () => {

    const [blogPosts, setBlogPosts] = useState([]);
    const [user, setUser] = useState({})
    const [openDelete, setOpenDelete] = useState(false);
    const [openEdit, setOpenEdit] = useState(false);
    const [id, setId] = useState("");

    const toast = useToast()

    const handleChange = async (check, id) => {
        try {
            const res = await api.putData(`api/change-active`, { new: check, userid: id })
            if (res.status === 400) {
                console.log("error")
            } else {
                const getDataResponse = await api.getData(`api/users`);
                setBlogPosts(getDataResponse["hydra:member"]);
            }
        }
        catch (error) {
            // Handle errors
            console.log("Error", error)
        }
    }

    const handleSelect = (e, id) => {
        console.log(id)
        try {
            const res = api.putData(`api/change-role`, { new: [e.target.value], userid: id })
            if (res.status === 400) {
                console.log("error")
            } else {

                const data = api.getData(`api/users`);

                data.then(
                    res => {
                        setBlogPosts(res["hydra:member"])
                    }
                )
            }
        }
        catch (error) {
            // Handle errors
            console.log("Error", error)
        }
    }

    useEffect(() => {
        try {
            const data = api.getData(`api/users`);
            // Handle successful response
            if (data.status === 400) {
                toast({
                    title: 'error!!!',
                    position: 'top-right',
                    description: data.error,
                    status: 'error',
                    duration: 2000,
                    isClosable: true,
                })
            } else {
                data.then(
                    res => {
                        setBlogPosts(res["hydra:member"])
                    }
                )
            }
        } catch (error) {
            // Handle errors
            console.error('Error:', error);
        }
    }, [])

    const [currentPage, setCurrentPage] = useState(1);
    const [postsPerPage] = useState(5);

    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = blogPosts.slice(indexOfFirstPost, indexOfLastPost);

    const emptyRows =
        postsPerPage - currentPosts.length > 0
            ? postsPerPage - currentPosts.length
            : 0;

    const paginate = (pageNumber: any) => {
        setCurrentPage(pageNumber);
    }

    const previousPage = () => {
        if (currentPage !== 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    const nextPage = () => {
        if (currentPage !== Math.ceil(blogPosts.length / postsPerPage)) {
            setCurrentPage(currentPage + 1);
        }
    }

    return (
        <>
            <div className="row">
                <div className="col">
                    <h5 className="pb-2 mb-0">List Of Admins</h5>
                </div>
            </div>
            <p>
            </p>
            <div className="table-container">
                <div className="d-flex text-muted">
                    {blogPosts ? (
                        <table className="table" style={{ width: "95%" }}>
                            <thead>
                                <tr>
                                    <th>Name&LastName</th>
                                    <th>Email</th>
                                    <th>Sold</th>
                                    <th>Role</th>
                                    <th>Active ?</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {currentPosts.filter(item => (item.roles[0] === "ADMIN WEB" || item.roles[0] === "ADMIN SAP")).map((b) => (
                                    <tr key={b.id}>
                                        <td>{b.name} {b.lastname}</td>
                                        <td>{b.email}</td>
                                        <td>{b.sold}</td>
                                        {window.localStorage.getItem("role") === "ADMIN WEB" ? (
                                            b.id == localStorage.getItem("userid") ? (
                                                <>
                                                    <td style={{ color: "red" }}>{b.roles}</td>
                                                    <td><Switch
                                                        disabled
                                                        onChange={(checked) => handleChange(checked, b.id)}
                                                        checked={b.active}
                                                        onColor="#86d3ff"
                                                        onHandleColor="#2693e6"
                                                        handleDiameter={30}
                                                        uncheckedIcon={false}
                                                        checkedIcon={false}
                                                        boxShadow="0px 1px 5px rgba(0, 0, 0, 0.6)"
                                                        activeBoxShadow="0px 0px 1px 10px rgba(0, 0, 0, 0.2)" />
                                                    </td>
                                                    <td><div className="dropdown table-action-dropdown" >
                                                        <button className="btn btn-secondary btn-sm dropdown-toggle" type="button" style={{ height: "20%" }}><i className="fa fa-ellipsis-v" aria-hidden="true"></i></button>
                                                    </div></td>
                                                </>) : (<>
                                                    <td><Select value={b.roles} onChange={(e) => handleSelect(e, b.id)}>
                                                        <option value={"ADMIN WEB"}>ADMIN WEB</option>
                                                        <option value={"ADMIN SAP"}>ADMIN SAP</option>
                                                    </Select></td>
                                                    <td><Switch
                                                        onChange={(checked) => handleChange(checked, b.id)}
                                                        checked={b.active}
                                                        onColor="#86d3ff"
                                                        onHandleColor="#2693e6"
                                                        handleDiameter={30}
                                                        uncheckedIcon={false}
                                                        checkedIcon={false}
                                                        boxShadow="0px 1px 5px rgba(0, 0, 0, 0.6)"
                                                        activeBoxShadow="0px 0px 1px 10px rgba(0, 0, 0, 0.2)" />
                                                    </td>

                                                    <td>
                                                        {window.localStorage.getItem("role") === "ADMIN WEB" && (
                                                            <div className="dropdown table-action-dropdown" >
                                                                <button className="btn btn-secondary btn-sm dropdown-toggle" type="button" id="dropdownMenuButtonSM" data-bs-toggle="dropdown" aria-expanded="false" style={{ height: "20%" }}><i className="fa fa-ellipsis-v" aria-hidden="true"></i></button>
                                                                <ul className="dropdown-menu" aria-labelledby="dropdownMenuButtonSM">
                                                                    <li><Link to={`/detail/${b.id}`}><a className="dropdown-item" style={{ cursor: "pointer" }}><i className="fa fa-eye" aria-hidden="true"></i>&nbsp;Detail</a></Link></li>
                                                                    <div className="dropdown-divider"></div>
                                                                    <li><a className="dropdown-item" style={{ cursor: "pointer" }} onClick={() => { setOpenEdit(!openEdit); setUser(b) }}><i className="fa fa-pencil" aria-hidden="true"></i>&nbsp;Edit</a></li>
                                                                    <div className="dropdown-divider"></div>
                                                                    <li><a className="dropdown-item text-danger" style={{ cursor: "pointer" }} onClick={() => { setOpenDelete(!openDelete); setId(b.id) }}><i className="fa fa-trash" aria-hidden="true"></i>&nbsp;Delete</a></li>
                                                                </ul>
                                                            </div>
                                                        )}
                                                    </td>
                                                </>)) : (
                                            <>
                                                <td style={{ color: "red" }}>{b.roles}</td>
                                                <td><Switch
                                                    disabled
                                                    onChange={(checked) => handleChange(checked, b.id)}
                                                    checked={b.active}
                                                    onColor="#86d3ff"
                                                    onHandleColor="#2693e6"
                                                    handleDiameter={30}
                                                    uncheckedIcon={false}
                                                    checkedIcon={false}
                                                    boxShadow="0px 1px 5px rgba(0, 0, 0, 0.6)"
                                                    activeBoxShadow="0px 0px 1px 10px rgba(0, 0, 0, 0.2)" />
                                                </td>
                                                <td></td>
                                            </>
                                        )}
                                    </tr>
                                )
                                )}
                                {emptyRows > 0 && (
                                    <tr style={{ height: 55 * emptyRows }}>
                                        <td colSpan={8} aria-hidden />
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    ) : (
                        <div className="loading">Loading...</div>
                    )}
                </div>
                <Paginate
                    postsPerPage={postsPerPage}
                    totalPosts={blogPosts.length}
                    currentPage={currentPage}
                    paginate={paginate}
                    previousPage={previousPage}
                    nextPage={nextPage}
                />
            </div>
            {openDelete && (
                <Delete setOpenDelete={setOpenDelete} gate={'api/users/'} openDelete={openDelete} id={id} setBlogPosts={setBlogPosts} />
            )}
            {openEdit && (
                <Edit setOpenEdit={setOpenEdit} openEdit={openEdit} user={user} setBlogPosts={setBlogPosts} />
            )}
        </>
    );
}

export default TypographyPage;