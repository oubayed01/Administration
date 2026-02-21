import React, { useEffect, useState } from "react";
import Paginate from '../../common/Pagination';
import api from "../../../service";
import { Link } from "react-router-dom";
import Delete from "../edit/Delete"
import Edit from "../edit/EditAbsence"
import formatDate from '../../common/FormatDateDD'

const TypographyPage = () => {

    const [blogPosts, setBlogPosts] = useState([]);
    const [absence,setAbsence] = useState({})
    const [openDelete, setOpenDelete] = useState(false);
    const [openEdit, setOpenEdit] = useState(false);
    const [id, setId] = useState("");


    useEffect(() => {
        try {
            const data = api.getData(`api/absences`);
            // Handle successful response
            if (data.status === 400) {
                console.log({ message: data.error });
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
                    <h5 className="pb-2 mb-0">List Of Active Absence</h5>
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
                                    <th>Name & Lastname</th>
                                    <th>Type</th>
                                    <th>Start</th>
                                    <th>Finish</th>
                                    <th>Approved ?</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {currentPosts.map((b) => (
                                    <tr key={b.id}>
                                        <td>{b.employee.name} {b.employee.lastname}</td>
                                        <td>{b.type}</td>
                                        <td>{formatDate(b.start)}</td>
                                        <td>{formatDate(b.finish)}</td>
                                        <td>{b.approved.toString()}</td>
                                        
                                        <td>
                                        {window.localStorage.getItem("role")==="ADMIN WEB" && (
                                            <div className="dropdown table-action-dropdown" >
                                                <button className="btn btn-secondary btn-sm dropdown-toggle" type="button" id="dropdownMenuButtonSM" data-bs-toggle="dropdown" aria-expanded="false" style={{ height: "20%" }}><i className="fa fa-ellipsis-v" aria-hidden="true"></i></button>
                                                <ul className="dropdown-menu" aria-labelledby="dropdownMenuButtonSM">
                                                    <li><a className="dropdown-item" style={{ cursor: "pointer" }} onClick={() => { setOpenEdit(!openEdit); setAbsence(b) }}><i className="fa fa-pencil" aria-hidden="true"></i>&nbsp;Edit</a></li>
                                                    <div className="dropdown-divider"></div>
                                                    <li><a className="dropdown-item text-danger" style={{ cursor: "pointer" }} onClick={() => { setOpenDelete(!openDelete); setId(b.id) }}><i className="fa fa-trash" aria-hidden="true"></i>&nbsp;Delete</a></li>
                                                </ul>
                                            </div>
                                            )}
                                        </td>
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
                {openDelete && (
                    <Delete setOpenDelete={setOpenDelete} gate={'api/absences/'} openDelete={openDelete} id={id} setBlogPosts={setBlogPosts} />
                )}
                {openEdit && (
                    <Edit setOpenEdit={setOpenEdit} openEdit={openEdit} absence={absence} setBlogPosts={setBlogPosts} />
                )}
            </div>
        </>
    );
}

export default TypographyPage;