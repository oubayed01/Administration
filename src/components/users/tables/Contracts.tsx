import React, { useEffect, useState } from "react";
import Paginate from '../../common/Pagination';
import api from "../../../service";
import Delete from "../edit/Delete"
import Edit from "../edit/EditContract"
import { Link, NavLink } from "react-router-dom";
import formatDate from '../../common/FormatDateDD'
import PDF from '../../common/PDFViewer'
import { useToast } from "@chakra-ui/react";

const TypographyPage = () => {

    const toast = useToast()
    const [blogPosts, setBlogPosts] = useState([]);
    const [openDelete, setOpenDelete] = useState(false);
    const [openEdit, setOpenEdit] = useState(false);
    const [openPDF, setOpenPDF] = useState(false);
    const [contract, setContract] = useState()
    const [file, setFile] = useState("");
    const [id, setId] = useState("");


    const handleFileUpload = async (e, contractId) => {
        const file = (e.target.files[0].name).slice(0, (e.target.files[0].name.lastIndexOf(".")));

        try {
            const res = api.putData(`api/upload`, { file: file, contractid: contractId })
            if (res.status === 400) {
                console.log("error")
            } else {
                toast({
                    title: 'Perfect!!!',
                    position: 'top-right',
                    description: "it's been uploaded successfully",
                    status: 'success',
                    duration: 2000,
                    isClosable: true,
                });

                await new Promise(resolve => setTimeout(resolve, 2000));

                const data = await api.getData(`api/contracts`);

                setBlogPosts(data["hydra:member"]);

            }
        }
        catch (error) {
            // Handle errors
            console.log("Error", error)
        }
    };

    useEffect(() => {
        try {
            const data = api.getData(`api/contracts`);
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
                    <h5 className="pb-2 mb-0">List Of Active Contracts</h5>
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
                                    <th>Name&Lastname</th>
                                    <th>nb. Contract</th>
                                    <th>Contract Type</th>
                                    <th>Start</th>
                                    <th>Finish</th>
                                    <th>Signed ?</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {currentPosts.map((b) => (
                                    <tr key={b.id}>
                                        <td>{b.employee.name} {b.employee.lastname}</td>
                                        <td>{b.nbContract}</td>
                                        <td>{b.type}</td>
                                        <td>{formatDate(b.start)}</td>
                                        <td>{formatDate(b.finish)}</td>
                                        <td>{b.signed.toString()}</td>
                                        <td>
                                            {window.localStorage.getItem("role") === "ADMIN WEB" && (
                                                (new Date(b.finish) < new Date() && !b.new) ? (
                                                    <div style={{ color: "orange", textDecorationLine: "underline" }}>
                                                        <NavLink to={`/renew-contract/${b.id}`}>Re-New</NavLink>
                                                    </div>
                                                ) : (new Date(b.finish) < new Date() && b.new == true) ? (

                                                    <div className="dropdown table-action-dropdown" >
                                                        <button className="btn btn-secondary btn-sm dropdown-toggle" type="button" id="dropdownMenuButtonSM" data-bs-toggle="dropdown" aria-expanded="false" style={{ height: "20%" }}><i className="fa fa-ellipsis-v" aria-hidden="true"></i></button>
                                                        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButtonSM">
                                                            <li><a className="dropdown-item" style={{ cursor: "pointer" }} onClick={() => { setOpenPDF(!openPDF); setFile(b.file) }} ><i className="fa fa-eye" aria-hidden="true"></i>&nbsp;View</a></li>
                                                            <div className="dropdown-divider"></div>
                                                            <li><a className="dropdown-item" style={{ cursor: "pointer" }} onClick={() => { setOpenEdit(!openEdit); setContract(b) }}><i className="fa fa-pencil" aria-hidden="true"></i>&nbsp;Edit</a></li>
                                                            <div className="dropdown-divider"></div>
                                                            <li><a className="dropdown-item text-danger" style={{ cursor: "pointer" }} onClick={() => { setOpenDelete(!openDelete); setId(b.id) }}><i className="fa fa-trash" aria-hidden="true"></i>&nbsp;Delete</a></li>
                                                        </ul>
                                                    </div>
                                                ) : (<div className="dropdown table-action-dropdown" >
                                                    <button className="btn btn-secondary btn-sm dropdown-toggle" type="button" id="dropdownMenuButtonSM" data-bs-toggle="dropdown" aria-expanded="false" style={{ height: "20%" }}><i className="fa fa-ellipsis-v" aria-hidden="true"></i></button>
                                                    <ul className="dropdown-menu" aria-labelledby="dropdownMenuButtonSM">
                                                        <li><a className="dropdown-item" style={{ cursor: "pointer" }}>
                                                            <label style={{ cursor: "pointer" }}>
                                                                <i className="fa fa-upload" aria-hidden="true"></i>&nbsp;Upload
                                                                <input type="file" accept="application/pdf" style={{ display: 'none' }} onChange={(e) => handleFileUpload(e, b.id)} />
                                                            </label>
                                                        </a></li>
                                                        <div className="dropdown-divider"></div>
                                                        <li><a className="dropdown-item" style={{ cursor: "pointer" }} onClick={() => { setOpenPDF(!openPDF); setFile(b.file) }} ><i className="fa fa-eye" aria-hidden="true"></i>&nbsp;View</a></li>
                                                        <div className="dropdown-divider"></div>
                                                        <li><a className="dropdown-item" style={{ cursor: "pointer" }} onClick={() => { setOpenEdit(!openEdit); setContract(b) }}><i className="fa fa-pencil" aria-hidden="true"></i>&nbsp;Edit</a></li>
                                                        <div className="dropdown-divider"></div>
                                                        <li><a className="dropdown-item text-danger" style={{ cursor: "pointer" }} onClick={() => { setOpenDelete(!openDelete); setId(b.id) }}><i className="fa fa-trash" aria-hidden="true"></i>&nbsp;Delete</a></li>
                                                    </ul>
                                                </div>)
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
            </div>
            {openPDF && (
                <PDF setOpenPDF={setOpenPDF} file={file} />
            )}
            {openDelete && (
                <Delete setOpenDelete={setOpenDelete} gate={'api/contracts/'} openDelete={openDelete} id={id} setBlogPosts={setBlogPosts} />
            )}
            {openEdit && (
                <Edit setOpenEdit={setOpenEdit} openEdit={openEdit} contract={contract} setBlogPosts={setBlogPosts} />
            )}
        </>
    );
}

export default TypographyPage;